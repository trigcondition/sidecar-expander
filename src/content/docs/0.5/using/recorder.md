---
slug: 0.5/using/recorder
title: The recorder
description: "Multitrack recording of the Rytm's tracks, the Sidecar's voices and effects to the SD card or a USB drive: the sources (with PRE / POST and stereo voice files in 0.3), take names with the date, the speed warning, the web page, the REC page on the Rytm and on the touchscreen, playback."
sidebar:
  order: 5
editUrl: false
---

<span class="sc-ok">hardware</span>: a 5-minute take of 13 sources with no dropped audio.

The Pi records the Rytm's Overbridge channels, its own voices and the effect returns to its SD card, **one WAV file per source, all sample-aligned**.

## Sources

| Sources | |
|---|---|
| `00_MASTER` | the Rytm's main mix, stereo |
| `01_MAIN_L`, `02_MAIN_R` | the same as two mono files |
| `03_BD` .. `10_CY-CB` | the Rytm's 8 voice outputs |
| `11_IN_L`, `12_IN_R` | the Rytm's audio inputs, or `11_FX_L`, `12_FX_R` while the IN L/R source is the Rytm's FX return (below) |
| `13_VOICE1` .. `20_VOICE8` | the Sidecar's voices as rendered: mono, or stereo for a voice on PRE / POST (0.3) |
| `21_FX1`, `22_FX2` | each send effect's own return, stereo |
| `23_PRE`, `24_POST` (0.3) | the voices routed PRE and POST, as the Sidecar sends them to the Rytm's main mix, stereo |

With the [OUT route](/sidecar-expander/0.5/using/stereo-out/), a voice on PRE or POST when a take starts records its own `VOICEn` file in stereo, L and R as rendered, and two more sources hold the PRE and POST pairs. The route is read when the take is armed or started; a route change during a take does not change its files. <span class="sc-test">in testing</span> (Mac)

## Recording from the web page

Open `sidecar.local`, tab **Record**.

