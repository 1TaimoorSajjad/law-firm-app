/**
 * Contact form backend, shared by the Express server (`src/server.ts`) and the
 * Vercel serverless function (`api/contact.ts`).
 *
 * It validates an enquiry and emails it to the firm through Resend's HTTP API
 * (https://resend.com/docs/api-reference/emails/send-email). No SDK is needed.
 *
 * Configuration (environment variables):
 * - RESEND_API_KEY      required. API key from the Resend dashboard.
 * - CONTACT_TO_EMAIL    optional. Inbox that receives enquiries. Comma-separate
 *                       for several. Defaults to the firm email in firm.ts.
 * - CONTACT_FROM_EMAIL  optional. Sender shown on the email. Must be on a domain
 *                       verified in Resend. Defaults to Resend's test sender,
 *                       which only delivers to the Resend account's own address.
 */

export interface ContactRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
  /** Honeypot: hidden from people, so anything here means a bot filled it. */
  website?: string;
}

export interface ContactResult {
  status: number;
  body: { ok: boolean; error?: string };
}

/** Kept in sync with FIRM.email in src/app/data/firm.ts. */
const DEFAULT_TO = 'arslanbukhari.as@gmail.com';
const DEFAULT_FROM = 'Bukhari Law Associates Website <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  name: 80,
  email: 254,
  phone: 40,
  practiceArea: 80,
  message: 5000,
};

/** Best-effort per-IP limiter. Resets when a serverless instance restarts. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function text(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > max ? null : trimmed;
}

/** Strips line breaks so user input can't add lines to the email subject. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ');
}

export function validateContact(raw: unknown): ContactRequest | string {
  if (!raw || typeof raw !== 'object') return 'Invalid request.';
  const data = raw as Record<string, unknown>;

  const firstName = text(data['firstName'], LIMITS.name);
  const lastName = text(data['lastName'], LIMITS.name);
  const email = text(data['email'], LIMITS.email);
  const phone = text(data['phone'] ?? '', LIMITS.phone);
  const practiceArea = text(data['practiceArea'], LIMITS.practiceArea);
  const message = text(data['message'], LIMITS.message);
  const website = typeof data['website'] === 'string' ? data['website'] : '';

  if (!firstName || firstName.length < 2) return 'Please enter your first name.';
  if (!lastName || lastName.length < 2) return 'Please enter your last name.';
  if (!email || !EMAIL_RE.test(email)) return 'Enter a valid email address.';
  if (phone === null) return 'Phone number is too long.';
  if (!practiceArea) return 'Please choose a legal area.';
  if (!message || message.length < 10) {
    return 'Please share a few details (at least 10 characters).';
  }

  return { firstName, lastName, email, phone, practiceArea, message, website };
}

export async function handleContact(
  raw: unknown,
  ip: string,
  env: Record<string, string | undefined> = process.env,
): Promise<ContactResult> {
  const parsed = validateContact(raw);
  if (typeof parsed === 'string') {
    return { status: 400, body: { ok: false, error: parsed } };
  }

  // Bots get a normal-looking success so they don't retry.
  if (parsed.website) return { status: 200, body: { ok: true } };

  if (rateLimited(ip)) {
    return {
      status: 429,
      body: { ok: false, error: 'Too many messages. Please try again later.' },
    };
  }

  const apiKey = env['RESEND_API_KEY'];
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set; enquiry not sent.');
    return {
      status: 503,
      body: { ok: false, error: 'The contact form is not available right now.' },
    };
  }

  const to = (env['CONTACT_TO_EMAIL'] || DEFAULT_TO)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const from = env['CONTACT_FROM_EMAIL'] || DEFAULT_FROM;
  const name = `${parsed.firstName} ${parsed.lastName}`;

  const lines = [
    `New consultation request from the website`,
    ``,
    `Name: ${name}`,
    `Email: ${parsed.email}`,
    `Phone: ${parsed.phone || 'Not given'}`,
    `Legal area: ${parsed.practiceArea}`,
    ``,
    `Message:`,
    parsed.message,
    ``,
    `Reply to this email to answer ${parsed.firstName} directly.`,
  ];

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: parsed.email,
        subject: oneLine(`Website enquiry: ${parsed.practiceArea} (${name})`),
        text: lines.join('\n'),
      }),
    });

    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text());
      return {
        status: 502,
        body: { ok: false, error: 'Your message could not be sent. Please try again.' },
      };
    }
  } catch (err) {
    console.error('[contact] Resend request failed', err);
    return {
      status: 502,
      body: { ok: false, error: 'Your message could not be sent. Please try again.' },
    };
  }

  return { status: 200, body: { ok: true } };
}
