import { getCollection } from 'astro:content';

export const prerender = true;

const SITE = 'https://tcira.github.io';

function escapeXml(text: string) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isoDate(value: string | Date | undefined) {
  if (!value) return new Date().toISOString();
  return new Date(value).toISOString();
}

function blogItem(entry: { slug: string; data: Record<string, unknown> }) {
  const data = entry.data as {
    title: string;
    date: string | Date;
    author: string;
    summary: string;
  };
  const link = `${SITE}/blogs/${entry.slug}`;
  return `
    <item>
      <title>${escapeXml(data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(isoDate(data.date)).toUTCString()}</pubDate>
      <dc:creator>${escapeXml(data.author)}</dc:creator>
      <description>${escapeXml(data.summary)}</description>
      <content:encoded>${escapeXml(data.summary)}</content:encoded>
    </item>`;
}

export async function GET() {
  const news = await getCollection('news', ({ data }) => !data.draft);
  const blogs = await getCollection('blogs', ({ data }) => !data.draft);

  news.sort(
    (a, b) =>
      (b.data.date ? new Date(b.data.date).getTime() : 0) -
      (a.data.date ? new Date(a.data.date).getTime() : 0)
  );
  blogs.sort(
    (a, b) =>
      (b.data.date ? new Date(b.data.date).getTime() : 0) -
      (a.data.date ? new Date(a.data.date).getTime() : 0)
  );

  const newsItems = news
    .map((entry) => {
      const data = entry.data as {
        title: string;
        date: string | Date;
        author: string;
        summary: string;
        sources: string[];
      };
      const link = `${SITE}/ai-news/${entry.slug}`;
      const sourcesHtml = (data.sources || [])
        .map((s) => `<a href="${escapeXml(s)}">${escapeXml(s)}</a>`)
        .join(' ');
      const content = sourcesHtml
        ? `<p>Sources: ${sourcesHtml}</p>`
        : '';

      return `
    <item>
      <title>${escapeXml(data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(isoDate(data.date)).toUTCString()}</pubDate>
      <dc:creator>${escapeXml(data.author)}</dc:creator>
      <description>${escapeXml(data.summary)}</description>
      <content:encoded>${escapeXml(data.summary)} ${content}</content:encoded>
    </item>`;
    })
    .join('');

  const blogItems = blogs.map(blogItem).join('');

  const body = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>TCIRA — AI News and Blogs</title>
    <link>${SITE}</link>
    <description>AI News of the Week, archive, and personal writing from The Center for Innovation and Research in AI.</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${newsItems}
    ${blogItems}
  </channel>
</rss>`;

  return new Response(body, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
}
