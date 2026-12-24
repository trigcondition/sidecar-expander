// SPDX-License-Identifier: GPL-2.0-or-later
// Runs the patcher's core (sidecar-patch.js, as it is) beside the page, so the page can show how far it is.
importScripts('sidecar-patch.js');
onmessage = ({ data }) => {
  try {
    const res = SidecarPatch.patch(data.stock, data.doc, (m) => postMessage({ log: m }));
    postMessage({ res });
  } catch (e) {
    postMessage({ error: String(e.message || e) });
  }
};
