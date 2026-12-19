// Cloudflare Pages Function: /api/latest-posts
// Merges recent RSS posts from two Naver blogs, newest six first.
const BLOGS = ['cyk2410', 'sjykmk1031'];
function decode(s = '') {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
}
function field(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return decode(m?.[1] || '');
}
function parseRSS(xml) {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)]
    .map(m => {
      const s = m[1], title = field(s, 'title'), link = field(s, 'link');
      const stamp = Date.parse(field(s, 'pubDate'));
      return { title, link, date: Number.isFinite(stamp) ? new Date(stamp).toISOString() : '', stamp: Number.isFinite(stamp) ? stamp : 0 };
    }).filter(x => x.title && /^https:\/\/(?:m\.)?blog\.naver\.com\//i.test(x.link) && x.stamp > 0);
}
export async function collectPosts() {
  const warnings = [];
  const results = await Promise.all(BLOGS.map(async id => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8500);
      try {
        const r = await fetch(`https://rss.blog.naver.com/${id}.xml`, {
          headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
          signal: controller.signal
        });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const posts = parseRSS(await r.text());
        if (!posts.length) throw new Error('RSS 항목 없음');
        return posts;
      } finally { clearTimeout(timeout); }
    } catch (e) { warnings.push(`${id}: ${e.message}`); return []; }
  }));
  const posts = [...new Map(results.flat().map(p => [p.link, p])).values()]
    .sort((a, b) => b.stamp - a.stamp).slice(0, 6).map(({stamp, ...p}) => p);
  return {posts,warnings,updatedAt:new Date().toISOString()};
}
export async function getPosts(context) {
  const cache = globalThis.caches?.default;
  const key = new Request(new URL('/__ag-blog-cache-v1',context.request.url));
  let previous;
  try { previous = await (await cache.match(key))?.json(); } catch {}
  if (previous?.posts?.length && Date.now()-Date.parse(previous.updatedAt)<900000) return previous;
  const fresh = await collectPosts();
  if (fresh.warnings.length && previous?.posts?.length) return {...previous,stale:true,warnings:fresh.warnings};
  if (fresh.posts.length && !fresh.warnings.length) {
    try { await cache.put(key,new Response(JSON.stringify(fresh),{headers:{'Cache-Control':'public, max-age=604800'}})); } catch {}
  }
  return fresh;
}
