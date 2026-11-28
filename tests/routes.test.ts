import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, FEATURE_PAGES, href, nextPage } from '../src/config/routes.ts';

test('every page has a unique, well-formed URL in both languages', () => {
  const all = PAGES.flatMap((p) => [p.path.en, p.path.de]);
  assert.equal(new Set(all).size, all.length);
  for (const p of PAGES) {
    assert.match(p.path.en, /^\/([a-z-]+\/)?$/);
    assert.match(p.path.de, /^\/de\/([a-z-]+\/)?$/);
  }
  assert.equal(href('home', 'de'), '/de/');
});

test('next-page band walks every feature page and wraps around', () => {
  const seen = new Set<string>();
  let k = FEATURE_PAGES[0].key;
  for (let i = 0; i < FEATURE_PAGES.length; i++) { seen.add(k); k = nextPage(k); }
  assert.equal(seen.size, FEATURE_PAGES.length);
  assert.equal(k, FEATURE_PAGES[0].key);
});
