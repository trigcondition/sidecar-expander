// The visitor counts (public/stats.js): what is sent, and when nothing is.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../public/stats.js', import.meta.url), 'utf8');
function page({ host = 'trigcondition.github.io', path = '/sidecar-expander/patcher/', hash = '', nav = {}, kept = {}, framed = false, ref = '' } = {}) {
  const sent = [], on = {};
  const w = {
    location: { hostname: host, pathname: path, hash, search: '?secret=1' },
    localStorage: { getItem: (k) => kept[k] ?? null, setItem: (k, v) => { kept[k] = v; }, removeItem: (k) => { delete kept[k]; } },
    navigator: { sendBeacon: (u) => { sent.push(new URL(u)); return true; }, ...nav },
    document: { visibilityState: 'visible', title: 'T', referrer: ref, addEventListener: (t, f) => { on[t] = f; } },
    screen: { width: 1440 }, URLSearchParams, Math,
  };
  w.window = w; w.self = w; w.top = framed ? {} : w;
  vm.runInNewContext(code, w);
  const click = (href, main = false) => on.click({ target: { closest: () => ({ href, pathname: new URL(href).pathname, matches: () => main }) } });
  return { sent, w, click, kept };
}
const p = (u) => u.searchParams.get('p');

test('[stats] a visit: path, title, referrer without its query, screen; nothing after ? or #', () => {
  const { sent } = page({ ref: 'https://www.reddit.com/r/Elektron/?user=x#y' });
  assert.equal(sent.length, 1);
  assert.deepEqual([...sent[0].searchParams.keys()].sort(), ['p', 'r', 'rnd', 's', 't']);
  assert.equal(p(sent[0]), '/sidecar-expander/patcher/');
  assert.equal(sent[0].searchParams.get('r'), 'https://www.reddit.com/r/Elektron/');
  assert.ok(!sent[0].href.includes('secret'));
});
test('[stats] downloads, Get started and a finished patch are named; other links are not counted', () => {
  const { sent, click, w } = page();
  click('https://github.com/trigcondition/sidecar-firmware/releases/download/v0.6.0/sidecar-0.6.0.scu');
  click('https://trigcondition.github.io/sidecar-expander/getting-started/setup/', true);
  click('https://trigcondition.github.io/sidecar-expander/using/lfo/');
  w.sidecarCount('patched/rel0-6-0-os1.74');
  assert.deepEqual(sent.slice(1).map(p), ['download/sidecar-0.6.0.scu', 'get-started', 'patched/rel0-6-0-os1.74']);
});
test('[stats] nothing is sent: another host, Do Not Track, Global Privacy Control, a robot, left out by hand', () => {
  for (const o of [{ host: 'localhost' }, { host: 'fork.github.io' }, { nav: { doNotTrack: '1' } }, { nav: { globalPrivacyControl: true } }, { nav: { webdriver: true } }, { hash: '#do-not-count' }]) {
    const { sent, w } = page(o);
    w.sidecarCount('patched/x');
    assert.equal(sent.length, 0, JSON.stringify(o));
  }
  const kept = { 'sidecar-no-count': '1' };
  assert.equal(page({ kept, hash: '#count' }).sent.length, 1);
  assert.deepEqual(kept, {});
});
test('[stats] the patcher inside the setup guide: no visit of its own, its finished patch counts', () => {
  const { sent, w } = page({ framed: true });
  assert.equal(sent.length, 0);
  w.sidecarCount('patched/x');
  assert.equal(sent.length, 1);
});
