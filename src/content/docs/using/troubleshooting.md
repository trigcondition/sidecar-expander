---
title: Troubleshooting and known issues
description: What to check when something does not work, and the issues we know about.
sidebar:
  order: 10
---

## First checks

| Symptom | Check |
|---|---|
| The Rytm shows the Sidecar machines but nothing plays, and nothing comes from the Pi | the Pi has not started the Sidecar. The card's files must be at its top level, not in a folder ([Check the card](/sidecar-expander/getting-started/install-pi/#make-the-sd-card)); the Rytm in a USB-A port of the Pi, not USB-C; the official supply. Pi 5: a red LED means it is off, press its power button once |
| The card shows as `bootfs`, or holds `initramfs8`, `initramfs_2712` or `fixup_cd.dat` | it is still a Raspberry Pi OS card, and the Pi starts that instead of the Sidecar (its `config.txt` is Raspberry Pi OS's). Erase the card to FAT32 (Raspberry Pi Imager: CHOOSE OS > Erase), then copy the card zip's contents again ([Make the SD card](/sidecar-expander/getting-started/install-pi/#make-the-sd-card)). Use the `sidecar-pi-sd-…` zip, not GitHub's "Source code" zip |
| No Sidecar voices | USB CONFIG is the Overbridge mode; the Rytm is plugged straight in, no hub; the Sidecar's log shows `ob: streaming` and `MIDI attached` (`sidecar.local` Log & console tab) |
| Sidecar voices are quieter than before, or than the Rytm's own voices | from 0.5.0 every Sidecar voice plays about 9 dB lower, so it no longer clips at the track ceiling. Set the balance with the track's level ([Voices and machines](/sidecar-expander/using/machines/)) |
| Voices silent right after plugging in | once the Rytm sent no USB MIDI for about 50 seconds while its audio already streamed. Wait a minute, or replug the USB cable |
| In CHRO mode every pad plays the same note on a Sidecar machine or a poly track | the track's sound: **CHROMATIC** on SYNTH or SYN+SMP (FUNC + FLTR); on OFF or SAMPLE the Rytm sends no pitch. A sound keeps the setting when its machine changes, so one track can be off while others work. Also check the track's arpeggiator is off. The MD drums take no pitch from the pads: tune them with PTCH |
| Chords held on the CHRO pads play one note, or the CHRO pads play nothing on a poly track | SETTINGS > MIDI CONFIG > PORT CONFIG: **PAD DEST** = INT+EXT and OUTPUT TO including USB. (Before 0.4.3 the first hit after selecting a poly track could be silent: update the card.) |
| In CHRO mode UP / DOWN do not move the pads' range on the SEQ page (UP + TRIG) or the ARP page (UP + FLTR) | update the card to 0.4.4 or later: before, those pages took UP / DOWN |
| No CONNECTED screen when the Rytm is switched on after the Sidecar | flash the Rytm firmware 0.4.4 or later: the Rytm firmware 0.4.0 shows it only when the Sidecar connects to a Rytm that is already on |
| The CHRO pads enter no notes into a held step on a poly track (JUNO, DAISYSP, PLAITS) | the pads enter notes only in **CHRO pad mode**: the CHRO key must be lit. The sound's CHROMATIC setting does not decide it. Update the card to 0.5.0: before, JUNO, DAISYSP and PLAITS poly tracks took no pad notes, and live recording missed them |
| A poly track on JUNO sounds late, or a chord swells in late | a slow JUNO attack (**ATK**) does it: try ATK 0. Also check that the poly track's **LENGTH** and **SPEED** match the Rytm track's |
| A MIDI keyboard on the Pi is silent on a poly track, or RECORD + PLAY records nothing from it | update the Sidecar to 0.6.1. Before, a poly track with JUNO, PLAITS, DAISYSP, DSP SAMPLE, MD, SAMPLER or a user machine took no keys, and the other machines could miss a live recording ([Record a keyboard on a poly track](/sidecar-expander/using/usb-audio-midi/#record-a-keyboard-on-a-poly-track)) |
| A JUNO track lost the CUT, RES, ENV, ATK, DEC or REL you set | update the Sidecar to 0.6.2. Before, the patch could write its own values over them. If a saved kit sounds different, choose its patch again, set the knobs and save the kit |
| The web page is gone from the USB-C cable after a restart (seen with the computer's screen locked) | unlock the computer and restart the Sidecar once more. Fixed in 0.7.0 |
| `UPDATE NOT PERMANENT YET - RESTART THE SIDECAR` on the screens | switch the Sidecar off and on ([Updating from the web page](/sidecar-expander/using/web-ui/#updating-from-the-web-page-050)) |
| Only the last note of a chord is recorded live | switch **CHORD REC** on ([POLY CONFIG](/sidecar-expander/using/sequencer/#poly-config), knob H). It is off by default |
| A track plays its previous machine after you changed the machine or the kit | it is a poly track, or a track with SYN off, that has not played its own sound since the start. Hit the track's pad once. With SYN off the pad does not help: switch SYN on, then hit the pad. Known since 0.5.0, fixed in 0.7.0 |
| The Sidecar restarts over and over since you set an OSC target | before 0.6.1 a target address that is not on the network did this. Take out the card, add `osc=0` (with a space before it) at the end of the one line in `cmdline.txt`, start, and update to 0.6.1. Then take `osc=0` out again |
| `NO PERF LOCK HERE` on a send effect's own knobs | the Pi is usually older than 0.6.0: PERF locks on the send effects need 0.6.0 or newer on both the Rytm and the Pi |
| Files in `/Bundles/kept-1` on the card | an import was interrupted, and the Sidecar finished it at the next start. Files that were in its way are kept there (from 0.6.1), in case you saved them since |
| A MIDI keyboard on the Pi plays the FM and poly tracks but not JUNO, PLAITS, DAISYSP or the Rytm's own sounds on other tracks | SETTINGS > MIDI CONFIG > PORT CONFIG: **RECEIVE NOTES** on and INPUT FROM including USB ([MIDI keyboards on the Pi](/sidecar-expander/using/usb-audio-midi/#midi-keyboards-on-the-pi)) |
| A track shows `!NAME` | the Sidecar cannot play that machine or effect: see [!NAME on the Rytm](/sidecar-expander/using/user-machines/#name-on-the-rytm) |
| P2..P5 show numbers, not names | the Sidecar's firmware is older than the mods: update it |
| `sidecar.local` does not open | a direct Ethernet cable; your computer's port on automatic (link-local) or 169.254.61.59/16; try <http://169.254.61.60>. From 0.6.1 a name of your own for the Sidecar (from your router, such as `sidecar.lan`) no longer works over the USB-C cable: use `sidecar.local` or the address |
| `sidecar.local` asks for a code | pair the browser once with the 8-digit code on the Rytm (SIDECAR MENU > WEB UI) or the touchscreen ([Pairing a browser](/sidecar-expander/using/web-ui/#pairing-a-browser)). Paired at the IP address but opening `sidecar.local` (or the other way round)? A browser treats them as two sites: pair at the one you use |
| "the web UI is off on the Rytm" | turn it on again: SIDECAR MENU > WEB UI > WEB UI ON |
| No Sidecar voices after the Pi restarted, while the Rytm stayed on | seen once: the Sidecar's audio to the Rytm stayed silent. Restart the Rytm |
| STUTTER is silent or always on | see [Set up STUTTER](/sidecar-expander/using/send-effects/#set-up-stutter-route-to-main): ROUTE TO MAIN off, P2 at 0 first |
| The Rytm froze | power cycle it, and report what the Sidecar was doing |
| The Pi does not start | the `# sidecar sdboot begin` block must stay in `config.txt` (the [card config editor](/sidecar-expander/getting-started/config-editor/) writes a fresh `config.txt` and `cmdline.txt` for your board and display); use the official supply: 5.1 V 3 A for the Pi 4, 27 W for the Pi 5 (a weak supply browns out with a display attached). A Pi 5 showing its boot diagnostics screen needs a bootloader update |
| `POWER TOO WEAK` on the display, a Power warning on the web page | the supply is too weak: the official one, plugged in directly (Pi 5: the 27 W (5 V 5 A) adapter; Pi 4: the official 15 W (5.1 V 3 A) supply; the message names the board's own) |
| Pi 5: the web page is slow over Wi-Fi, "503 busy" | power the Pi 5 from the 27 W adapter directly, not from a hub's port |
| Clicks or muted voices when the Pi is hot, `CLOCK LOWERED` on STATUS | the temperature on the Status tab: see [Keeping it cool](#keeping-it-cool) |
| The Pi restarted by itself | see [After an unexpected restart](#after-an-unexpected-restart) |
| The pairing code keeps appearing, the Sidecar freezes when the Rytm connects, or the Rytm drops off again and again | see [The Rytm keeps disconnecting](#the-rytm-keeps-disconnecting) |
| Pi 5: no picture on HDMI | micro-HDMI 0 (next to USB-C), connected before power-on; `hdmi_force_hotplug=1` under `[pi5]` in `config.txt` (the [card config editor](/sidecar-expander/getting-started/config-editor/) makes the file) |

## Keeping it cool

The Pi 4B runs the Sidecar at 1500 MHz. When the chip gets too hot the Pi protects itself: at **78 °C** it drops its clock to **600 MHz**, and the Sidecar has far less room to render: expect dropouts. The clock goes back to 1500 MHz when the chip is at 75 °C again. The limit is set by `socmaxtemp=78` in `cmdline.txt` (78 is the highest the Pi software allows; the Pi's own firmware still protects itself at 80 and 85 °C). New SD cards already have `socmaxtemp=78`. On a card you made earlier, open `cmdline.txt` on the card (it is one line) and add ` socmaxtemp=78` at the end, with a space before it, then put the card back and restart. Without it the Pi slows down at 60 °C.

**Idle sleep (0.4.0):** all four cores now sleep while they wait instead of spinning, so the Pi runs cooler: on a Pi 5 with a light load, 66 °C flat where it reached 79 °C in 16 minutes before. `/status` shows it as "idle". `idlewfe=0` in `cmdline.txt` turns it off.

On a Pi 5 the Sidecar drives the fan header itself (AUTO, ON or OFF): see [The Pi 5's fan](/sidecar-expander/using/pi5-fan/).

| Temperature | What you see |
|---|---|
| below 78 °C | nothing: the full clock |
| 78 to 79 °C | the clock is lowered to 600 MHz. Quietly: the STATUS page's CPU line says `CLOCK LOWERED`, and the web page's Temperature tile says so too. No popup |
| 80 °C and up | the warning: a banner on the touchscreen (`SOC 80C - CLOCK LOWERED TO 600 MHZ`), a popup on the Rytm (`SOC 80C CLOCK LOWERED / TO 600 MHZ (UP+T10)`, or `SIDECAR RUNNING HOT / SEE STATUS` when the clock is not lowered), HOT on the STATUS page. It goes away below 75 °C |

- **Use a good heatsink or a fan**, especially in a closed case or with a display attached. This is the real fix. A good passive heatsink (a large aluminium heatsink case) works well and is silent. A case fan helps a lot: on a Pi 4 in a display case, 72 °C while playing without the fan, 56 °C within a minute with it.
- **Watch the temperature:** the web page's Status tab and the touchscreen's STATUS page (UP + T10). Under 75 °C the Pi always runs at its full clock.
- The Rytm's popup does not cover a page you are working on: it waits until you close the page.
- **Lower the clock** while you find a fix: on the touchscreen **Settings > System > CPU clock** (it is not on the web page; the console's `cpumhz=1200` / `cpumhz=1000` or the same word in `cmdline.txt` do the same) runs the Pi at 1200 or 1000 MHz instead of 1500. It runs cooler, and the Sidecar's voice budget follows the clock.
- The fan of a case with its own display (such as the GeeekPi case) is controlled by the case, not by the Sidecar: turn it on in the case's own display menu.

## The Rytm keeps disconnecting

You may see it as: the pairing code keeps appearing, the Sidecar freezes when the Rytm connects, or the Rytm drops off the Pi again and again. A cable that is not seated is the first thing to check. **In the case we could trace, it was a ground problem** between the Pi's power supply and the gear on the Rytm's outputs: it was stable with only the Pi's supply, the Rytm and headphones, came back with the main outs plugged in, and was stable again with the Pi on a power bank. A bad cable, port or supply can do the same.

**Test it first.** Unplug everything except the Pi's own supply, the Rytm and headphones on the Rytm: no audio cables, no mixer, no computer, no other USB device. If the Rytm stays connected now, a ground problem is likely. Then put things back one at a time and see which one brings it back.

**What can help**, from the cheapest:

1. **Plug the Pi's supply into the same power strip as the Rytm's.**
2. **Power the Pi from a power bank** for a quick test. A battery has no link to the mains earth. If the problem goes away, you know where it is.
3. **Try another supply** for the Pi.
4. **Use balanced cables** (TRS or XLR) from the Rytm to your mixer or interface.
5. **Put a stereo line isolator with transformers** in the audio cables.
6. **A powered USB hub** between the Rytm and the Pi (we have not tested this).

**Never remove or cover the ground pin of a plug.** It is there for your safety.

**Do not buy a cheap USB isolator.** They are too slow for the Rytm's USB connection.

**Sidecar 0.6.0 fixes one related fault:** after many disconnects (about 70 to 135 on a Pi 5; a Pi 4 should get there sooner: calculated, not measured) the Pi could restart. It is fixed and tested on a Pi 5 with 1200 automatic disconnects.

**Cable pulls by hand, on 0.6.0.** We pulled the Rytm's USB cable on both boards, slowly and quickly: 10 times on a Pi 4 and 13 times on a Pi 5. After every pull the number of USB requests in use stayed the same, the Pi did not restart and the audio had no underruns (on the Pi 5 we also heard no clicks). The 0.5.3 Pi lost 7 to 16 requests a pull. You can watch the number: the log's link-up line reads `link up, N drops since the boot, M USB requests in use`, and the Pi writes one warning, `USB requests in use of 256: a leak`, once the count passes three quarters of the pool. The disconnects themselves still need one of the fixes above.

**If it keeps happening, send a log.** Download the black box right after the problem and before you restart ([the black box](#the-black-box)), and say about when it happened and what was plugged in. Also save `http://sidecar.local/log` and `/status` ([Reporting](#reporting)). The black box has no password or pairing code in it.

## After an unexpected restart

<span class="sc-test">in testing</span> New in 0.3.0. If the Pi restarts by itself (it hung and its watchdog restarted it, or it hit an error), it notes what each part was doing just before. At the next start it writes that note, with the last 32 KB of the log, to **`/.rytm/prevboot.txt`** on the SD card, about a minute after it starts. The log (`sidecar.local`, Log & console) shows lines starting with `crumb:` right after the start.

- To read it: take the card out and open `/.rytm/prevboot.txt` on a computer (the `.rytm` folder is hidden: show hidden files). The web page cannot read `/.rytm/`.
- Attach the file to your report. It holds the log's lines (project and sample names can be in it), never a password or a pairing code.
- After a power cut there is no note: the Pi's memory is lost with the power. A planned restart (an install, a setting) keeps the last crash's note.

## The black box

<span class="sc-test">in testing</span> New in 0.3.1. The Pi writes its whole log to the card as it runs, so the last seconds before a crash, a restart or a dropped Rytm link are still there afterwards, also after a power cut (only the last seconds can be missing).

- The files are **`/.rytm/blackbox.log`** and, older, **`/.rytm/blackbox.1.log`**, up to 8 MB each, about 2 hours of log a file.
- **Download it from the web page** (easiest; <span class="sc-test">New in 0.5.2</span>): open **Settings > About** and press **Download black box**. It saves one text file, `sidecar-blackbox-YYYYMMDD-HHMM.txt`, with the Sidecar version, the board and the time of the download, then the last crash's note (if there is one), `blackbox.1.log` and `blackbox.log`. It works over the USB-C cable and over Wi-Fi; a large file takes a little while and the button shows how far it is. The page must be paired with the Sidecar (**Settings > Access**). Passwords, Wi-Fi keys and pairing codes are blanked in the file. Send it when you report a problem, and save it before you restart the Sidecar.
- **From the SD card** (when the web page does not answer): switch the Pi off soon after the problem, take the card out and copy `.rytm/blackbox.log` and `.rytm/blackbox.1.log` on a computer (the `.rytm` folder is hidden: show hidden files). Attach them to your report, zipped if they are too large, and say at about what time it happened.
- It holds the log's lines (project and sample names can be in it), never a password or a pairing code.
- Tools paired with the Sidecar can read it over the network: [`GET /blackbox`](/sidecar-expander/using/web-ui/#the-black-box).

## The Rytm feels slow or laggy

New in 0.5.2. Pads, knobs or the screen answer late while the Sidecar is attached. The black box can show why, if it has a marker at that time.

1. **Press Lag now** when it happens: top of every page of `sidecar.local`, or Settings > About ([Lag now](/sidecar-expander/using/web-ui/#lag-now)). Press it again if it gets worse. Several markers are fine.
2. **Stop playback for a minute** and note whether the lag clears.
3. **Get the black box before you restart.** Press **Download black box** in **Settings > About** ([the black box](#the-black-box)). If the page does not answer, take the card out and copy `/.rytm/blackbox.log` and `/.rytm/blackbox.1.log`.
4. **Send it** with a note: roughly what time it happened (the markers use the Sidecar's uptime, so say about how long after switching on), what was playing, and whether stopping playback cleared it.

The black box holds roughly the last 1.5 to 3 hours of log, in two files. Copy it soon after the problem.

## Known issues

The releases' own lists are in the release notes: [0.4.4](/sidecar-expander/release-notes/#known-issues-in-044), [0.4.3](/sidecar-expander/release-notes/#known-issues-in-043), [0.4.2](/sidecar-expander/release-notes/#known-issues-in-042), [0.4.1](/sidecar-expander/release-notes/#known-issues-in-041), [0.4.0](/sidecar-expander/release-notes/#known-issues-in-040), [0.3.2](/sidecar-expander/release-notes/#known-issues-in-032), [0.3.1](/sidecar-expander/release-notes/#known-issues-in-031), [0.3.0](/sidecar-expander/release-notes/#known-issues-in-030).

### Rytm mods

- **User FX slots are not available yet.** The TYPE list offers the built-in effects only.
- **OS 1.74 only (0.5.0).** Sidecar 0.5.0 has one build, for OS 1.74 (0.4.4 and older also had one for 1.73). The 1.74 build has run on a real Rytm. On any other OS, first flash Elektron's stock 1.74 file, as any OS update. You can move between 1.73 and 1.74 in both directions with Elektron's stock files; back up your projects first, and keep your own copy of 1.73, which Elektron no longer offers ([Which OS](/sidecar-expander/getting-started/patch-and-flash/#which-os-174-or-173)).
- **The sample browser can lag** while you scroll a large folder with the Sidecar connected. Report the folder size and whether the sequencer was running.
- The slot menu can hold the screen for up to 2 seconds while the Sidecar answers.

### Stock Rytm behaviour

- After an OS upgrade the Rytm can hang on **"Success! Rebooting"**. Power cycle it: the update is complete.

### Raspberry Pi 4B and Pi 5

- **Uploading plugins or a rescan while playing can still cause short dropouts.** The scan of `/Plugins` still runs on the control core. Do it while the sequencer is stopped.
- **The Rytm does not connect after many replugs** (the log says `Cannot set device address`): restart the Pi. A fix is planned. (0.6.0 fixes a Pi that restarted after many disconnects: see [The Rytm keeps disconnecting](#the-rytm-keeps-disconnecting).)

- Wi-Fi is off in the SD card package (see the install page to turn it on); Ethernet has no DHCP client (fixed 169.254.61.60, or `ip=`).
- The web page needs a [paired browser](/sidecar-expander/using/web-ui/#pairing-a-browser) since 0.3.0. The connection is plain HTTP: use a direct cable or a network you trust.
- **Pi 5: USB audio and MIDI to the computer are in testing** (new in 0.4.0, on by default). The USB-C port is also the Pi 5's power input and a computer or hub port gives it only about 1.5 A: use a USB-C power and data splitter or a header-pin supply ([USB audio and MIDI](/sidecar-expander/using/usb-audio-midi/#powering-a-pi-5-with-a-computer-attached)). If the computer does not see Sidecar | Expander, or the audio clicks, please report it. `gadget=0` turns it off.
- **Pi 5: use the official 27 W supply, plugged in directly.** From a hub's port the Pi 5 ran in reduced-power mode, and Wi-Fi and the web page became slow (pages of 5 s, "503 busy"). The Sidecar warns: in the log, on the web page's Power tile and in red on the display (`POWER TOO WEAK: use 27 W adapter`). On a Pi 4 it names the Pi 4's own supply (`POWER TOO WEAK: use 15 W supply`).
- **Pi 5 HDMI picture is slightly soft:** the Pi 5's firmware always sends 1920x1080 and the 800x480 UI is scaled to it. Only `hdmi_force_hotplug=1` under `[pi5]` matters; the other `[pi5]` display lines do nothing on the Pi 5 and are harmless.
- **Pi 5 DSI display:** in testing (built, not yet run on hardware). With no DSI panel answering, the Sidecar uses HDMI.
- **Pi 5 updates:** by copying the new release over the card only (no network update on the Pi 5 yet). A Pi 5 that shows its boot diagnostics screen needs a bootloader update (Raspberry Pi Imager, "Misc utility images", "Bootloader").
- **One card for both boards** is in testing on the Pi 4B and the Pi 5 (the Pi 4 reads exactly the 0.1.0 settings; the Pi 5 build is tested on hardware).
- The Pi 3 and Pi 400 are untested.

### Remote pages

- A remote page catches only the keys and knobs it uses; PLAY, STOP and RECORD always reach the Rytm. The status pages catch every knob. With a Sidecar firmware older than the key masks, every key except PLAY, STOP and RECORD goes to the Sidecar.

### Still in testing

Results from testers are welcome:
- a cold power cycle of the Pi straight into the engine, with no computer attached;
- the Pi's sample pool and presets by ear, CRUSH and RINGMOD, slot fingerprints in a project shared with another Sidecar.

## Reporting

Use the **Tester report** form under [Issues](https://github.com/trigcondition/sidecar-expander/issues/new/choose). It asks for the Rytm firmware (0.3.1, 0.3.0, or `rui1027d` / `sfx1021`), the Sidecar build (from `BUILD-INFO`), what you did and what happened. What helps most:

- **The steps:** what you pressed, in order, and what you expected. Whether it happens again.
- **`/status`:** open `http://sidecar.local/status` and save the page right after the problem (no pairing needed). It has the counters (underruns, temperature, the storage, the recorder).
- **The log:** `http://sidecar.local/log`, also open without pairing. It holds about the last 25 seconds: save it soon after the problem.
- **After a crash or a dropped Rytm link:** the black box from the card ([above](#the-black-box)).
- **After a restart by itself:** `/.rytm/prevboot.txt` from the card ([above](#after-an-unexpected-restart)).
- **If the Rytm's screen froze:** the Rytm firmware reports where its screen got stuck (from 0.6.0 with the place and who called it). The Sidecar's log then has a line with `FREEZE PROBE`: save the log at once, and the black box. Leave the Rytm on until you have them. If the Rytm's MIDI OUT socket was in use (OUTPUT TO with MIDI, CLOCK SEND and TRANSPORT SEND on), see [the MIDI OUT fault](/sidecar-expander/release-notes/#the-midi-out-fault-and-its-fix); on a version before 0.6.0, OUTPUT TO on USB avoids it if you do not use MIDI OUT.
