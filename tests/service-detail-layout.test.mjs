import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const css = read('app/services/[slug]/service-editorial-layout.css');
const servicePage = read('app/services/[slug]/page.tsx');
const approvedPage = read('app/services/approved-additions.tsx');
const shared = read('components/ServicePageLayout.tsx');

test('both service families share a single centered hero and chapter layout', () => {
  for (const source of [servicePage, approvedPage]) {
    assert.match(source, /data-service-editorial-page=""/);
    assert.match(source, /<ServiceHero /);
    assert.match(source, /<ServiceJumpNav /);
  }
  assert.doesNotMatch(approvedPage, /approved-chat-frame|heroGrid/);
  assert.match(shared, /<header className="service-page-hero".*?>[\s\S]*?<div className="service-page-hero-copy">[\s\S]*?<\/div>\s*<figure className="service-page-hero-photo">/);
  assert.match(css, /--service-width: min\(90%, var\(--content-max\)\)/);
  assert.match(css, /:is\(\.service-page-hero, \.service-layout-jumps, \.service-manual\)\s*\{[^}]*width: var\(--service-width\)/);
  assert.match(css, /grid-template-columns: minmax\(0, 1fr\) minmax\(0, min\(35%, 420px\)\)/);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?service-page-hero[\s\S]*?grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /service-page-hero-photo\s*\{[^}]*width: 100%[^}]*aspect-ratio: 3 \/ 2/);
  assert.match(css, /service-page-hero-photo img\s*\{[^}]*object-fit: cover/);
  assert.match(shared, /href="\/contact-us"/);
  assert.match(shared, /href=\{scopeHref\}/);
  assert.match(shared, /aria-label="On this service page"/);
  assert.match(approvedPage, /className="service-workflow-icon"/);
  assert.match(approvedPage, /<details key=\{question\}>/);
  assert.match(servicePage, /<details key=\{item\.q\}>/);
});
