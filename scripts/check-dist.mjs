import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { person } from '../src/content/site.ts';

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
const appearance = readFileSync(new URL('../src/appearance.js', import.meta.url), 'utf8').trim();
const sitemap = read('sitemap.xml');
assert(read('robots.txt').includes(site.href + 'sitemap.xml'));
assert(!files.some((path) => path.endsWith('.map')));
// Keep the visible contact options and structured profile in sync with owner approval.
const contacts = ['https://www.linkedin.com/in/suraj-singh-5092/', 'https://github.com/suraj-singh12'];
// Only explicitly reviewed public destinations can leave the static site.
const [linkedin, github] = contacts;
const rescue = github + '/android-rescue-bridge';
const gnss = github + '/gnss-android-tracking';
const { resume } = person;
assert.match(resume, /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view$/, 'Use a Drive viewer URL');
const destinations = new Set([
  linkedin, github, resume, 'https://sentriface.in/',
  rescue, rescue + '/releases/tag/v3.1.0',
  rescue + '/blob/main/android-rescue-local/docs/ACCEPTANCE_69.md',
  gnss, gnss + '/releases/tag/v2.0.0', gnss + '/blob/main/docs/architecture.md',
]);
const hero = read('index.html').match(/<section class="hero"[^>]*>(.*?)<\/section>/s)[1];
const actions = [...hero.matchAll(/<a\b[^>]* href="([^"]+)"[^>]*>\s*([^<]*)/g)];
assert.deepEqual(actions.slice(0, 3).map((link) => link[1]), ['#work', linkedin, resume], 'Hero actions');
assert.equal(actions[2][2].trim(), 'View résumé', 'Résumé link text');
const seen = new Set();
let checks = 0;
for (const file of html) {
  const page = read(file);
  const footer = page.match(/<footer\b[^>]*>(.*?)<\/footer>/s)[1];
  const links = [...footer.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links.filter((href) => !href.startsWith('#')), contacts, file + ' contacts');
  const url = new URL(file.replace(/index\.html$/, ''), site);
  let imageLinks = 0;
  let resumeLinks = 0;
  for (const [anchor] of page.matchAll(/<a\b[^>]*>/g)) {
    const href = anchor.match(/ href="([^"]+)"/)?.[1];
    assert(href, file + ' missing anchor destination');
    const dest = new URL(href, url);
    const external = dest.origin !== site.origin;
    const image = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(dest.pathname);
    const label = file + ' → ' + href;
    if (external) seen.add(href);
    if (image) imageLinks++;
    if (href === resume) resumeLinks++;
    if (external || image) {
      assert(anchor.includes(' target="_blank"'), label + ' should open in a new tab');
      assert(anchor.includes(' rel="noopener noreferrer"'), label + ' missing link protection');
      assert(!/\sdownload\b/.test(anchor), label + ' should open for viewing');
    } else {
      assert(!/\starget=/.test(anchor), label + ' should stay in this tab');
    }
  }
  assert.equal(imageLinks, file === 'work/android-rescue/index.html' ? 4 : 0, file + ' full-size images');
  assert.equal(resumeLinks, file === 'index.html' ? 1 : 0, file + ' résumé');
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
  const scripts = [...page.matchAll(/<script(?! type="application\/ld\+json")([^>]*)>(.*?)<\/script>/gs)];
  assert.equal(scripts.length, 1, file + ' unexpected script count');
  assert.equal(scripts[0][1], '', file + ' unexpected script attributes');
  assert.equal(scripts[0][2].trim(), appearance, file + ' unexpected client code');
  assert(page.includes('media="(prefers-color-scheme: dark)"'), file + ' missing system theme');
  assert(!/<link[^>]+rel="stylesheet"/.test(page), file + ' unexpected stylesheet request');
  const refs = [...page.matchAll(/(?:href|src|property="og:image" content)="([^"]+)"/g)].map(
    (match) => match[1],
  );
  for (const [, set] of page.matchAll(/srcset="(.+?)"/g)) {
    for (const item of set.split(',')) refs.push(item.trim().split(' ')[0]);
  }
  for (const ref of refs) {
    const dest = new URL(ref, url);
    if (dest.origin !== site.origin) {
      assert(destinations.has(ref), file + ' unapproved external URL');
      continue;
    }
    assert(dest.pathname.startsWith(site.pathname), file + ' leaves base path at ' + ref);
    const path =
      dest.pathname.slice(site.pathname.length) + (dest.pathname.endsWith('/') ? 'index.html' : '');
    assert(existsSync(new URL(path, root)), file + ' missing ' + ref);
    if (dest.hash)
      assert(read(path).includes('id="' + dest.hash.slice(1) + '"'), file + ' missing ' + ref);
    checks++;
  }
}
assert.deepEqual(seen, destinations, 'External links should match all approved destinations');
console.log(
  html.length + ' documents, ' + checks + ' internal references, only the appearance script and inline styles.',
);
