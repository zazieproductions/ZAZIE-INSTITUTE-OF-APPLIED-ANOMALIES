import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const dist = resolve(root, 'dist');
const route = '/recordings';
const htmlPath = resolve(dist, 'recordings/index.html');
const hasBuiltPage = existsSync(htmlPath);

const BANDCAMP = 'https://zazieproductions.bandcamp.com/';

// Release URLs verified against https://zazieproductions.bandcamp.com/music.
// `/track/` and `/album/` forms are kept exactly as Bandcamp publishes them.
const EXPECTED_RELEASES = [
  'https://zazieproductions.bandcamp.com/track/liquid-phosphorus',
  'https://zazieproductions.bandcamp.com/album/anesthesia-for-the-signal-age',
  'https://zazieproductions.bandcamp.com/track/opaline-lament-life-from-the-beyond-2',
  'https://zazieproductions.bandcamp.com/album/spectral-ode-to-synesthesia-2',
  'https://zazieproductions.bandcamp.com/album/greetings-from-tinsel-time-super-deluxe-edition',
  'https://zazieproductions.bandcamp.com/album/stutter-to-stammer-super-deluxe-edition',
  'https://zazieproductions.bandcamp.com/album/greetings-from-tinsel-time',
  'https://zazieproductions.bandcamp.com/album/a-long-way-to-nowhere',
  'https://zazieproductions.bandcamp.com/album/vermiform',
  'https://zazieproductions.bandcamp.com/album/to-halt-space-adrift',
  'https://zazieproductions.bandcamp.com/track/miraculously-unhurt',
  'https://zazieproductions.bandcamp.com/album/distant-bells-for-surgical-minds',
  'https://zazieproductions.bandcamp.com/album/anything-can-happen-on-an-electric-day',
  'https://zazieproductions.bandcamp.com/album/constrained-capacity',
  'https://zazieproductions.bandcamp.com/album/interference-archive-01010101',
  'https://zazieproductions.bandcamp.com/album/sellotape-super-deluxe-edition',
  'https://zazieproductions.bandcamp.com/album/sellotape',
  'https://zazieproductions.bandcamp.com/album/stutter-to-stammer',
  'https://zazieproductions.bandcamp.com/album/g7e-torpedo'
];

test('recording catalog source lists each Bandcamp release once, with its canonical URL verbatim', () => {
  const src = readFileSync(resolve(root, 'src/data/recordings.ts'), 'utf8');
  const urls = [...src.matchAll(/url:\s*'(https:\/\/zazieproductions\.bandcamp\.com\/[^']+)'/g)].map((m) => m[1]);
  assert.equal(urls.length, EXPECTED_RELEASES.length, 'catalog should carry 19 release URLs');
  assert.equal(new Set(urls).size, urls.length, 'release URLs must be unique');
  for (const url of EXPECTED_RELEASES) {
    assert.ok(urls.includes(url), `catalog missing ${url}`);
  }
  for (const url of urls) {
    assert.ok(url.startsWith(BANDCAMP), `${url} should be a zazieproductions.bandcamp.com URL`);
    assert.match(url, /^https:\/\/zazieproductions\.bandcamp\.com\/(?:album|track)\/[a-z0-9-]+$/);
  }
  // The two slug-mismatch cases must not be "normalized" into 404s.
  assert.ok(urls.includes('https://zazieproductions.bandcamp.com/album/a-long-way-to-nowhere'));
  assert.ok(!urls.includes('https://zazieproductions.bandcamp.com/album/a-long-way-from-nowhere'));
});

