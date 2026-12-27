---
title: Install Sidecar (Pi 4B and Pi 5, one card)
description: One SD card for the Raspberry Pi 4B and the Raspberry Pi 5 - first boot, the display, and sidecar.local over Ethernet.
sidebar:
  order: 3
---

Sidecar, the full version on the Raspberry Pi, **works on the Pi 4B and the Pi 5** from the same SD card (the Pi 5's limits are [below](#raspberry-pi-5)). It runs **bare metal**: there is no Linux and no login. It boots straight into the engine from its SD card. It works together with the Rytm mods, so patch and flash those first ([Patch and flash the Rytm](/sidecar-expander/getting-started/patch-and-flash/)).

## You need

- A Raspberry Pi 5 (recommended, with its 27 W USB-C supply) or a Raspberry Pi 4 Model B (works, with its 5.1 V 3 A USB-C supply). Memory: 2 GB is the minimum, 4 GB or more is recommended; and a microSD card (its contents are replaced).
- A USB A-to-B cable to the Rytm.
- Optional: a touch display (800x480 HDMI with USB touch, a 7" DSI display, or in 0.3.0 1024x600; see [The display](/sidecar-expander/using/display/#which-displays-work)) and an Ethernet cable.
- **From 0.5.0 (the easy way):** from the Sidecar 0.6.0 release, the SD card image for your screen, `sidecar-0.6.0-sd-800x480.img.zip` or `sidecar-0.6.0-sd-1024x600.img.zip` (a card of 4 GB or more). Both are also in the one release zip `sidecar-0.6.0.zip`, which holds everything else too: the card files for copying by hand, the Rytm `.elemod` files (never a `.syx`) with the patcher link and a quick start.
- To copy the files by hand instead, from the [Sidecar 0.6.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.0): the starter zip `sidecar-0.6.0-starter.zip` (one card for the Pi 5 and the Pi 4B) and `SHA256SUMS`; the same card files are in the release zip `sidecar-0.6.0.zip` under "Card files"; optional: the user manual as a PDF, [`Sidecar-0.6.0-User-Manual.pdf`](https://github.com/trigcondition/sidecar-firmware/releases/download/v0.6.0/Sidecar-0.6.0-User-Manual.pdf). Sidecar 0.6.0 comes with the Rytm firmware 0.6.0 (OS 1.74 only; Pi 0.6.0 with Rytm 0.6.0 is the tested pair): it is on the [Rytm firmware 0.6.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.6.0) ([Patch and flash the Rytm](/sidecar-expander/getting-started/patch-and-flash/)).

| SD card image | For |
|---|---|
| `sidecar-0.6.0-sd-800x480.img.zip`: the **800x480** image | an 800x480 HDMI display (such as the 5" and 7" HDMI touch displays), a DSI display, or no display |
| `sidecar-0.6.0-sd-1024x600.img.zip`: the **1024x600** image | a 1024x600 HDMI display, such as the GeeekPi 7" (EP-0194) |

**Then update to 0.6.2.** Sidecar 0.6.2 is a small fix release without card images of its own: start the Sidecar from the 0.6.0 card, then load `sidecar-0.6.2.scu` in Settings > Update ([Upgrade an existing Sidecar](/sidecar-expander/getting-started/upgrading/#from-050-or-later-to-062-the-easy-way)).

Each image also has its own `.sha256`; `BUILD-INFO-pi.txt` (in the card files) names the commit, both kernels and each card's `config.txt`.

The two images differ only in the HDMI mode in `config.txt`. The Pi 5 scales the picture either way (below).

## Make the SD card

**Use one SD card for each Rytm.** The Sidecar cannot tell two Rytms apart yet ([why](/sidecar-expander/using/projects-bundles/#projects-belong-to-the-rytms-slot)).

**The easiest way (from Sidecar 0.5.0): write the SD card image with Raspberry Pi Imager.** The release has a ready card image for each screen size: `sidecar-0.6.0-sd-800x480.img.zip` (an 800x480 HDMI display, a DSI display or none) and `sidecar-0.6.0-sd-1024x600.img.zip` (a 1024x600 HDMI display). One image boots both the Pi 4B and the Pi 5. Both are also in the release zip `sidecar-0.6.0.zip`. Use a microSD card of 4 GB or more: its contents are replaced, and nothing has to be formatted first.

1. **Download** the image for your screen size from the release, and check it against its `.sha256`. Do not unzip it.
2. **Open [Raspberry Pi Imager](https://www.raspberrypi.com/software/).** Choose Device (a Raspberry Pi 4 or a Raspberry Pi 5: it does not matter, the image is the same), then Choose OS: scroll to the bottom, pick **Use custom** and select the downloaded `.img.zip` (Imager unpacks it itself). Then Choose Storage (your SD card) and press Next.
3. **When Imager asks about OS customisation, choose No.** Its Wi-Fi, user and SSH settings are for Raspberry Pi OS and do nothing on the Sidecar. Wi-Fi and the other settings go through the [card config editor](/sidecar-expander/getting-started/config-editor/), below.
4. **Write.** Wait for the write and for Imager's check of it, then eject the card. If you want to change the card's settings, do it now (the card config editor, below) before you start the Pi.
5. **Put the card in the Pi and switch it on.** On its first start the Sidecar stretches the card's one partition to the whole card. That takes a moment, once ([SD grow](/sidecar-expander/using/storage/#the-sd-card-image-grows-to-fill-the-card-050); `sdgrow=0` in `cmdline.txt` turns it off).

**balenaEtcher** works too: "Flash from file", pick the `.img.zip` as it is, select the card, Flash. The image holds the same files as the starter zip below.

**Or copy the files by hand** (any card size from 1 GB up). **Unzip the starter zip onto a FAT32 card.** The release's `sidecar-0.6.0-starter.zip` holds everything for one card: the 800x480 card set below, the web app (`/.rytm/www-next/`), the starter content, every user machine and user effect of the release in `/Plugins/`, and some free demo material (a MULTISAMPLE instrument, a capture for INSERT AMP, one-shots of the starter machines). Check it against `SHA256SUMS` and format the card (step 2 below), then copy **everything** in the zip to the card's top level, including the hidden folder `.rytm` (Mac Finder: Cmd+Shift+. shows it). `README-STARTER.txt` and `NOTICE-STARTER.txt` in the zip say what is where. A 1024x600 HDMI display: in `config.txt` change both `hdmi_cvt` lines to `hdmi_cvt=1024 600 60 6 0 0 0` and, under `[pi5]`, set `framebuffer_width=1024` and `framebuffer_height=600`, or use the 1024x600 card zip.

**Then adjust the card's settings, if you need to (the card config editor).** The [card config editor](/sidecar-expander/getting-started/config-editor/) on this site writes the card's `config.txt` and `cmdline.txt` (and a `sidecar-wifi.txt`) from a form: the board, the screen size and kind, the Ethernet address, the web page and its pairing code, Wi-Fi, and the other options of `cmdline.txt`. It runs in your browser and sends nothing. Open the written card on your computer (it shows as `SIDECAR`), and put the files it makes at the card's top level in place of the card's own. Do this after writing the image or copying the files, and before the first start. To keep what the card has, paste its current `config.txt` and `cmdline.txt` into the editor first: lines and options it does not manage are written back as they were. With nothing changed it gives the release card's files. The editor has no field for `sdgrow` (the image's grow on first boot): to turn it off, add ` sdgrow=0` to the one line of `cmdline.txt` by hand, or paste a `cmdline.txt` that has it.

The card zips alone, step by step:

1. Check the download: in the download folder, `shasum -a 256 -c SHA256SUMS --ignore-missing` must say `OK` for the zip (Windows: `certutil -hashfile <file> SHA256` and compare with `SHA256SUMS`).
2. Format the card as **FAT32** with one partition (MBR):
   - macOS: Disk Utility > Erase, Format "MS-DOS (FAT)", Scheme "Master Boot Record".
   - Windows: the SD Association's "SD Card Formatter", or `format X: /FS:FAT32` for cards of 32 GB or less.
   - Linux: `mkfs.vfat -F 32`.
   - Raspberry Pi Imager's "Erase" does it too.
3. Unzip the file and copy **the files themselves** (not the folder) to the card's top level.
4. **Check the card.** Open it on your computer. Without opening any folder you should see `config.txt`, `cmdline.txt`, `sdboot.img`, `start4.elf`, `kernel_2712.img` and the folders `overlays`, `firmware`, `JUNO` and `DX7`. If you see one folder named like `sidecar-pi-sd-…` instead, open it, move everything inside it to the card's top level and delete the empty folder. With the files in a folder the Pi does not find them and does not start: the Rytm still shows the Sidecar machines, but nothing plays.
5. Eject the card and put it in the Pi.

| File | What |
|---|---|
| `start4.elf`, `fixup4.dat`, `bcm2711-rpi-4-b.dtb` | the Raspberry Pi boot firmware (unmodified; see `LICENCE.broadcom` and `COPYING.linux`) |
| `armstub8-rpi4.bin` | the ARM boot stub (from Circle) |
| `kernel_2712.img`, `bcm2712-rpi-5-b.dtb`, `bcm2712d0-rpi-5-b.dtb`, `overlays/` | the Pi 5's engine and device trees (the Pi 5 keeps its boot firmware in its own memory) |
| `firmware/` | the Wi-Fi chip firmware for both boards (only used with Wi-Fi on; see `firmware/NOTICE`) |
| `config.txt` | boot settings: a `[pi4]` and a `[pi5]` section, the Pi 4's display, then the Sidecar boot block |
| `cmdline.txt` | Sidecar options, one line |
| `sdboot.img` | the small loader that checks and starts the engine |
| `engine.img` | the Sidecar engine |

## Connect and power on

```
 Analog Rytm MKII [USB-B] ---- USB A-to-B ----> [USB-A] Raspberry Pi 4B / 5 [USB-C] <---- power supply
                                                        [micro-HDMI 0] --> 800x480 display (optional)
                                                        [Ethernet] ------> computer (optional)
```

- Use a USB-A port for the Rytm, with no hub.
- On the Rytm: SETTINGS > SYSTEM > USB CONFIG set to the Overbridge mode. That is the only setting the Sidecar needs: the Rytm's MIDI port settings (USB MIDI in and out) do not have to be changed for the voices, send effects, user machines or remote pages (tested on hardware). **Playing notes from the pads (CHRO mode):** the track's sound needs **CHROMATIC** on **SYNTH** or **SYN+SMP** (FUNC + FLTR, the sound's settings). On OFF or SAMPLE the Rytm sends the Sidecar no pitch and every pad plays the same note. The setting belongs to the sound and stays when you change its machine. Poly tracks, and chords held on the pads (6-OP FM and the poly machines), also need **PAD DEST** on **INT+EXT** (SETTINGS > MIDI CONFIG > PORT CONFIG), with OUTPUT TO including USB: the Sidecar reads the pads' MIDI notes. Only STUTTER's tempo sync and the recorder's armed mode use the Rytm's clock and transport over USB (MIDI CONFIG: CLOCK SEND and TRANSPORT SEND).
- Connect the display before power-on: the screen is set up at boot.
- Power on. A boot screen with a progress bar appears within a second of the engine starting; the engine runs about 11 seconds after power-on.

## First boot over Ethernet: sidecar.local

The Pi serves a web page with the status, the live log and its controls.

1. Connect an Ethernet cable **directly** from the Pi to your computer.
2. Open <http://sidecar.local>.

How it finds each other:
- The Pi has a fixed **link-local address, 169.254.61.60**. A computer with no address set on that port gives itself a 169.254.x.y address after a few seconds (macOS and Windows do this by default), so the page works with no network settings at all.
- If your computer's port has a manual address, set it to 169.254.61.59, netmask 255.255.0.0. Or set `ip=` and `netmask=` in `cmdline.txt` to fit your network.
- There is no DHCP client on Ethernet, so a router network only works with a matching `ip=`.
- `sidecar.local` is answered by the Pi itself (mDNS). A second Sidecar on the same network becomes `sidecar-1.local`.
- The page needs a paired browser ([below](#pair-your-browser-first-time)). The connection is plain HTTP: use a direct cable or a network you trust.

### Pair your browser (first time)

Since 0.3.0 the page is locked with a pairing code. The first time, the page asks for it:

1. Find the 8-digit code. On the Rytm: a box in the middle of its screen when the Pi starts and when the Rytm connects (30 seconds), or any time in **SIDECAR MENU > WEB UI** (UP + YES, then YES on SIDECAR, then WEB UI), or on the SIDECAR page (**UP + T10**, the PAIR line). On a touchscreen: the STATUS page. The page's **Show it on the Rytm** button puts it back on the Rytm's screen.
2. Type it on the page, keep **remember this device** ticked, press **Pair**.

The browser stays paired after restarts. A new code is made at every start, but a paired browser does not need it again. Details: [Pairing a browser](/sidecar-expander/using/web-ui/#pairing-a-browser). For `sdboot.py` and scripts: [Pairing tools](/sidecar-expander/developers/building/#pairing-tools-with-the-sidecar).

Wi-Fi is off in the package; see [Wi-Fi (off by default)](#wi-fi-off-by-default) below and [Wi-Fi](/sidecar-expander/using/wifi/).

## Options (`cmdline.txt`)

One line of `name=value` options, separated by spaces. The release sets `sdport=0`, which turns off writing boot files over the network. Leave it in.

**Easier:** the [card config editor](/sidecar-expander/getting-started/config-editor/) writes `config.txt` and `cmdline.txt` for you: pick the Pi, the display, the network and the options, then copy or download the two files (and a `sidecar-wifi.txt` if you want Wi-Fi). It runs in your browser; nothing is sent or stored.

| Option | Default | |
|---|---|---|
| `out=tracks\|main` | tracks | voices on their tracks' channels (what the mods expect), or summed on MAIN (a stock Rytm) |
| `notes=on\|off` | off | the Rytm's MIDI notes trigger voices (not needed with the mods) |
| `display=0\|1` | 1 | the HDMI display and touch |
| `web=0\|1` | 1 | the web page at `http://sidecar.local` |
| `ip=`, `netmask=` | 169.254.61.60, 255.255.0.0 | the Pi's Ethernet address |
| `width=`, `height=` | the display's | Pi 4: the frame buffer size, for a display other than 800x480; Pi 5: the UI's size (800x480 by default, scaled) |
| `res=800x480\|1024x600\|auto` | auto | 0.3: the UI's layout size ([Screen sizes](/sidecar-expander/using/display/#screen-sizes)) |
| `uistyle=oled\|classic` | oled | 0.3: the touchscreen's theme, also for the boot screen |
| `dsi=0` | | draw on HDMI even with a DSI display connected |
| `dsi_rotate=90` | 270 | Pi 5, Touch Display 2: the other way up |
| `touchscreen=minx,maxx,miny,maxy` | | touch calibration, if the touch is off |
| `screensaver=MIN`, `brightness=PCT` | 60, 100 | override the display settings at boot |
| `sdgrow=0` | 1 | 0.5.0: turn off the first boot's grow of the SD card image to the whole card ([Storage](/sidecar-expander/using/storage/#the-sd-card-image-grows-to-fill-the-card-050)) |
| `recbuf=MB` | auto | the recorder's memory. Auto gives a Pi 4 256 MB (about 55 s of all channels) and a 1 GB board 64 MB; 0 turns recording off |
| `cpumhz=1500\|1200\|1000` | 1500 | the CPU clock in MHz (also the touchscreen's Settings > System > CPU clock, or `cpumhz=` on the console). Lower is cooler: [Keeping it cool](/sidecar-expander/using/troubleshooting/#keeping-it-cool) |
| `socmaxtemp=C` | 78 on new cards | the temperature in °C (40..78) above which the Pi slows itself down to 600 MHz; add it by hand to an older card |
| `nvme=0\|1` | 0 | 0.4: Pi 5: look for an NVMe SSD on the PCIe connector at boot ([Storage](/sidecar-expander/using/storage/#nvme-ssd-pi-5)). Before 0.4.0 the search was on by default |
| `paircode=` | (none: a new code at every start) | development cards only: `paircode=0` turns the [pairing code](/sidecar-expander/using/web-ui/#pairing-a-browser) off. Never on a card you share |

Example: `sdport=0 display=0` for a Pi without a display.

## The display

A display is **optional**. Without one the Sidecar works the same: its pages are drawn on the Rytm's own screen (UP + YES; hold UP for the map of every shortcut) and the web page at `sidecar.local` covers the setup. A touchscreen adds the piano roll, the scope and the status at a glance. For a Pi without a display you can set `display=0` (above).

`config.txt` sets HDMI to 800x480 at 60 Hz:

```
[pi4]
hdmi_force_hotplug=1
hdmi_group=2
hdmi_mode=87
hdmi_cvt=800 480 60 6 0 0 0
disable_overscan=1
```

For another display, change the `hdmi_cvt` line to its resolution and add `width=` and `height=` with the same values to `cmdline.txt`. For a 1024x600 display, use the 1024x600 card zip (or see [The display](/sidecar-expander/using/display/#screen-sizes) for the lines). Leave the block that starts `# sidecar sdboot begin` as it is: without it the Pi does not start the engine.

The Pi 5 has display lines of its own under `[pi5]`; only `hdmi_force_hotplug=1` matters there (see [Raspberry Pi 5](#raspberry-pi-5)). A DSI display needs no line on either board.

The [card config editor](/sidecar-expander/getting-started/config-editor/) writes these lines for each display, the rotation of a DSI display included.

## Starter content

The SD card package already holds the **starter content**: `/JUNO/Factory/` (the Juno-106's 128 factory patches) and `/DX7/` (three 32-voice DX7 banks), with `STARTER-CONTENT-README.txt` and its notice. It is also a zip of its own, `sidecar-content-0.6.0.zip`, on the [release page](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.0): extract it to the card's root (or upload the folders on `sidecar.local`, Files, Upload folder) if you set up the card before. It only adds files; your own files stay.

On the Rytm: the sample browser's SIDECAR folder → `JUNO/Factory` or `DX7` → **LOAD TO PROJ** adds a patch to the project's list, and the JUNO or 6-OP FM machine's **PAT** knob steps through it.

## Starter user machines

The release's `sidecar-pi-plugins-0.6.0.zip` holds the user machines as Pi packages, the same files for the Pi 4B and the Pi 5: the six starters `sc_acid.a64.rmp`, `sc_wavepad.a64.rmp`, `sc_metal.a64.rmp`, `sc_snare.a64.rmp`, `sc_pluck.a64.rmp`, `sc_grain.a64.rmp` (MIT) and, new in 0.3.0, `nusaw.a64.rmp`, `vox.a64.rmp`, `hush1.a64.rmp`, `raffo.a64.rmp` (NUSAW, VOX, HUSH1, RAFFO: MIT), new in 0.4.0, `sophie.a64.rmp` (SOPHIE: MIT) new in 0.4.1, `modele.a64.rmp` (MODEL E: GPL-2.0-or-later, with its `modele-LICENSE.txt`, `modele-NOTICE.txt` and complete source `modele-source.tar.gz` beside it) and, new in 0.5.0 (Plugin API 3, Sidecar 0.5.0 or later), `mist.a64.rmp` (MIST: MIT, with `mist-LICENSE.txt` and `mist-NOTICE.txt`) and the user effects `ufx_phaser.a64.rmp`, `ufx_bbd.a64.rmp`, `ufx_nimbus.a64.rmp` and `ufx_galactic.a64.rmp` (PHASER, BBD, NIMBUS, GALACTIC: MIT; GALACTIC is a port of Airwindows' Galactic) and, new in 0.5.1, `bp303.a64.rmp` (BP303: MIT, a 303-style bass line machine, a port of BLACKPYRAMIDS_303 and Open303, with its licence and notice). The starter zip and the SD card images already have them all in `/Plugins/`. MD is built in since 0.4.0, so its user machine (`mdk_md.a64.rmp`) is no longer in the zip; you can delete it from `/Plugins/`. Check them against the zip's `SHA256SUMS`; its `LICENSE.txt` has the licences. Upload them on `sidecar.local`, tab **User machines**, or copy them into `/Plugins/` on the card before you put it in the Pi.

## The remote UI

Use a Rytm build and a Sidecar build of the same line:

| Line | Rytm build | Sidecar build | Opens the Sidecar's pages |
|---|---|---|---|
| 0.6.2 release | the Rytm firmware 0.6.0 (0.6.2 is Pi only) | the 0.6.0 SD card image, then the 0.6.2 update file | **UP + YES** |
| 0.6.1 release | the Rytm firmware 0.6.0 (0.6.1 is Pi only) | the 0.6.0 SD card image, then the 0.6.1 update file | **UP + YES** |
| 0.6.0 release | the Rytm firmware 0.6.0, for OS 1.74 only ([Patch and flash](/sidecar-expander/getting-started/patch-and-flash/); the tested pair. The Pi 0.6.0 keeps working with older Rytm firmware, without FX OFFLOAD, LFO 2 and the load meter) | the 0.6.0 SD card image | **UP + YES** |
| 0.5.3 release | the Rytm firmware 0.5.3, for OS 1.74 only ([Patch and flash](/sidecar-expander/getting-started/patch-and-flash/); the tested pair. The Pi 0.5.3 is built to keep working with the Rytm firmware 0.5.2, untested) | the 0.5.3 SD card image | **UP + YES** |
| 0.5.2 release | the Rytm firmware 0.5.2, for OS 1.74 only | the 0.5.2 SD card image | **UP + YES** |
| 0.5.1.2 and 0.5.1.1 releases | the Rytm firmware 0.5.1.1 (optional: the 0.5.0 firmware works too) | the 0.5.1.2 or 0.5.1.1 SD card image | **UP + YES** |
| 0.5.1 release | the Rytm firmware 0.5.0 (0.5.1 is Pi only) | the 0.5.1 SD card image | **UP + YES** |
| 0.5.0 release | the Rytm firmware 0.5.0, for OS 1.74 only ([Patch and flash](/sidecar-expander/getting-started/patch-and-flash/)) | the 0.5.0 SD card image | **UP + YES** |
| 0.4.4 release | the Rytm firmware 0.4.4, for OS 1.74 or 1.73 ([Patch and flash](/sidecar-expander/getting-started/patch-and-flash/)) | the 0.4.4 SD card | **UP + YES** |
| 0.4.0 to 0.4.3 | the Rytm firmware 0.4.0, for OS 1.74 or 1.73 | the 0.4.3 SD card (or 0.4.2, 0.4.1, 0.4.0); the 0.4.4 card works too, without the held step's values on the SRC view | **UP + YES** |

An older Sidecar build ignores the Rytm's newer requests (the combo map when UP is held, pages it does not have); update both together. Each package's `BUILD-INFO-pi.txt` names the kernel it carries. The Rytm firmware 0.4.4 (and 0.4.0) has a build for OS 1.74 and one for OS 1.73 ([Which OS](/sidecar-expander/getting-started/patch-and-flash/#which-os-174-or-173)).

A USB stick in a blue USB 3 port of the Pi 4 (any port on the Pi 5) is mounted for [project bundles](/sidecar-expander/using/projects-bundles/#usb-sticks); keep the Rytm on a black USB 2 port. On the Pi 5 an NVMe SSD on the PCIe connector is mounted too, with `nvme=1` in `cmdline.txt` ([Storage](/sidecar-expander/using/storage/)).

## Wi-Fi without a cable: sidecar-wifi.txt

<span class="sc-test">in testing</span> To set up Wi-Fi with no Ethernet cable and no web page, put a text file called `sidecar-wifi.txt` at the **root of the Pi's SD card** (the top folder, next to `Plugins`; it shows in the Mac Finder and Windows Explorer). Three lines are enough:

```
ssid=MyNetwork
psk=MyPassword
```

1. The Wi-Fi chip firmware must be on the card in `/firmware/` (it is in the package; see [below](#wi-fi-off-by-default)).
2. Save `sidecar-wifi.txt` at the card root, put the card in the Pi and power it on. The Pi reads the file at the **next boot**, before Wi-Fi starts.
3. The Pi joins the network (DHCP, `sidecar.local`). It stores only the **derived key**, never your password, in `/.rytm/wifi.txt`, and then **deletes `sidecar-wifi.txt`** from the card (if it cannot delete it, it overwrites the contents and renames it `sidecar-wifi.used`).
4. If the network does not come up within **90 seconds** (wrong password, not found, no address), the Pi falls back to its previous setting (Ethernet when Wi-Fi was off) and restarts, so a typo cannot lock you out.

Options (one per line): `band=2g`, `band=5g` or `band=any` (2.4 GHz is the default), and `open=1` for an open network without a password (leave `psk=` out). `password=` works as another name for `psk=`. Lines starting with `#` are comments; spaces around `=` and quotes around the values are fine. The password is 8 to 63 characters, or a 64-digit hex key; the network name is 1 to 32 characters.

If the file cannot be used, the Pi deletes it anyway and writes **`sidecar-wifi-error.txt`** at the card root with a short reason (for example "password must be 8-63 characters"); it never contains your network name or password. Fix the file and try again; a successful import removes the error file.

The alternative is the web page's **Wi-Fi settings** (Status tab, over Ethernet). **Never share the card, or a photo of it, while `sidecar-wifi.txt` is on it**: the password is in it in plain text until the next boot.

## Wi-Fi (off by default)

The SD card package has **Wi-Fi off**: it ships no Wi-Fi settings. The Wi-Fi chip firmware for both boards is on the card in `/firmware/`. Joining works on hardware; the **Wi-Fi settings** section on the web page's Status tab (scan, Connect and save, a 90 s fallback) is in testing. The network is either Ethernet or Wi-Fi, chosen at boot. To try it:

1. The Wi-Fi chip firmware is already in `/firmware/` on the card (`brcmfmac43455-sdio.*` for the Pi 4, `brcmfmac43455-sdio.raspberrypi,5-model-b.*` for the Pi 5: the same files from the Raspberry Pi firmware-nonfree repository under each board's names, with their licences). For a card made before, copy that folder from the package. Wi-Fi works on the Pi 5 too (tested: saved from the web page, connected).
2. Boot with Ethernet, open `sidecar.local` and, in the command line, enter `wifi=scan` to list the networks, then `wifi=join:<network>:<passphrase>`. The Pi stores a derived key in `/.rytm/wifi.txt`, never the passphrase itself, and never logs it. Reboot: the Pi joins with DHCP and stays `sidecar.local`.
3. `wifi=off` goes back to Ethernet at the next boot. To forget the network, delete `/.rytm/wifi.txt` from the card.

You can also write `/.rytm/wifi.txt` by hand:

```
on=1
country=GB
band=2g
ssid=YOUR-NETWORK
psk=YOUR-PASSPHRASE
```

`country=` is your two-letter country code; `band=` is `2g` (the default; 5 GHz DFS channels did not get an address in our test), `5g` or `any`. A file written by hand holds the passphrase in plain text, so prefer `wifi=join`. Never share a card, a log or a screenshot that contains this file. The web page has no password: on a shared network anyone can open it.

**First setup without a cable** (in testing): a `sidecar-wifi.txt` file at the card's root with `ssid=` and `psk=` lines is imported at boot (only the key is stored, the file is deleted; a problem goes to `sidecar-wifi-error.txt`). The Wi-Fi chip firmware in `/firmware/` is needed as above.

## Raspberry Pi 5

The same card boots a **Raspberry Pi 5** too: its `config.txt` has a section for each board, and each board only reads its own files. On the Pi 5 the voices, send effects, the Rytm over USB (replug included), the remote pages, `sidecar.local` over Ethernet and Wi-Fi work (<span class="sc-ok">hardware</span>, 2026-10-19); the user machines use the same `.a64.rmp` files as on the Pi 4. The shared card itself is <span class="sc-test">in testing</span> on both boards.

**Use 0.3.2 or later (0.4.4 now) on a Pi 5 with a Rytm.** On 0.3.0 and 0.3.1 the Pi 5 could stop at the first USB MIDI message to the Rytm ([Fixed in 0.3.2](/sidecar-expander/release-notes/#fixed-in-032)). On 2026-11-01 the 0.3.2 Pi 5 kernel ran with a real Rytm, 0 underruns.

| | Raspberry Pi 4B | Raspberry Pi 5 |
|---|---|---|
| Use | **with a computer**: also the Sidecar's USB-C audio and MIDI interface (<span class="sc-ok">hardware</span>) | **with a computer** too, from 0.4.0 (<span class="sc-test">in testing</span>): needs a USB-C power and data splitter or a header-pin supply |
| Supply | official 5.1 V 3 A USB-C | official **27 W** USB-C, plugged in **directly** |
| HDMI display | 800x480, sharp (<span class="sc-ok">hardware</span>) | the 800x480 UI scaled to 1920x1080: works, slightly soft (<span class="sc-ok">hardware</span>) |
| DSI display | the firmware's: expected, being confirmed | driven by the engine: <span class="sc-test">in testing</span> |
| Wi-Fi | <span class="sc-ok">hardware</span> | <span class="sc-ok">hardware</span> |
| Overbridge passthrough (USB-C mode OVERBRIDGE) | opt-in, new in 0.4.1 (<span class="sc-ok">hardware</span>): [Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) | opt-in, new in 0.4.2 (<span class="sc-ok">hardware</span>, on a powered hub port; a USB-C power and data splitter is recommended) |
| Updating | copy the new files over the old ones | the same; from 0.5.0 also [from the web page](/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) |

What is different on the Pi 5 for now:

- **USB audio and MIDI to the computer** (<span class="sc-test">in testing</span>, new in 0.4.0): on by default over the Pi 5's USB-C port, `gadget=0` turns it off. That port is also the Pi 5's power input, and a computer cannot power a Pi 5, so it needs a USB-C power and data splitter or a header-pin supply: [USB audio and MIDI](/sidecar-expander/using/usb-audio-midi/#powering-a-pi-5-with-a-computer-attached).
- **USB-C for data: power.** A Pi 5 whose USB-C goes to a computer or a hub port gets only about **1.5 A** from it. A powered hub port was enough in our Overbridge test (no under-voltage); a weak port gives under-voltage and resets. A USB-C power and data splitter with the 27 W supply gives full power and is recommended.
- **Overbridge passthrough** works on the Pi 5 from 0.4.2, as on the Pi 4 ([Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar)).
- **HDMI display** (<span class="sc-ok">hardware</span>): connect the display to **micro-HDMI 0** (next to the USB-C) before power-on. The Pi 5's firmware always sends 1920x1080; the Sidecar scales its UI to it, so the picture is slightly soft. The same holds for both card zips. Only `hdmi_force_hotplug=1` under `[pi5]` matters (it is on the card); the other `[pi5]` display lines are ignored by the Pi 5 and do no harm. `width=`/`height=` in `cmdline.txt` set the UI's size on the Pi 5 (`width=1920 height=1080`: unscaled, small).
- **Touch Display 2** (<span class="sc-ok">hardware</span>, the 7"): found by itself, rotated 270 by default (`dsi_rotate=90` for the other way up). From 0.4.0 the UI uses the panel's 1280x720 by default (<span class="sc-test">in testing</span>: not yet run on the panel); `res=1024x600` in `/.rytm/display.txt` gives the older 1024x600 UI, centred. 5" support is added, untested here. Touch after a warm restart may not come back on some setups: power cycle. With thanks to [bandersong](https://github.com/bandersong).
- **DSI display** (<span class="sc-test">in testing</span>): the official 7" display v1 or a compatible on CAM/DISP 0 or 1 is found by itself, no `config.txt` line; with no DSI panel answering, the Sidecar uses HDMI. Upside down: `dsi_rotate=180` in `cmdline.txt`; `dsi=0` keeps it on HDMI.
- **Power**: use the official **27 W** USB-C supply, plugged in directly. Fed from a hub's port the Pi 5 ran in reduced-power mode and the web page over Wi-Fi became slow (pages of 5 s, "503 busy"); on the adapter directly it was fast. With a 3 A supply the Pi 5 also limits its USB ports to 600 mA in total. The Sidecar warns about a weak supply: in the log, on the web page's **Power** tile, and in red on the display's bottom line. The warning names the board's official supply: on a Pi 4 "use the official 15 W (5.1 V 3 A) supply" (display `POWER TOO WEAK: use 15 W supply`), on a Pi 5 "use the 27 W (5 V 5 A) adapter directly" (`POWER TOO WEAK: use 27 W adapter`).
- **Updating**: copy the new release's files over the old ones (as on the Pi 4); [Upgrade an existing Sidecar](/sidecar-expander/getting-started/upgrading/). From 0.5.0 you can also update from the web page ([Updating from the web page](/sidecar-expander/using/web-ui/#updating-from-the-web-page-050)).
- If the Pi 5 shows its boot diagnostics screen instead of starting, update its bootloader with Raspberry Pi Imager ("Misc utility images", "Bootloader"), then try again.
- The serial console (for tester reports) is on the same pins as the Pi 4's (GPIO14/15, pins 8 and 10, 921600 baud).

## Updating and going back

- **Upgrading a running Sidecar:** [Upgrade an existing Sidecar](/sidecar-expander/getting-started/upgrading/) has the steps, also for the new web page.
- To update, copy the new release's files over the old ones on the card. Your samples, recordings, `/Plugins/` and `/.rytm/` stay. Each package's `BUILD-INFO-pi.txt` names the kernel it carries.
- **From 0.4.0, 0.4.1, 0.4.2 or 0.4.3 to 0.4.4:** copy the new card, and flash the Rytm firmware 0.4.4 for the held step's values on the SRC view and the CONNECTED screen at the Rytm's boot; a Rytm left on the Rytm firmware 0.4.0 works with the 0.4.4 card too ([Release notes](/sidecar-expander/release-notes/#sidecar-044)). To go back, flash the Rytm firmware 0.4.0 or the stock OS ([Patch and flash](/sidecar-expander/getting-started/patch-and-flash/#the-rytm-firmware-040-older)).
- **A card made from the SD card image** grows to the card's size on its first boot (0.5.0): see [Storage](/sidecar-expander/using/storage/#the-sd-card-image-grows-to-fill-the-card-050).
- To stop using Sidecar, reformat the card. Nothing on the Pi itself is changed.

## Check that it works

1. Power the Pi with the Rytm connected (with the patched OS).
2. On the Rytm, pick an EXT machine on a track and play it. Then set a SEND FX TYPE, such as CLOUDSEED, and send a track to it with AMPLITUDE 2.
3. The display, or `sidecar.local`, shows "Rytm connected" and the engine's status.

If something is off, see [Troubleshooting](/sidecar-expander/using/troubleshooting/), then open a tester report.
