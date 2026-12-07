// Plain-Markdown copy of each post at /book-notes/<id>.md, for LLMs and readers
// that prefer text. Linked from llms.txt and from each page's <head>.
import { getCollection } from 'astro:content';
import { plainMarkdown } from '../../utils/schema';

export async function getStaticPaths() {
  return (await getCollection('book-notes')).map((entry) => ({ params: { id: entry.id }, props: { entry } }));
}

export function GET({ props }: any) {
  const { entry } = props;
  const head = `# ${entry.data.title}\n\nBy Stefan Coburn · ${entry.data.date} · https://stefancoburn.com/book-notes/${entry.id}/\n\n${entry.data.description ? `> ${entry.data.description}\n\n` : ''}`;
  return new Response(head + plainMarkdown(entry.body ?? '') + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
