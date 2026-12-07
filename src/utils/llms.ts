// Builds llms.txt (a short guide to the site for language models) and
// llms-full.txt (the same guide followed by the full text of every post).
import { getCollection } from 'astro:content';
import { projects } from '../data/projects';
import { quotes } from '../data/quotes';
import books from '../data/books.json';
import { astrophotos } from '../data/astrophotos';
import { plainMarkdown } from './schema';

const SITE = 'https://stefancoburn.com';
const byDate = (a: any, b: any) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime();

export async function buildLlms(full: boolean): Promise<string> {
  const essays = (await getCollection('essays')).sort(byDate);
  const notes = (await getCollection('book-notes')).sort(byDate);
  const line = (dir: string, e: any) => `- [${e.data.title}](${SITE}/${dir}/${e.id}.md) (${e.data.date})${e.data.description ? `: ${e.data.description}` : ''}`;
  const out: string[] = [
    '# Stefan Coburn',
    '',
    '> Personal website of Stefan Coburn, an engineer and writer. Essays on technology, society and the good life; notes on books; a reading list with ratings; interactive science explainers; and deep-sky astrophotography.',
    '',
    'All writing is by Stefan Coburn. Links below point to plain-Markdown copies of each post; drop the `.md` and add a trailing slash for the web page. The full text of every post in one file: ' + SITE + '/llms-full.txt',
    '',
    '## Essays',
    '',
    ...essays.map((e) => line('essays', e)),
    '',
    '## Book notes',
    '',
    ...notes.map((e) => line('book-notes', e)),
    '',
    '## Projects',
    '',
    ...[...projects].reverse().map((p) => `- [${p.title}](${SITE}/projects/${p.slug}/) (${p.kind}): ${p.summary}`),
    '',
    '## Other pages',
    '',
    `- [Bookshelf](${SITE}/bookshelf/): every book Stefan has read (${books.length} titles) with ratings, grouped by how much they shaped him.`,
    `- [Astrophotography](${SITE}/astrophotography/): ${astrophotos.length} deep-sky photographs taken with a ZWO Seestar S50 Pro, with facts about each object.`,
    `- [Quotes](${SITE}/quotes/): ${quotes.length} quotations he keeps returning to.`,
    `- [About](${SITE}/about/): his life in chapters.`,
    `- [Now](${SITE}/now/): what he is doing at the moment.`,
    `- [RSS feed](${SITE}/rss.xml)`,
    '',
  ];
  if (full) {
    for (const [dir, list] of [['essays', essays], ['book-notes', notes]] as const) {
      for (const e of list) {
        out.push('---', '', `# ${e.data.title}`, '', `By Stefan Coburn · ${e.data.date} · ${SITE}/${dir}/${e.id}/`, '');
        if (e.data.description) out.push(`> ${e.data.description}`, '');
        out.push(plainMarkdown(e.body ?? ''), '');
      }
    }
  }
  return out.join('\n');
}
