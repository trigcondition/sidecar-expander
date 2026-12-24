---
title: What we count
description: This site counts visits without cookies. The Sidecar itself reports nothing.
---

We like to know whether anyone reads this site, and which pages help. So we count visits, as few details as we can.

## On this site

The counts go to [GoatCounter](https://www.goatcounter.com), a small open-source counter. There are **no cookies**, and nobody is followed from one site to another. For each page view it gets:

- the page's address and title,
- the page that linked here (such as a forum),
- the width of your screen,
- what every web request carries, such as your browser's name and your IP address. [GoatCounter's privacy page](https://www.goatcounter.com/help/privacy) says what it does with those.

Three clicks are counted as well: **Get started**, a **download**, and a **finished patch** in the web patcher (with the Sidecar version, such as `rel0-6-0-os1.74`).

**The OS file you drop on the patcher never leaves your computer,** and nothing about it is sent.

## Not on the Sidecar

The Pi and the Rytm firmware report nothing to us: no usage, no crash reports, no check for updates.

## Leaving yourself out

- A browser that sends **Do Not Track** or **Global Privacy Control** is not counted.
- Or put `#do-not-count` behind the address of any page here and reload it: this browser is not counted from then on. `#count` undoes it.
- A content blocker works too. The site does not need the counter.

The code is short: [`stats.js`](https://github.com/trigcondition/sidecar-expander/blob/main/public/stats.js).
