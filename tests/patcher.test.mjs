// The browser patcher: its core makes the tested files, and its texts stay plain.
//   SIDECAR_STOCK_174=/path/to/Analog-Rytm_MKII_OS1.74.syx npm test
// The stock OS file is Elektron's: it is never in this repository, and without the variable those tests are skipped.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const at = (p) => new URL('../public/patcher/' + p, import.meta.url);
const json = (p) => JSON.parse(readFileSync(at(p), 'utf8'));
const { patch } = createRequire(import.meta.url)(at('sidecar-patch.js').pathname);   // the file the page loads
const stock = process.env.SIDECAR_STOCK_174;
const sha = (b) => createHash('sha256').update(b).digest('hex');

const MADE = {
  'rel0-6-0-os1.74': 'fc82626a0544a685c56b8742d8a3a5b4afde6ca77a91bc3cfda6d8f9ce9082da',
  'rel0-5-3-os1.74': '13d04dfb1bdb460ea1bb29365e1cf13b9fe908219a9b33d1ae48e7dfdb23f4b7',
};
for (const [tag, want] of Object.entries(MADE)) {
  test(`[patcher] ${tag}: the stock file becomes the tested build`, { skip: !stock && 'SIDECAR_STOCK_174 is not set' }, () => {
    const doc = json(`patches/sidecar-${tag}.json`);
    const out = patch(new Uint8Array(readFileSync(stock)), doc);
    assert.equal(sha(out), want);
    assert.equal(sha(out), doc.output.syx_sha256);
  });
}

test('[patcher] a file with one changed byte is refused', { skip: !stock && 'SIDECAR_STOCK_174 is not set' }, () => {
  const b = new Uint8Array(readFileSync(stock));
  b[1000] ^= 1;
  assert.throws(() => patch(b, json('patches/sidecar-rel0-6-0-os1.74.json')), /not the stock OS 1\.74 file/);
});

test('[patcher] another file is refused', () => {
  assert.throws(() => patch(new Uint8Array(4096), json('patches/sidecar-rel0-6-0-os1.74.json')), /not the stock OS 1\.74 file/);
});

test('[patcher] the list, the builds and the patch files say the same, in plain words', () => {
  const { builds } = json('builds.json'), { patches } = json('patches/index.json');
  assert.deepEqual(patches.map((p) => p.tag), builds.map((b) => b.tag));
  for (const [i, b] of builds.entries()) {
    const p = patches[i], doc = json('patches/' + p.file);
    for (const k of ['title', 'description']) { assert.equal(p[k], b[k], b.tag); assert.equal(doc[k], b[k], b.tag); }
    assert.equal(p.output_sha256, doc.output.syx_sha256, b.tag);
    // the page shows these to everyone: no tags, module files, hashes or commits (the page has them under Details)
    assert.doesNotMatch(b.title + ' ' + b.description, /\.elemod|sha-?256|elekloader|\brel0|\b(?=[0-9a-f]*\d)[0-9a-f]{7,}\b/i, b.tag);
    assert.ok(b.title.length <= 80 && b.description.length <= 420, b.tag + ': keep it short');
  }
});

test('[patcher] development builds are on patcher/dev/ alone, and the regular page starts with a release', () => {
  const { builds } = json('builds.json'), { patches } = json('patches/index.json');
  assert.deepEqual(patches.map((p) => !!p.dev), builds.map((b) => !!b.dev));
  assert.ok(!builds[0].dev && !builds[0].unreleased, 'the first build is the default of the regular page');
  for (const b of builds) if (/\btest\b|\bdevelopment\b/i.test(b.title)) assert.ok(b.dev, b.tag + ': a test version without "dev"');
  // the two pages are one page with other words: the same elements for patcher-page.js
  const page = (f) => readFileSync(new URL('../public/patcher/' + f, import.meta.url), 'utf8');
  const ids = (s) => [...s.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids(page('dev/index.html')), ids(page('index.html')));
  assert.match(page('dev/index.html'), /<html lang="en" data-builds="dev">[^]*<base href="\.\.\/">/);
  assert.doesNotMatch(page('index.html'), /data-builds/);
});
