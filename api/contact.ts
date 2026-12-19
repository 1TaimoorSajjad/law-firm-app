/**
 * Vercel serverless function: POST /api/contact.
 * Logic lives in src/server/contact.ts so the Express server can share it.
 */
import { handleContact } from '../src/server/contact';

export async function POST(request: Request): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const result = await handleContact(payload, ip);
  return Response.json(result.body, { status: result.status });
}
