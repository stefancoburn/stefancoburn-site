import { buildLlms } from '../utils/llms';

export async function GET() {
  return new Response(await buildLlms(false), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