1. Tick the sources (groups, Select all / None).
2. Choose **manual** or **armed**. Armed starts a take when the Rytm's sequencer starts (MIDI PLAY) and stops on STOP, then arms again. The Rytm must send its transport over USB (MIDI CONFIG, TRANSPORT SEND).
3. Press **Record** (or **Arm**). If the selection may be too much for the drive, the page warns first ([below](#the-speed-warning)). The page shows the elapsed time, a peak meter per source, free space and the time left, the drive's speed and a red warning if blocks were dropped.
4. **Stop**. The takes are listed below with their date, each file downloadable, with a play button per channel. Click the **Name** or **Date** header to sort (newest first by date); the Files tab's lists sort the same way.

**Record to** picks the drive: the SD card, or a USB drive ([below](#recording-to-a-usb-drive)). The **Take name** field starts as the project's name; change it to name the take yourself.

:::tip[Open the web page once]
The Pi has no clock of its own. The web page sets the Pi's clock and time zone from your computer or phone whenever it opens, so open `sidecar.local` once after each power-up, before the first take. Until then takes are numbered instead of dated (`<project>_take-001`).
:::

## The REC page on the Rytm

<span class="sc-ok">hardware</span>. **UP + T7** opens it (with a touchscreen connected, the touchscreen's REC page opens instead), or REC in the SIDECAR MENU (UP + YES, then YES). **YES** records and stops; encoder **A** arms (right) or disarms (left). The page shows the take's time in large digits, its name, the card's free space and the hours left, and the meters with the recorded channels marked.

- **Channels** (<span class="sc-test">in testing</span>): the trig keys choose what the next take records: T1..T8 the tracks, T9 MAIN, T10 / T11 the inputs (or FX L / R with the FX return). Their lights show it: blue recorded, orange not. Not while a take records.
- **Playback:** **B** turned picks a channel, **B** pushed plays and stops it, **C** picks the take, **D** sets the level (below).

![The REC page, armed: the take's time, TAKE-0008, 23 GB free, the meters, PLAY: REC](../../../../assets/rytm/remote-rec.png)
![The REC page playing: TAKE-0007, BD 2/3, the progress track, B STOP, D LEV 103, 1:30](../../../../assets/rytm/remote-play.png)

<small>Screenshots: the emulator with the 0.2 host code (mock values).</small>

## The REC page on the touchscreen

<span class="sc-test">in testing</span> (Pi, 0.3.0). **UP + T7** on the Rytm, the REC key in the navigation column, or a tap on the home page's REC status.

- **The transport row:** REC / STOP, ARM / DISARM, the take's time in segment digits with the take's name, 48 kHz and the bit depth, the number of files, the card's free space and the time it holds at this selection, and **TAKES**.
- **The channels**, in three columns: RYTM STEMS (BD .. CY/CB), SIDECAR VOICES (each named for its tracks, in the Rytm's track order, so a voice sits beside its track's stem) and MIX + RETURNS (MASTER, MAIN L / R, IN L / R or FX L / R, FX 1 / FX 2, then ALL / NONE). Each row has a meter (stereo sources: L over R) and a clip lamp. Tap a channel to record it or not, while idle.
- While recording the title bar turns to the alert look; armed, the REC key shows a ring.

![The touchscreen's REC page (OLED), idle: TAKE_004, 48K 24-BIT, 8 FILES, 12 GB FREE, 2H33M LEFT; RYTM STEMS, SIDECAR VOICES, MIX + RETURNS with their meters](../../../../assets/touch/oled-rec-idle.png)

**TAKES** lists the newest 64 takes, newest first, with DEL (after a confirmation). **Drag** the list up and down to scroll; the header says which takes show. Before REC or ARM, the page warns if the selection may be too much for the drive; you can go ahead anyway.

- **Tap a take's row** to play it into the Rytm's MAIN: its MASTER mix if the take has one, else its first file. Tap again to pause, once more to go on; tap another take to switch to it from its start.
- **STOP** goes back to the start.
- The playing row shows a play triangle, `elapsed / length` and a progress bar.
- Playback continues when you leave the page and shows again when you come back. It ends at the take's end, when a recording starts or arms, and when its take is deleted.

![REC (OLED), TAKES: TAKE_002 playing at 21:00 / 1:02:05 with its progress bar, DEL per take](../../../../assets/touch/oled-rec-playing.png)
![REC (SIDECAR theme), recording: the timer, the stems, the voices and the returns](../../../../assets/touch/sidecar-rec-recording.png)

<small>Screenshots: rendered off-device by the Sidecar's own UI code, with made-up data.</small>

## Playback

<span class="sc-ok">hardware</span> (Pi). One take plays into the Rytm's MAIN, on top of everything else: from the Rytm's REC page (one channel), the touchscreen's TAKES (the take's mix), or the web page's Record tab (a play button per channel, and Stop). A take that starts recording stops playback; playback never runs while a take records.

Known: picking another take with C on the Rytm's page while one plays can glitch once.

## Files and limits

- **Files:** `/Recordings/<take>/<NN>_<SOURCE>.wav`, 48 kHz, 24-bit (or 16-bit), mono or stereo. Every file of a take starts on the same frame and has the same length.
- **Take names:** `<project>_<YYYY-MM-DD_HHMM>`, for example `live-set_2026-10-28_2130`. The project part is the Rytm project's name in lowercase, every run of other characters turned into `-`, at most 24 characters (`sidecar` when there is no project). A second take in the same minute gets `_2`, `_3`. Takes from before keep their names. With no clock yet (the web page not opened since power-up) the name is `<project>_take-001`, `-002` and so on.
- **Power loss:** one file is synced every 2 seconds, in turn (so each file every 2 s times the number of files). After a power cut the next boot repairs the headers, and the take opens up to its last sync.
- **Limits:** a take stops before any file reaches 4 GB (FAT32): about 4 hours for a stereo 24-bit file. A full card stops the take and closes the files.
- **Card speed:** all 23 sources of 0.2 at 24-bit need about 3.6 MB/s; stereo voice files and PRE / POST add to it (all channels of 0.3: about 4.2 MB/s). Use a fast card; the page shows whether it keeps up.
- **A big buffer.** The recorder keeps a much larger buffer in memory than 0.2.0 (on a Pi 4: 256 MB, about 55 seconds of all channels at 24-bit, against 9.5 seconds), so a slow moment of the card does not drop audio. `recbuf=MB` in `cmdline.txt` sets it; `recbuf=0` turns recording off.
- **Space reserved up front.** When a take starts, each file gets a contiguous area on the drive (up to 64 MB a file, at most half the free space over all files). Writing into reserved space is faster and steadier with 25 files open; when the take stops, each file is cut to its real length. If the drive cannot reserve, the take records as before.
- **Latency:** the round trip to the Rytm (about 6 ms) is not compensated between the Rytm's channels and the Sidecar's voices.
- The display shows the recording in its title bar and on HOME.

## The speed warning

<span class="sc-test">in testing</span> Before a take, the web page and the touchscreen compare what the selected channels need (MB/s) with the **write speed** of the chosen drive. When they need more than about 70 % of it, **Record** (or **ARM**) asks first. You can go ahead anyway.

- The speed comes from the [storage bench](/sidecar-expander/0.5/using/storage/#measuring-a-drive-storbench) when you have run it for that drive. Until then the page assumes 4 MB/s for the SD card, 6 MB/s for a USB drive and 50 MB/s for an NVMe SSD.
- A full set of channels to a slow card is the case that drops audio. The take's drops are counted on the Status tab; they should stay at 0 or very near it. Pick fewer channels, a faster card, or a USB drive.
- The REC page on the Rytm has no warning yet.

## Recording to a USB drive

<span class="sc-test">in testing</span> On the web page, **Record to** picks **USB** (or USB2, USB3, NVME on the Pi 5) instead of the SD card. The take goes to `/Recordings/<take>/` on that drive and shows in the lists as `USB:<take>`.

1. Format the drive **FAT32 with the MBR scheme** and plug it into a blue USB 3 port ([Storage](/sidecar-expander/0.5/using/storage/#formatting-a-usb-drive)).
2. Measure it once: `stor=bench:USB` ([Storage](/sidecar-expander/0.5/using/storage/#measuring-a-drive-storbench)), so the warning knows its speed.
3. Choose **Record to: USB** and record. The choice cannot be changed while a take is armed or recording.

A drive that is not mounted is refused when you start or arm: the take never falls back to the SD card by itself. After a power cut or an unplug during a take, the take is repaired the next time the drive is mounted.

## The FX return on IN L/R

<span class="sc-ok">hardware</span> (2026-10-18: echoes seen on SCOPE's FX source). The Rytm can put its own delay + reverb return on the Overbridge IN L/R instead of its audio inputs: **Sound** tab, **IN L/R source: FX return**. The recorder then names those files `11_FX_L` / `12_FX_R`, and the SCOPE page calls the source FX. **Never send these two channels back into the Rytm through the computer's audio** (a loop on your mixer): the effect would feed itself. The page warns while the switch is on.

## Sampling

To record straight into the project's sample pool instead (a source, bars, slices, the auto-sampler), see [Sampler and auto-sampler](/sidecar-expander/0.5/using/sampling/).
