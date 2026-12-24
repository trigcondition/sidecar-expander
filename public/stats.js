// Visitor counts for this site, with GoatCounter (https://www.goatcounter.com, open source). No cookies, no profile of
// anyone. Sent: the page's address without what comes after ? or #, its title, the page that linked here and the width
// of the screen; for three clicks (Get started, a download, a finished patch) also a name. A file you drop on the
// patcher, or anything about it, is never sent. What we count and why: /sidecar-expander/about/privacy/
(() => {
  const TO = 'https://sidecar.goatcounter.com/count', HERE = 'trigcondition.github.io', KEY = 'sidecar-no-count';
  try {   // your own browser out of the counts: open any page with #do-not-count (or #count to go back)
    if (location.hash === '#do-not-count') localStorage.setItem(KEY, '1');
    if (location.hash === '#count') localStorage.removeItem(KEY);
  } catch (e) { /* storage is off: nothing to keep */ }
  const off = () => {
    try { if (localStorage.getItem(KEY)) return true; } catch (e) { /* as above */ }
    return location.hostname !== HERE || navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  };
  const send = (data) => {
    if (off()) return;
    const q = new URLSearchParams({ ...data, s: screen.width, rnd: Math.random().toString(36).slice(2, 7) });
    try { navigator.sendBeacon(`${TO}?${q}`); } catch (e) { /* blocked: not counted */ }
  };
  const event = (name) => send({ p: name, t: name, e: 'true' });
  window.sidecarCount = event;

  if (self === top) {   // the patcher inside the setup guide is not a visit of its own
    const page = () => send({ p: location.pathname, t: document.title, r: document.referrer.split(/[?#]/)[0] });
    if (document.visibilityState === 'visible') page();
    else document.addEventListener('visibilitychange', page, { once: true });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const file = a.href.match(/github\.com\/trigcondition\/[\w-]+\/releases\/download\/[^/]+\/([^/?#]+)$/);
    if (file) event(`download/${file[1]}`);
    else if (a.matches('.hp-btn.main, .hp-door.main') && a.pathname.endsWith('/getting-started/setup/')) event('get-started');
  }, true);
})();
