/**
 * Vercel serverless function: POST /api/contact.
 * Logic lives in src/server/contact.ts so the Express server can share it.
 */
// The .js extension is required: Vercel runs this file as a native ES module
// (package.json "type": "module"), and Node's ESM loader needs full paths.
import { handleContact } from '../src/server/contact.js';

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
