import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

// Check the actual emitted paths, including directory indexes and fragment links.
const root = new URL('../dist/', import.meta.url);
const files = readdirSync(root, { recursive: true }).map((path) => path.replaceAll('\\', '/'));
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const html = files.filter((file) => file.endsWith('.html'));
const site = new URL(read('index.html').match(/<link rel="canonical" href="([^"]+)"/)[1]);
if (process.env.SITE_URL) {
  const expected = new URL(process.env.SITE_URL);
  if (!expected.pathname.endsWith('/')) expected.pathname += '/';
  assert.equal(site.href, expected.href);
}
const sitemap = read('sitemap.xml');
assert(read('robots.txt').includes(site.href + 'sitemap.xml'));
assert(!files.some((path) => path.endsWith('.map')));
// Keep the visible contact options and structured profile in sync with owner approval.
const contacts = ['https://www.linkedin.com/in/suraj-singh-5092/', 'https://github.com/suraj-singh12'];
const hero = read('index.html').match(/<section class="hero"[^>]*>(.*?)<\/section>/s)[1];
assert(hero.includes('href="' + contacts[0] + '"'), 'Missing approved LinkedIn profile in hero');
let checks = 0;
for (const file of html) {
  const page = read(file);
  const footer = page.match(/<footer\b[^>]*>(.*?)<\/footer>/s)[1];
  const links = [...footer.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links.filter((href) => !href.startsWith('#')), contacts, file + ' contacts');
  const url = new URL(file.replace(/index\.html$/, ''), site);
  assert.equal((page.match(/<h1(?: |>|\n)/g) || []).length, 1, file);
  if (file === '404.html') {
    assert(page.includes('content="noindex"'));
  } else {
    assert(page.includes('rel="canonical" href="' + url.href + '"'), file);
    assert(sitemap.includes('<loc>' + url.href + '</loc>'), file);
    const graph = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.deepEqual(graph['@graph'][0].sameAs, contacts, file + ' profile links');
    for (const field of ['title', 'description', 'image:alt']) {
      const value = page.match(new RegExp('property="og:' + field + '" content="([^"]+)"'))?.[1];
      assert(value && page.includes('name="twitter:' + field + '" content="' + value + '"'), file + ' ' + field);
    }
    const preview = new URL(
      file === 'index.html' ? 'preview.jpg' : 'previews/' + file.split('/')[1] + '.jpg',
      site,
    ).href;
    for (const tag of ['property="og:image"', 'name="twitter:image"']) {
      assert(page.includes(tag + ' content="' + preview + '"'), file + ' incorrect preview');
    }
    if (file.startsWith('work/')) assert.equal(graph['@graph'][1].image, preview);
  }
  assert(!/<script(?! type="application\/ld\+json")/.test(page), file + ' unexpected script');
  assert(!/<link[^>]+rel="stylesheet"/.test(page), file + ' unexpected stylesheet request');
  const refs = [...page.matchAll(/(?:href|src|property="og:image" content)="([^"]+)"/g)].map(
    (match) => match[1],
  );
  for (const [, set] of page.matchAll(/srcset="(.+?)"/g)) {
    for (const item of set.split(',')) refs.push(item.trim().split(' ')[0]);
  }
  for (const ref of refs) {
    const dest = new URL(ref, url);
    if (dest.origin !== site.origin) continue;
    assert(dest.pathname.startsWith(site.pathname), file + ' leaves base path at ' + ref);
    const path =
      dest.pathname.slice(site.pathname.length) + (dest.pathname.endsWith('/') ? 'index.html' : '');
    assert(existsSync(new URL(path, root)), file + ' missing ' + ref);
    if (dest.hash)
      assert(read(path).includes('id="' + dest.hash.slice(1) + '"'), file + ' missing ' + ref);
    checks++;
  }
}
console.log(
  html.length + ' documents, ' + checks + ' internal references, no client JS or external CSS.',
);
