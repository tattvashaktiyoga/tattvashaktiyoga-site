// Runs only for PREVIEW builds (see .github/workflows/deploy.yml).
// 1) Prefix root-relative links with BASE_PATH so the site works at
//    https://tattvashaktiyoga.github.io/tattvashaktiyoga-site/
// 2) Add <meta name="robots" content="noindex"> to every page
// 3) Replace robots.txt with "Disallow: /" so the preview never competes with ashishanant.com in Google.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
const DIST = 'dist';
if (!BASE) { console.log('preview-postbuild: no BASE_PATH, nothing to do'); process.exit(0); }

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

let n = 0;
for (const file of walk(DIST)) {
  const ext = extname(file);
  if (!['.html', '.css', '.webmanifest', '.xml'].includes(ext)) continue;
  let s = readFileSync(file, 'utf8');
  const before = s;
  // href="/x", src="/x", action="/x", srcset="/x", content="/x" — but not "//cdn" or already-prefixed
  s = s.replace(/\b(href|src|action|srcset|poster|content)=(["'])\/(?!\/)(?!tattvashaktiyoga-site\/)/g, `$1=$2${BASE}/`);
  s = s.replace(/url\((["']?)\/(?!\/)/g, `url($1${BASE}/`);
  s = s.replace(/"(start_url|src)":\s*"\/(?!\/)/g, `"$1": "${BASE}/`);
  if (ext === '.html' && !s.includes('name="robots"')) {
    s = s.replace('</head>', '<meta name="robots" content="noindex, nofollow"></head>');
  }
  if (s !== before) { writeFileSync(file, s); n++; }
}
writeFileSync(join(DIST, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`preview-postbuild: updated ${n} files for base ${BASE}`);
