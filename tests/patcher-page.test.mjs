// The patcher page's script, run as it is on a small stand-in for the page: what each page lists, and what it says and makes
// for each box of the development page.
//   SIDECAR_STOCK_174=/path/Analog-Rytm_MKII_OS1.74.syx SIDECAR_STOCK_A4=/path/Analog-Four_MKII_OS1.56.syx npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const root = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(root(p), 'utf8');
const json = (p) => JSON.parse(read('public/patcher/' + p));
const SidecarPatch = createRequire(import.meta.url)(root('public/patcher/sidecar-patch.js').pathname);
const sha = (b) => createHash('sha256').update(b).digest('hex');

async function until(what, ok) {
  for (let i = 0; i < 6000; i++) { if (ok()) return; await new Promise((r) => setTimeout(r, 20)); }
  assert.fail('the page never got to: ' + what);
}

// open patcher/ ('') or patcher/dev/ ('dev'): the elements by id, the version list, and what was saved
async function open(builds) {
  const element = () => ({
    children: [], textContent: '', hidden: false, value: '', dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    appendChild(c) { this.children.push(c); return c; }, append(...c) { this.textContent += c.map((x) => x.textContent ?? x).join(''); },
    setAttribute() {}, removeAttribute() {}, focus() {}, contains: () => false, click() { this.onclick?.(); },
  });
  const ids = {}, os = element(), saved = [];
  let blob = null;
  const context = {
    SidecarPatch, setTimeout, console, URLSearchParams, location: { search: '' },
    Blob: class { constructor(parts) { this.bytes = parts[0]; } },
    URL: { createObjectURL: (b) => { blob = b.bytes; return 'blob:x'; }, revokeObjectURL() {} },
    localStorage: { setItem() {} }, addEventListener() {},
    fetch: async (p) => ({ ok: true, json: async () => json(p) }),
    document: {
      documentElement: Object.assign(element(), { dataset: builds ? { builds } : {} }), links: [],
      getElementById: (id) => (ids[id] ??= element()),
      querySelectorAll: () => [os],
      createElement: (tag) => Object.assign(element(), tag === 'a' ? { click() { saved.push({ name: this.download, bytes: blob }); } } : {}),
    },
  };
  vm.createContext(context);
  vm.runInContext(read('public/patcher/patcher-page.js'), context);
  const $ = (id) => context.document.getElementById(id);
  await until('a version', () => $('tag').textContent);
  const options = () => $('patch').children.flatMap((g) => g.children.map((o) => ({ group: g.label, file: o.value })));
  return { $, os, saved, options };
}

test('[patcher page] each page lists its own builds, for both boxes', async () => {
  const { patches } = json('patches/index.json');
  for (const builds of ['', 'dev']) {
    const want = patches.filter((p) => !!p.dev === !!builds && !p.unreleased).map((p) => p.file);
    const page = await open(builds);
    assert.deepEqual(page.options().map((o) => o.file).sort(), want.sort(), builds || 'regular');
  }
  const dev = await open('dev');
  assert.deepEqual(dev.options().map((o) => o.group), ['Analog Rytm MKII', 'Analog Four MKII']);
});

const BOXES = {
  'Analog Rytm MKII': { env: 'SIDECAR_STOCK_174', send: 'send it to the Rytm', link: 'patch-and-flash/#send-it-to-the-rytm', get: 'analog-rytm-mkii' },
  'Analog Four MKII': { env: 'SIDECAR_STOCK_A4', send: 'send it to the Analog Four', link: 'analog-four/#set-it-up', get: 'analog-four-mkii' },
};
for (const [device, box] of Object.entries(BOXES)) {
  const stock = process.env[box.env];
  for (const p of json('patches/index.json').patches.filter((x) => x.dev && x.device === device)) {
    test(`[patcher page] dev, ${p.tag}: the ${device}'s file asked for, its flashing steps linked`, async () => {
      const page = await open('dev'), { $ } = page;
      $('patch').value = p.file;
      $('patch').onchange();
      assert.equal($('tag').textContent, p.tag);
      assert.equal($('drop-text').textContent, `Drop ${p.stock_name} here, or click to choose it.`);
      assert.equal(page.os.textContent, 'OS ' + p.os);
      assert.ok($('get').href.endsWith('/' + box.get));
      assert.equal($('send').textContent, box.send);
      assert.equal($('send').href, '../getting-started/' + box.link);
      // the pages and the headings the links name are in the manual
      for (const id of ['send', 'how', 'back']) {
        const [path, anchor] = $(id).href.replace('../', '').split('#');
        const md = read('src/content/docs/' + path.replace(/\/$/, '') + '.md');
        if (anchor) assert.match(md.toLowerCase().replace(/ /g, '-'), new RegExp('\\n##+-' + anchor + '\\n'), id);
      }
    });

    test(`[patcher page] dev, ${p.tag}: the stock file becomes the tested build`, { skip: !stock && box.env + ' is not set' }, async () => {
      const page = await open('dev'), { $ } = page;
      $('patch').value = p.file;
      $('patch').onchange();
      const bytes = readFileSync(stock);
      $('file').onchange({ target: { files: [{ name: p.stock_name, arrayBuffer: async () => new Uint8Array(bytes).buffer }] } });
      await until('the stock file accepted', () => !$('go').disabled);
      await $('go').onclick();
      assert.equal($('out-name').textContent, p.output);
      $('save').onclick();
      assert.equal(page.saved[0].name, p.output);
      assert.equal(sha(page.saved[0].bytes), p.output_sha256);
    });
  }
}
