// Sitemap built from the pages themselves (4 Dec 2026), so new pages are listed automatically
// on the site's own domain (astro.config site). Replaces the old static public/sitemap.xml.
import { workshops, courses } from '../data/offerings.js';
const SKIP = [/^\/go\//, /^\/links\/$/, /^\/sessions\/$/, /^\/sessions\/(yoga|pranayama)\/$/, /\[/, /^\/404\/$/, /^\/stress-test\/$/, /^\/stress-check\/$/, /^\/guna-check\/$/, /^\/events\/$/, /^\/resources\/$/, /^\/learn\/yoga-sutras\//];
export function GET({ site }) {
  const base = String(site || 'https://tattvashaktiyoga.com').replace(/\/$/, '');
  const files = Object.keys(import.meta.glob('./**/*.astro'));
  const paths = files.map((f) => f.replace(/^\./, '').replace(/\.astro$/, '').replace(/\/index$/, '') + '/')
    .map((p) => (p === '/index/' ? '/' : p))
    // only Pancha Mahabhuta Shakti Kriya keeps a real /register/ page; the other /register/ and /sessions/ pages just forward (noindex)
    .concat(['/register/pancha-mahabhuta-shakti-kriya/'])
    // one page per live workshop / course (dynamic routes are not in the file list)
    .concat(workshops.filter((o) => !o.later && o.href && o.href.startsWith('/workshops/')).map((o) => o.href))
    .concat(courses.filter((o) => !o.later && o.href).map((o) => o.href))
    .filter((p) => !SKIP.some((r) => r.test(p)));
  const uniq = [...new Set(paths)].sort();
  const pri = (p) => (p === '/' ? '1.0' : /^\/(offerings|nadi-shodhana|calendar|guide)\/$/.test(p) ? '0.9' : /^\/register\//.test(p) ? '0.6' : '0.7');
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    uniq.map((p) => `  <url><loc>${base}${p}</loc><priority>${pri(p)}</priority></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
