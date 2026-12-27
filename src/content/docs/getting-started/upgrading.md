---
title: Upgrade an existing Sidecar
description: "How to upgrade a Sidecar that already runs: from 0.5.0 or later to 0.6.2 with the web update (the easy way) and then the Rytm firmware 0.6.0, from 0.4.x by SD card (the Rytm firmware, the card files and the new web page), how the web page itself is upgraded, and how to go back."
sidebar:
  order: 3.5
---

This page is for a Sidecar that already runs. For a new one, use [Set up Sidecar](/sidecar-expander/getting-started/setup/).

**The newest version is Sidecar 0.6.2 on the Pi, with the Rytm firmware 0.6.0.** 0.6.2 is a small Pi-only fix release ([release notes](/sidecar-expander/release-notes/#sidecar-062)): **if you run 0.6.0 or 0.6.1 on the Pi and 0.6.0 on the Rytm, update the Pi and you are done, there is nothing to flash.** From 0.5.x, update the Pi to 0.6.2 directly, then flash the Rytm.

**Sidecar 0.6.0 was a Pi and Rytm release: update the Pi first, then flash the Rytm firmware 0.6.0** ([below](#then-the-rytm-flash-060)). The Pi update works on its own: a Pi 0.6.0 with a Rytm on older firmware keeps working, without FX OFFLOAD, LFO 2 and the load meter, which need the Rytm firmware 0.6.0. Pi 0.6.0 with Rytm 0.6.0 is the tested pair. A Rytm 0.6.0 on an older Pi was not tested, so update both. **Two things change when you update:**

- **FX OFFLOAD is on for projects that have not answered**, when the Rytm can take it. The first time, the PROJECT page opens with a notice; NO keeps the Rytm's own effects ([FX OFFLOAD](/sidecar-expander/using/fx-offload/#the-default-for-new-projects)).
- **The knobs on the Sidecar's pages are slower** (a unit for three counts), and **an LFO 2 row set only on a project's default LFO file no longer plays on kits that have no file of their own** ([LFO 2 and your kits](/sidecar-expander/using/fx-offload/#lfo-2-and-your-kits)).

The 0.5.3 change still applies if you come from 0.5.2 or earlier: a PRE send FX and the computer's audio outputs 2/3 are no longer polarity-inverted against the Rytm.

Back up every project before you flash. Going back to an older OS loses scene locks and PERF depths on the Sidecar's own parameters ([Going back](#going-back)).

## From 0.5.0 or later to 0.6.2 (the easy way)

1. Download `sidecar-0.6.2.scu` from the [Sidecar 0.6.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.2) (one file for the Pi 4 and the Pi 5; check it against its `.sha256`).
2. Open the Sidecar's web page, **Settings > Update**, and pick the file. 0.6.2 has a three-number version, so the update offers itself on 0.6.1, 0.6.0 and every 0.5.x **without** the "Install it anyway" box. It updates the firmware and the web page together ([Updating from the web page](/sidecar-expander/using/web-ui/#updating-from-the-web-page-050)).
3. Press **Install** and wait for the **trial boot**. Audio stops for about a minute; keep the Sidecar switched on. The page follows the trial ("Trying 0.6.2 ... permanent in 20 s"), then says "Updated to 0.6.2". Reload the page: the update brings its own web app.

**If the Sidecar does not come back,** switch it off and on. It runs your old version again, by itself. Your projects, samples, `/Plugins` and settings stay. The **Back to** button on the Update card returns to the version before the update later, if you want to.

The new touchscreen themes are not switched on by the update: the display stays as it was. Choose one in **Settings > Display > UI style** ([The display](/sidecar-expander/using/display/#themes-and-looks)).

## From 0.4.x to 0.6.0 (by SD card)

0.4.x cannot update itself from its web page, so the first step is to 0.6.0, by SD card. After that, take 0.6.2 with the [web update](#from-050-or-later-to-062-the-easy-way).

1. **Back up the Rytm's projects** with Transfer. The Rytm must run **OS 1.74**. If it runs an older OS, install Elektron's stock OS 1.74 first ([Recovery to stock](/sidecar-expander/getting-started/recovery/) has the stock files).
2. **Flash the Rytm firmware 0.6.0** with the patcher ([Patch and flash the Rytm](/sidecar-expander/getting-started/patch-and-flash/)).
3. **Download the card files for your screen size** (800x480 or 1024x600) from the Sidecar 0.6.0 release, and check them against their `.sha256`. The card files are `sidecar-pi-sd-0.6.0-78a13bd-800x480.zip` and the same for 1024x600; the release zip `sidecar-0.6.0.zip` holds them too, under "Card files".
4. **Switch the Pi off, put its SD card in your computer, unzip the card files and copy everything over the card's top level, replacing files.**
   - This includes the **hidden folder `.rytm`**. The Mac's Finder hides it: press Cmd+Shift+. to show it. On Windows turn on "Hidden items" in the Explorer's View menu.
   - Your samples, recordings, `/Plugins/` and the settings in `/.rytm` stay. The new `/.rytm/www-next` folder (the new web page) is added.
   - **The card files include `config.txt` and `cmdline.txt`.** They replace yours, together with any option you added (the Ethernet address, Wi-Fi, the display, the USB-C mode). **Keep a copy of your `cmdline.txt` and `config.txt` first** and put your lines back, or make new files with the [card config editor](/sidecar-expander/getting-started/config-editor/): paste your old files into it first and it keeps the options it does not manage.
5. **Put the card back in the Pi and switch it on.** Open `sidecar.local`: the new web page opens. If the browser shows the old page, force a reload (Cmd+Shift+R, or Ctrl+F5 on Windows and Linux). The old page is still there at `sidecar.local/classic`.
6. **If the classic page still comes up,** the `www-next` folder did not get copied. Repeat step 4 with hidden files shown.
7. **If a touch lands in the wrong place** on the touchscreen after the upgrade, calibrate it: on the touchscreen open **Settings > Display > Touch: Calibrate** and touch the four crosses as they appear, one at each corner. The calibration is kept on the card ([Touch](/sidecar-expander/using/display/#touch)). If you cannot reach the button, set `touchcal=off` from the web page's console and try again.

An alternative: write the 0.6.0 **SD card image** to a **new** card with Raspberry Pi Imager ([Set up Sidecar](/sidecar-expander/getting-started/setup/), step 6). It erases that card, so copy your samples and `/Plugins/` over from the old card first.

A Rytm that stays on the Rytm firmware 0.4.4 works with the 0.6.0 card, without what needs the new Rytm firmware: see [Upgrading from 0.4.4](/sidecar-expander/release-notes/#upgrading-from-044) in the release notes.

## Then: the Rytm, flash 0.6.0

The Rytm firmware 0.6.0 (OS 1.74 only) is 0.5.3 on a leaner base, plus the Rytm side of FX OFFLOAD, LFO 2, SEND FX 1 and 2 as lockable fields with scene locks and PERF that play, paired tracks that use their own sends, the Rytm's lights and keys on the SEQ page, and the poly page lights fix ([Release notes](/sidecar-expander/release-notes/#sidecar-060)). To flash it: **back up your projects first** (never flash without a backup), then open the web flasher, choose the build `rel0-6-0-os1.74`, drop in your own stock OS 1.74 and send the result to the Rytm ([Patch and flash the Rytm](/sidecar-expander/getting-started/patch-and-flash/)). A Rytm that stays on 0.5.3 keeps working with the Pi 0.6.0, without FX OFFLOAD, LFO 2 and the load meter.

## From 0.6.0 onward

The same steps: download the release's `.scu` update file, **Settings > Update**, pick the file, wait for the trial boot. The "Install it anyway" box is needed only when a version cannot be compared (a version with four numbers on a Sidecar older than 0.5.1.1). The Rytm firmware needs a new flash only when the release notes say so.

## The web page

The new web page is **not part of the kernel**. It is a set of files on the SD card, in `/.rytm/www-next/`. Opening `sidecar.local` shows it when `/.rytm/www-next/index.html` (or `index.html.gz`) is on the card, and the classic page otherwise. The classic page stays at `/classic`.

- Each release brings its own web page: in the card files, and in the `.scu` update file. There is nothing to install separately.
- Your browser holds nothing that needs an update, only a cache: reload the page after an update.

## Going back

To go back to 0.4.4, flash the Rytm firmware 0.4.4 and copy the 0.4.4 card files back ([Recovery to stock](/sidecar-expander/getting-started/recovery/)). A 0.4.4 Sidecar does not read the new LFO files: see the known issues in the [release notes](/sidecar-expander/release-notes/). After a web update, the **Back to** button on the Update card returns to the version before it.

**Going back from 0.6.0 to an older Rytm firmware or OS.** Scene locks and PERF depths on the Sidecar's own parameters (SFX1, SFX2, SEND FX P2..P5) are **lost in whatever the older OS saves**. Loading a project with the older OS, without saving it, is safe (tested in the emulator with saved data). Back up your projects before you flash, and do not save over a project you want to keep.
