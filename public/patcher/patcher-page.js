// SPDX-License-Identifier: GPL-2.0-or-later
// The patcher page: the version list, the stock file, and what the page says. The patching itself, with its checks of the
// stock file and of the result, is sidecar-patch.js; nothing here changes a byte of what it returns.
(() => {
  const $ = (id) => document.getElementById(id);
  const STAGES = [[/^Stock file OK/, 'Your file is right. Adding Sidecar ...'], [/^Applied/, 'Packing the new file. This takes a few seconds ...'], [/^Result OK/, 'Checked: the result is right.']];
  const DEV = document.documentElement.dataset.builds === 'dev';   // patcher/dev/: the development builds, and only those
  let all = [], patches = [], build = null, stock = null, url = null, busy = false, turn = 0;
  const docs = {};       // the patch files read so far, by name

  const isA4 = () => build && build.device === 'Analog Four MKII';
  const show = (id, text) => { $(id).hidden = !text; if (text) $(id).textContent = text; };

  // the three steps: done, current, or to do (a step to do is disabled)
  function steps() {
    const at = !build ? 1 : !stock ? 2 : 3;
    for (let n = 1; n <= 3; n++) {
      const li = $('step-' + n), state = n < at || (n === 3 && url) ? 'done' : n === at ? 'current' : 'todo';
      li.dataset.state = state;
      if (state === 'current') li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    }
    $('patch').disabled = !build || busy;
    $('drop').disabled = !build || busy;
    $('go').disabled = !stock || busy;
    $('save').disabled = !url || busy;
    $('go').classList.toggle('main', !url);
    $('save').classList.toggle('main', !!url);
  }
  function reset() {             // the result of an earlier choice goes
    if (url) { URL.revokeObjectURL(url); url = null; }
    $('done').hidden = $('details').hidden = $('busy').hidden = true;
    show('error', '');
  }
  const detail = (k, v) => { const p = document.createElement('p'); p.textContent = k + ' '; const c = document.createElement('code'); c.textContent = v; p.appendChild(c); $('log').appendChild(p); };

  function dropText() {
    const t = $('drop-text');
    t.textContent = '';
    if (stock) { t.append(stock.name); return; }
    const b = document.createElement('b');
    b.textContent = build.stock_name;
    t.append('Drop ', b, ' here, or click to choose it.');
  }

  function choose() {
    build = patches.find((p) => p.file === $('patch').value);
    reset();
    $('desc').textContent = build.description || '';
    $('tag').textContent = build.tag;
    for (const e of document.querySelectorAll('.os-name')) e.textContent = 'OS ' + build.os;
    const a4 = isA4();
    $('get').href = 'https://www.elektron.se/support-downloads/' + (a4 ? 'analog-four-mkii' : 'analog-rytm-mkii');
    $('send').textContent = 'send it to the ' + (a4 ? 'Analog Four' : 'Rytm');
    $('send').href = a4 ? '../getting-started/analog-four/#set-it-up' : '../getting-started/patch-and-flash/#send-it-to-the-rytm';
    $('how').href = a4 ? '../getting-started/analog-four/' : '../getting-started/patch-and-flash/';
    $('back').href = a4 ? '../getting-started/analog-four/#back-to-stock' : '../getting-started/recovery/';
    show('file-msg', '');
    const f = stock;             // a file is for the stock OS of the version it was dropped for
    stock = null;
    dropText();
    steps();
    if (f && f.stock_name === build.stock_name) check(f.name, f.bytes);
  }

  async function patchFile(b) {
    if (!docs[b.file]) {
      const r = await fetch('patches/' + b.file);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      docs[b.file] = await r.json();
    }
    return docs[b.file];
  }

  // why a file is refused, in plain words
  function wrong(name, bytes, sha) {
    const want = build.stock_name, os = /OS_?(\d\.\d+)/i.exec(name), made = all.find((p) => p.output_sha256 === sha);
    if (made) return 'This file has Sidecar in it already (' + made.output + '). Drop the stock file from Elektron: ' + want + '.';
    if (/\.zip$/i.test(name) || (bytes[0] === 0x50 && bytes[1] === 0x4B)) return 'This is a zip file. Unzip it first, then drop the ' + want + ' that is inside.';
    if (os && os[1] !== build.os) return 'This looks like OS ' + os[1] + ', and this version needs OS ' + build.os + '. Drop ' + want + ', or choose another version above.';
    return 'This is not the stock OS ' + build.os + ' file, or it has been changed. Download it again from Elektron\'s support page, unzip it, and drop ' + want + '.';
  }

  async function check(name, bytes) {
    const b = build, me = ++turn;
    reset();
    stock = null;
    steps();
    let doc;
    try { doc = await patchFile(b); } catch (e) {
      if (me === turn) fileMsg('The version\'s patch could not be loaded. Check your internet connection and try again.', true);
      return;
    }
    if (me !== turn) return;     // another file or version was chosen meanwhile
    const sha = SidecarPatch.sha256hex(bytes);
    if (sha !== doc.stock.syx_sha256) { dropText(); fileMsg(name + ': ' + wrong(name, bytes, sha), true); return; }
    stock = { name, bytes, stock_name: b.stock_name };
    dropText();
    fileMsg('This is the right file: the unmodified OS ' + b.os + '.', false);
    steps();
  }
  function fileMsg(text, bad) { show('file-msg', text); $('file-msg').className = 'msg ' + (bad ? 'bad' : 'ok'); }
  function take(f) {
    if (!f || !build || busy) return;
    f.arrayBuffer().then((b) => check(f.name, new Uint8Array(b)), () => fileMsg(f.name + ': the browser could not read this file. Try again, or copy it to another folder first.', true));
  }

  // the core in a worker; in the page itself where a worker cannot start
  function run(bytes, doc, log) {
    const here = () => new Promise((ok, no) => setTimeout(() => { try { ok(SidecarPatch.patch(bytes, doc, log)); } catch (e) { no(e); } }, 50));
    return new Promise((ok, no) => {
      let w, spoke = false;
      try { w = new Worker('patch-worker.js'); } catch (e) { here().then(ok, no); return; }
      w.onmessage = ({ data }) => {
        spoke = true;
        if (data.log) { log(data.log); return; }
        w.terminate();
        if (data.res) ok(data.res); else no(new Error(data.error));
      };
      w.onerror = (e) => { e.preventDefault(); w.terminate(); if (spoke) no(new Error(e.message || 'the worker stopped')); else here().then(ok, no); };
      w.postMessage({ stock: bytes, doc });
    });
  }

  $('go').onclick = async () => {
    const b = build, f = stock;
    reset();
    $('log').textContent = '';
    busy = true;
    steps();
    $('busy').hidden = false;
    $('busy-text').textContent = 'Checking your file ...';
    try {
      const doc = await patchFile(b);
      const res = await run(f.bytes, doc, (m) => { const s = STAGES.find(([re]) => re.test(m)); $('busy-text').textContent = s ? s[1] : m; });
      const sha = SidecarPatch.sha256hex(res);
      if (sha !== doc.output.syx_sha256) throw new Error('the result changed on its way to the page');
      url = URL.createObjectURL(new Blob([res], { type: 'application/octet-stream' }));
      $('save').onclick = () => { const a = document.createElement('a'); a.href = url; a.download = doc.output.name; a.click(); };
      $('out-name').textContent = doc.output.name;
      $('done').hidden = false;
      window.sidecarCount?.('patched/' + b.tag);   // that a patch was made and for which version, nothing about the file (stats.js)
      detail('Build', b.tag);
      detail('SHA-256 of the new file', sha);
      detail('SHA-256 of your stock file', doc.stock.syx_sha256);
    } catch (e) {
      show('error', 'It did not work, and nothing was saved. Reload the page and try once more. If it happens again, tell us on Discord, with the line under Details.');
      detail('Build', b.tag);
      detail('Error', String(e.message || e));
    }
    $('details').hidden = false;
    $('busy').hidden = true;
    busy = false;
    steps();
    if (url) $('save').focus();
  };

  $('drop').onclick = () => $('file').click();
  $('file').onchange = (e) => { take(e.target.files[0]); e.target.value = ''; };
  const zone = $('step-2');
  zone.ondragover = (e) => { e.preventDefault(); if (build && !busy) $('drop').classList.add('over'); };
  zone.ondragleave = (e) => { if (!zone.contains(e.relatedTarget)) $('drop').classList.remove('over'); };
  zone.ondrop = (e) => { e.preventDefault(); $('drop').classList.remove('over'); take(e.dataTransfer.files[0]); };
  for (const t of ['dragover', 'drop']) addEventListener(t, (e) => e.preventDefault());   // a file beside the box must not open

  // The list: the newest first, older ones and each other box in groups of their own. "unreleased" builds stay hidden
  // unless the address ends in ?unreleased=1. "dev" builds are on patcher/dev/ alone, the others here alone.
  steps();
  fetch('patches/index.json').then((r) => r.json()).then((list) => {
    const hold = new URLSearchParams(location.search).has('unreleased');
    all = list.patches;
    patches = all.filter((p) => !!p.dev === DEV && (hold || !p.unreleased));
    if (!patches.length) { $('patch').innerHTML = '<option>No development version right now</option>'; show('desc', 'There is no development version at the moment. The regular patcher has the current release.'); return; }
    const main = patches[0].device, sel = $('patch'), groups = {};
    sel.textContent = '';
    for (const p of patches) {
      const g = p.device !== main ? p.device : /\(older/.test(p.title) ? main + ', older versions' : main;
      if (!groups[g]) { groups[g] = document.createElement('optgroup'); groups[g].label = g; sel.appendChild(groups[g]); }
      const o = document.createElement('option');
      o.value = p.file; o.textContent = p.title;
      groups[g].appendChild(o);
    }
    sel.value = patches[0].file;
    sel.onchange = choose;
    choose();
  }).catch(() => { $('patch').innerHTML = '<option>The list could not be loaded</option>'; show('desc', 'Check your internet connection and reload the page. (It works from the site, not as a file on your computer.)'); });

  // the theme: the manual's own setting
  const theme = $('theme'), root = document.documentElement;
  const paint = (t) => { if (t) root.dataset.theme = t; else delete root.dataset.theme; theme.value = t || ''; };
  paint(root.dataset.theme);
  theme.onchange = () => { paint(theme.value); try { localStorage.setItem('starlight-theme', theme.value); } catch (e) { /* not kept */ } };
  addEventListener('storage', (e) => { if (e.key === 'starlight-theme') paint(e.newValue); });
  if (root.classList.contains('embedded')) for (const a of document.links) { a.target = '_blank'; a.rel = 'noopener'; }
})();
