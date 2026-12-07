// schema.org structured data shared by pages (helps search engines and LLMs
// understand who wrote what, and when).
const SITE = 'https://stefancoburn.com';

export const person = {
  '@type': 'Person',
  '@id': `${SITE}/#stefan`,
  name: 'Stefan Coburn',
  url: SITE,
  image: `${SITE}/og/home.png`,
  description: 'Engineer and writer. Essays on technology, society and the good life.',
  sameAs: ['https://x.com/stefancoburn', 'https://linkedin.com/in/stefancoburn'],
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Stefan Coburn',
  url: SITE,
  inLanguage: 'en',
  author: person,
  publisher: person,
};

export function posting(o: {
  path: string; title: string; description?: string; date: string; image: string; words?: number;
  section: string; about?: Record<string, unknown>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: o.title,
    description: o.description,
    datePublished: o.date,
    dateModified: o.date,
    inLanguage: 'en',
    articleSection: o.section,
    wordCount: o.words,
    image: `${SITE}${o.image}`,
    url: `${SITE}${o.path}`,
    mainEntityOfPage: `${SITE}${o.path}`,
    author: person,
    publisher: person,
    isPartOf: { '@id': `${SITE}/#website` },
    ...(o.about ? { about: o.about } : {}),
  };
}

/** Markdown body with embedded scripts, styles and HTML widgets removed. */
export function plainMarkdown(body: string): string {
  return body
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<figure[\s\S]*?<figcaption>([\s\S]*?)<\/figcaption><\/figure>/g, '\n_Photo: $1_\n')
    .replace(/<\/?(div|button|picture|source|img|blockquote|p|a|span)[^>]*>/g, '')
    .replace(/&mdash;/g, '—').replace(/&#8249;|&#8250;/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
