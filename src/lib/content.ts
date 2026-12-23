import type { CollectionEntry } from 'astro:content';

/** False for missing values and for text still waiting on the lab, such as "[FILL]". */
export function filled(value?: string | null): value is string {
  return !!value && value.trim() !== '' && !value.includes('[FILL');
}

type DateValue = string | Date | undefined;

export function formatDate(value: DateValue, style: 'day' | 'month' = 'day') {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    ...(style === 'day' ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
  });
}

export function isoDay(value: DateValue) {
  return value ? new Date(value).toISOString().slice(0, 10) : undefined;
}

export function newestFirst<T extends { data: { date?: string | Date } }>(a: T, b: T) {
  return new Date(b.data.date ?? 0).getTime() - new Date(a.data.date ?? 0).getTime();
}

export function readingTime(text = '') {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

export function doiUrl(doi: string) {
  return /^https?:/.test(doi) ? doi : `https://doi.org/${doi.replace(/^doi:\s*/i, '')}`;
}

export const PUBLICATION_TYPES = {
  journal: 'Journal article',
  conference: 'Conference paper',
  preprint: 'Preprint',
  report: 'Scientific report',
} as const;

/** Names as they are printed on TCIRA papers. These are set in bold in author lists. */
export const LAB_AUTHORS = [
  'Rafi Ahamed',
  'Rafi Ahamed Fida',
  'Md. Abir Rahman',
  'Munaia Jannat Easha',
  'Tasnia Tarannum Roza',
];

/**
 * The BibTeX in the entry's file when there is one. Otherwise it is built from
 * the entry's own title, authors, venue, year and DOI, and nothing else.
 */
export function bibtexFor(entry: CollectionEntry<'publications'>) {
  const d = entry.data;
  if (filled(d.bibtex)) return d.bibtex;
  const kind = { journal: 'article', conference: 'inproceedings', preprint: 'misc', report: 'techreport' }[d.type];
  const venueField = { journal: 'journal', conference: 'booktitle', preprint: 'howpublished', report: 'institution' }[d.type];
  const surname = d.authors[0].split(/\s+/).pop()!.toLowerCase().replace(/[^a-z]/g, '');
  const word = d.title.toLowerCase().match(/[a-z]{4,}/)?.[0] ?? 'paper';
  const fields = [
    ['title', `{${d.title}}`],
    ['author', d.authors.join(' and ')],
    [venueField, d.venue],
    ['year', String(d.year)],
    ...(filled(d.doi) ? [['doi', d.doi]] : []),
    ...(/minor|submitted|review/i.test(d.status) ? [['note', d.status]] : []),
  ];
  return `@${kind}{${surname}${d.year}${word},\n${fields.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}