test('recordings index is prerendered, canonical and discoverable', { skip: !hasBuiltPage }, () => {
  const html = readFileSync(htmlPath, 'utf8');
  assert.match(html, /<title>Recordings - Zazie Productions Catalog \(19 Releases\) · ZIAA<\/title>/);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://zazieinstitute\\.org${route}"`));
  assert.match(html, /name="description" content="Reference index of the Zazie Productions recording catalog/);
  assert.match(html, /<meta name="robots" content="index, follow/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one H1');
  assert.match(html, />Zazie Productions Recordings<\/h1>/);
  assert.match(html, /og:image" content="https:\/\/zazieinstitute\.org\/brand\/og-recordings\.png"/);

  const sitemap = readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes(`<loc>https://zazieinstitute.org${route}</loc>`));
  const llms = readFileSync(resolve(root, 'public/llms.txt'), 'utf8');
  assert.ok(llms.includes('https://zazieinstitute.org/recordings'));
  assert.ok(llms.includes('https://zazieproductions.bandcamp.com/music'));
});

test('recordings index links every release followably to Bandcamp and renders no track titles', { skip: !hasBuiltPage }, () => {
  const html = readFileSync(htmlPath, 'utf8');

  const releaseLinks = [...html.matchAll(/<a\b[^>]*href="(https:\/\/zazieproductions\.bandcamp\.com\/(?:album|track)\/[^"]+)"[^>]*>/g)];
  const releaseHrefs = releaseLinks.map((m) => m[1]);
  assert.equal(releaseHrefs.length, 19, 'one link per release');
  assert.equal(new Set(releaseHrefs).size, 19, 'no duplicated release links');
  for (const href of EXPECTED_RELEASES) {
    assert.ok(releaseHrefs.includes(href), `missing followable link for ${href}`);
  }
  for (const m of releaseLinks) {
    const tag = m[0];
    assert.match(tag, /target="_blank"/, `${m[1]} should open in a new tab`);
    assert.match(tag, /rel="noopener noreferrer"/, `${m[1]} should carry rel="noopener noreferrer"`);
    assert.doesNotMatch(tag, /\b(?:nofollow|sponsored|ugc)\b/, `${m[1]} must stay followable`);
  }
  assert.equal((html.match(/Open release on Bandcamp/g) ?? []).length, 19);
  assert.ok(html.includes('https://zazieproductions.bandcamp.com/music'), 'catalog landing link present');

  // Streaming profiles are a one-line pointer, not a second catalog.
  for (const needle of ['music.apple.com/us/artist/zazie-productions', 'open.spotify.com/artist/', 'deezer.com/us/artist/']) {
    assert.ok(html.includes(needle), `streaming pointer missing ${needle}`);
  }

  // Track titles are never reproduced on the Institute index.
  for (const leaked of ['A Penny For Your Tragic Joke', 'Holiday Treat', 'Corporate Mindfulness Training', 'List of Russian Spies']) {
    assert.ok(!html.includes(leaked), `track title leaked onto /recordings: ${leaked}`);
  }
});

test('recordings index emits CollectionPage, MusicGroup and per-release JSON-LD', { skip: !hasBuiltPage }, () => {
  const html = readFileSync(htmlPath, 'utf8');
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

  const breadcrumb = graph.find((n) => n['@type'] === 'BreadcrumbList');
  assert.ok(breadcrumb?.itemListElement?.some((i) => i.item === `https://zazieinstitute.org${route}`));

  const artist = graph.find((n) => n['@type'] === 'MusicGroup');
  assert.ok(artist, 'MusicGroup artist node missing');
  assert.equal(artist.name, 'Zazie Productions');
  assert.equal(artist['@id'], 'https://zazieinstitute.org/recordings#artist');
  assert.ok(artist.sameAs?.includes('https://zazieproductions.bandcamp.com/music'));

  const page = graph.find((n) => n['@type'] === 'CollectionPage');
  assert.ok(page, 'CollectionPage node missing');
  assert.equal(page.url, `https://zazieinstitute.org${route}`);
  assert.equal(page.mainEntity.numberOfItems, 19);
  const items = page.mainEntity.itemListElement;
  assert.equal(items.length, 19);
  assert.deepEqual(
    items.map((i) => i.item.url).sort(),
    [...EXPECTED_RELEASES].sort(),
    'ItemList should map one-to-one onto the Bandcamp releases'
  );
  for (const { item } of items) {
    assert.ok(['MusicAlbum', 'MusicRecording'].includes(item['@type']));
    assert.match(item.datePublished, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(item.byArtist['@id'], 'https://zazieinstitute.org/recordings#artist');
    assert.ok(item.url.startsWith(BANDCAMP));
    if (item['@type'] === 'MusicAlbum') assert.ok(item.numTracks >= 1);
  }
  const types = items.map((i) => i.item['@type']);
  assert.equal(types.filter((t) => t === 'MusicRecording').length, 4, 'four single-track MusicRecording items');
  assert.equal(types.filter((t) => t === 'MusicAlbum').length, 15);
});

test('recordings page is linked from the primary site surfaces', { skip: !hasBuiltPage }, () => {
  for (const file of ['index.html', 'about/index.html', 'founder/index.html', 'disciplines/applied-anomalies/index.html', '404.html']) {
    const html = readFileSync(resolve(dist, file), 'utf8');
    assert.match(html, /href="\/recordings"/, `${file} should link to /recordings`);
  }
  // Homepage and footer copy stay followable to the parent studio portfolio.
  const about = readFileSync(resolve(dist, 'about/index.html'), 'utf8');
  assert.equal((about.match(/<a\b[^>]*href="https:\/\/horror\.zazieproductions\.com\/"[^>]*>[^<]*<\/a>/g) ?? []).length, 1);
  assert.match(about, />horror film scoring by Zazie Productions<\/a>/);
});

test('legacy discography paths redirect permanently to /recordings', () => {
  const redirects = readFileSync(resolve(root, 'public/_redirects'), 'utf8');
  assert.match(redirects, /^\/albums\s+\/recordings\s+301$/m);
  assert.match(redirects, /^\/discography\s+\/recordings\s+301$/m);
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'));
  for (const source of ['/albums', '/discography']) {
    const entry = vercel.redirects.find((r) => r.source === source);
    assert.ok(entry, `vercel.json missing redirect for ${source}`);
    assert.equal(entry.destination, '/recordings');
    assert.equal(entry.permanent, true);
  }
});
