import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const dist = resolve(root, 'dist');
const route = '/publications/zazie-kanwar-torge';
const htmlPath = resolve(dist, 'publications/zazie-kanwar-torge/index.html');
const hasBuiltPage = existsSync(htmlPath);

test('Zazie Kanwar-Torge author publication index is prerendered and discoverable', { skip: !hasBuiltPage }, () => {
  const html = readFileSync(htmlPath, 'utf8');
  assert.match(html, /<title>Academic Papers by Zazie Kanwar-Torge/);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://zazieinstitute\\.org${route}"`));
  assert.match(html, /name="description" content="Explore five academic papers by Zazie Kanwar-Torge/);
  assert.equal((html.match(/Read paper on Academia\.edu/g) ?? []).length, 5);
  assert.equal((html.match(/Author-hosted PDF/g) ?? []).length, 5);
  assert.match(html, /Blood, Soil and Sound: Eco-Fascism/);
  assert.match(html, /Endless Ascent: Shepard Tones/);
  assert.match(html, /Trust, Access and Deception/);
  assert.match(html, /Data Poisoning and Adversarial Audio Attacks/);
  assert.match(html, /Poison in the Well/);
  assert.match(html, /does not imply peer review or institutional publication by ZIAA/);

  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  assert.ok(graph.some((node) => node['@type'] === 'CollectionPage' && node.url === `https://zazieinstitute.org${route}`));
  const author = graph.find((node) => node['@type'] === 'Person' && node.name === 'Zazie Kanwar-Torge');
  assert.ok(author?.sameAs?.includes('https://independent.academia.edu/zaziekanwartorge'));
  assert.equal(author.subjectOf.length, 5);

  const sitemap = readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes(`<loc>https://zazieinstitute.org${route}</loc>`));
  const llms = readFileSync(resolve(root, 'public/llms.txt'), 'utf8');
  assert.ok(llms.includes(`https://zazieinstitute.org${route}`));
});
