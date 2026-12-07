import { buildLlms } from '../utils/llms';

export async function GET() {
  return new Response(await buildLlms(true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
