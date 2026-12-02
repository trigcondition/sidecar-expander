---
title: Roadmap
description: What comes now, next and later. No dates.
tableOfContents: true
---

This roadmap has no dates on purpose. Items move up when they are ready and tested on real hardware, and the order within a group can change with tester feedback. For what works today, see [What works now](/sidecar-expander/introduction/what-works-now/).

:::tip[Follow the work as it happens]
The [Sidecar roadmap board](https://github.com/users/trigcondition/projects/1) on GitHub shows what is planned, in progress and in testing right now. Comment or 👍 on an item to tell us what matters to you.
:::

## Done

Finished and confirmed on real hardware.

- **Hardware confirmation of the current line:** stepped knobs, slot fingerprints, the slot menu fixes, CRUSH and RINGMOD, and the cold power cycle of the Pi.
- **Remote UI, first pages:** the SIDECAR status page and machine pages (PLAITS first) drawn on the Rytm's screen, with the encoders editing the voice.
- **Robustness when the Sidecar goes away:** the Rytm keeps running and nothing waits on a missing host.
- **Status pages SIDECAR + SYSTEM** (they catch every knob) and **key pass-through**: on a remote page PLAY / STOP / RECORD, the pads, mutes and FILL reach the Rytm.
- **Connect screen:** the Rytm shows CONNECTED, the voices and FX and the address when a Sidecar comes up.
- **SCOPE and meters:** the Rytm's input as a live waveform and twelve peak meters on its own screen.
- **REC page and playback:** record, arm and stop from the Rytm (Pi and Mini); play a take's channel back into the MAIN (Pi).
- **The Sidecar Mini recorder:** stereo on a stock Teensy with a fast card; stereo recording to the card on both Sidecars.
- **The SRC view** (`rui1027d`): the Sidecar's machine page on the Rytm's own SRC page.
- **Voice pages by track**, meters and SCOPE in track order, JUNO / FM presets on PAT.
- **HALO:** a lush plate reverb with FREEZE and SHIMMER on both Sidecars.
- **The FX return on IN L/R:** the Rytm's delay and reverb return recorded and scoped as its own channels.
- **Computer audio on the Sidecar Mini:** stereo USB audio to the computer.
- **Smaller NoisePlethora packages and slot reasons** (!ROOM, !CRSH, !TIME) on the Rytm.
- **The arpeggiator** (0.4.0): MODE, SPD, RNG, GATE and SWNG per sound on any Sidecar machine, heard on a real Rytm; arp locks per step ([Arpeggiator](/sidecar-expander/using/arpeggiator/)).
- **The MIDI machine** (0.4.0): a track's notes and locks out as MIDI to the Rytm's DIN, the computer or USB MIDI devices ([MIDI machine](/sidecar-expander/using/midi-machine/)). Built and run in the emulator; not yet tried with a device on the other end.

## Released: 0.3.0

The early-tester release, with many new base features ([What works now](/sidecar-expander/introduction/what-works-now/#new-in-030), [Release notes](/sidecar-expander/release-notes/)):

- **Poly tracks on every Sidecar machine:** the Sidecar's own sequencer on a Rytm track, per pattern, with chords, 8 pages, trig conditions, p-locks, NOTE EDIT, POLY CONFIG, seeded randomness and the sequencer's top 8 (direction, speed, scale and key, random notes, ratchets and arps, slides, the FX column).
- **Poly machines:** MULTISAMPLE, WAVETABLE and GRANULAR. **MD** built in, in DIGIDRUM's place.
- **Projects by the Rytm's slot** with a project trash; kits that follow SAVE and RELOAD; NO + KIT / PATTERN reload on the Sidecar pages.
- **Pools and the sample library, project bundles, storage** (USB drives, NVMe on the Pi 5), the **RAM store** (instant saves, safe in a power cut).
- **Insert FX, FX buses and the OUT route**; the sampler, the auto-sampler and the song recorder with UNDO REPLAY; the recorder with dated takes, a speed warning and recording to USB.
- **The touchscreen** in two themes and two sizes (optional), **UP as the Sidecar key**, the SIDECAR MENU, the KEYS page and the combo map.
- **The pairing code** for the web page, on by default; the crash note after an unexpected restart.
- **Install with elekloader** on OS 1.73.

## Released: 0.3.1

A fix release: no more dropouts when loading user machines, presets and multisamples, the black box, and send FX that follow a kit switch ([Release notes](/sidecar-expander/release-notes/)).

## Released: 0.3.2

**Device profiles are done:** the [guide for porters](https://github.com/trigcondition/sidecar-firmware/blob/v0.3.2/docs/device-profiles.md) and the [Digitakt](/sidecar-expander/developers/digitakt/) as the worked example.

A Pi-only release: super basic native support for Digitakt (experimental, emulator only) and a starting point for other devices, device profiles, the Touch Display 2 on the Pi 5, and a fix for the Pi 5 stopping at the first USB MIDI message to the Rytm ([Release notes](/sidecar-expander/release-notes/)).

## Released: 0.4.0

([Release notes](/sidecar-expander/release-notes/#sidecar-040))

- **[Master FX](/sidecar-expander/using/master-fx/):** a stereo chain after the Rytm's own effects, with a through mode for the Rytm's tracks and a limiter.
- **SAT**, a tape, console and soft saturator for any insert slot.
- **The MIDI machine:** a track's notes and locks out as MIDI, to the Rytm's DIN, the computer or USB MIDI devices ([MIDI machine](/sidecar-expander/using/midi-machine/)).
- **The arpeggiator** on any Sidecar machine and the MIDI machine, with **arp locks** per step ([Arpeggiator](/sidecar-expander/using/arpeggiator/)).
- **The USER SLOTS page** on the box's own screen, and **SOPHIE**, a new user machine.
- **Analog Four MKII support:** the Sidecar's machines through the A4's analog voices ([Analog Four MKII](/sidecar-expander/using/analog-four/); what may come next for it: [Analog Four roadmap](/sidecar-expander/using/analog-four-roadmap/)).
- **MD's own page** on the Rytm (ENGINE, TYPE and all 30 drum types), the **JUNO / 6-OP FM preset browser**, DSP SAMPLE's SMP on knob A as on the other sample machines, **PAD OCT** for the CHRO pads, Tonverk **.elmulti** instruments in MULTISAMPLE, samples loaded on first play, the **1280x720** layout for the Touch Display 2, idle sleep for a cooler Pi, and the **NEON pass**: the Pi's vector unit in the render loops, less CPU per voice.
- **Computer audio and MIDI over the Pi 5's USB-C** (in testing, on by default): [USB audio and MIDI](/sidecar-expander/using/usb-audio-midi/).
- Fixes from tester feedback: list knobs one entry a detent, a JUNO preset that sounds at once, the SRC page's view and a drawing race on the animated SRC pages, the NVMe probe opt-in, and a retry for a box that comes up at full speed.

## Released: 0.4.1

A fix release for the Pi; the Rytm keeps the Rytm firmware 0.4.0 ([Release notes](/sidecar-expander/release-notes/#sidecar-041)):

- **[Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) on the Pi 4** (opt-in), from pull requests 19 and 20 by Iced-Cream, with the **USB-C mode switch** (CLASS COMPLIANT / OVERBRIDGE) on the web page, the Rytm and the touchscreen.
- **USB robustness:** a USB transaction error no longer stops the voices, the Rytm comes back after its cable is pulled, and the hub re-arm (pull request 15 by Iced-Cream).
- DSP SAMPLE no longer silent after a machine change, the web page's buttons in Chrome, the plugin list after long uptime, **MODEL E** in the user machines zip.

## Released: 0.4.2

- **[Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) on the Pi 5** too, with the same USB-C mode switch as the Pi 4 ([Release notes](/sidecar-expander/release-notes/#sidecar-042)). A Pi 5 on a computer or hub port gets about 1.5 A: a USB-C power and data splitter is recommended.

## Released: 0.4.3

A fix release for the Pi; the Rytm keeps the Rytm firmware 0.4.0 ([Release notes](/sidecar-expander/release-notes/#sidecar-043)): the **CHRO pads play from the first hit** on a selected poly track.

## Released: 0.5.3

([Release notes](/sidecar-expander/release-notes/#sidecar-053)) A fixes release, with the Rytm firmware 0.5.3 (OS 1.74 only):

- **Heavy projects lag less** (the Rytm side).
- **A quiet Rytm until a Sidecar says hello**, and a Pi that asks for the hello again when the link comes up.
- **Project switches** without the long keep / trash question over a stale name; **send FX kept** after a Pi-only reboot; **PRE send FX in phase** with the Rytm (this changes their sound).

## Released: 0.5.2

([Release notes](/sidecar-expander/release-notes/#sidecar-052)) With the Rytm firmware 0.5.2 (OS 1.74 only):

- **MORPH:** scenes A and B and the fader between them, scene edit on the Rytm's own pages (PAGE + T15 / T16, the knob press removes a lock), on the Rytm, the touchscreen and the web page ([MORPH](/sidecar-expander/using/morph/)). The QUICK PERF knob, the XY pad, an LFO and a MIDI controller can move the fader.
- **Sidechain:** PUMP and DUCK on every insert chain ([Insert FX](/sidecar-expander/using/insert-fx/#sidechain-052)).
- **WAVETABLE v2:** a second table, nine warps, eight filter types, MAKE WT and table B's pool browser ([Poly machines](/sidecar-expander/using/poly-machines/#wavetable)).
- **The learn rows on the MIDI page:** LEARN FADER, LEARN SCENE A and LEARN SCENE B.
- **CHORD REC:** live recording is mono by default; a per-track setting records chords.

## Released: 0.5.1

([Release notes](/sidecar-expander/release-notes/#sidecar-051)) A Pi-only update; the Rytm stays on the Rytm firmware 0.5.0:

- **Themes and layouts:** the GRID theme, SIDECAR in GRID's layout language, the High blue, High green and Viper contrast options, sections with sub-page rows, and HOME as Overview and Perform ([The display](/sidecar-expander/using/display/#themes-and-looks)).
- **Touch controls:** bigger touch targets, and the VOICE, INSERT FX, MASTER FX and OUT knobs drag on the Pi's screen.
- **[The machine catalog](/sidecar-expander/using/machine-catalog/)** of community machines in the web page, and the BP303 bass machine.
- **Fix:** a USB-C cable pulled in the middle of traffic no longer halts the Pi.

## Released: 0.5.0

([Release notes](/sidecar-expander/release-notes/)) New machines, sample tools, effects and a new setup:

- **[SAMPLER](/sidecar-expander/using/machines/#sampler), [CHOP](/sidecar-expander/using/chop/) and [SAMPLE EDIT](/sidecar-expander/using/sample-edit/):** a Digitakt-style sample player, one sample cut into up to 64 slices, and an editor for the sample pool (crop, normalise, fades, reverse, undo). The sample browser previews and quick-loads ([Pools](/sidecar-expander/using/pools/)).
- **[FILL](/sidecar-expander/using/fill/):** p-lock a track's trigs with a run of values, in order or at random, saved with the pattern.
- **[User effects](/sidecar-expander/using/user-effects/):** four user send FX slots (UFX1..UFX4) per project with PHASER, BBD, NIMBUS and GALACTIC, send FX types on the buses and the master, and BASE and WIDTH on the send FX returns ([Send effects](/sidecar-expander/using/send-effects/)). [MIST](/sidecar-expander/using/mist/), a texture user machine.
- **[The Rytm's own parameters](/sidecar-expander/using/rytm-params/):** the XY pad, MIDI learn and poly-track p-locks move the Rytm's own sound parameters; the Sidecar has [two LFOs on each Rytm track](/sidecar-expander/using/lfo/), aiming at Sidecar targets (LFOs on the Rytm's own parameters come later).
- **Setup and updates:** a ready-made SD card image, the [Set up Sidecar](/sidecar-expander/getting-started/setup/) page, the card config editor, [updating from the web page](/sidecar-expander/using/web-ui/#updating-from-the-web-page-050), the new web page with a live WebSocket API, and the USB-C network on the Pi 5.
- **A new look and feel:** the SIDECAR theme on the touchscreen and the same look on the web page ([Touchscreen](/sidecar-expander/using/touchscreen/)), knobs that snap to their centre, bigger steps with FUNC, [MIDI settings](/sidecar-expander/using/midi-settings/) and the [Pi 5's fan](/sidecar-expander/using/pi5-fan/).
- **Fixes:** Sidecar voices no longer clip (about 9 dB lower, with a soft limit), and more ([Fixed in 0.5.0](/sidecar-expander/release-notes/)).

## Next

Not in 0.5.3, nothing here is a promise of a date:

- **The looper:** a master looper for the Octatrack-style transition trick, with live sampling. It was switched off for 0.5.2 and 0.5.3 and comes back redesigned in a later release.
- **Poly tracks up to 16 bars** (8 today).
- **Encoder sensitivity:** a share of a turn per value, and slower 0..127 knobs, as on the Rytm's own.
- **BASE and WIDTH drawn like the stock send FX's filter graphic** on the Rytm's screen.
- **Remove the old TRK shortcut code** from the Rytm firmware (optional; the Sidecar no longer uses it).

## Later: planned and being explored

Ideas and plans, not scheduled. "Being explored" means a design or a test exists, not that it will ship.

- **Sidecar send FX instead of the Rytm's own reverb and delay** (planned, as part of a later overhaul of the stock firmware to make headroom). A delay slot and a reverb slot, each with several types: lush new ones by default, and recreations of the stock delay and reverb for those who want the stock sound. Plus two general send slots that hold any effect, or a chain of effects if the Pi has the CPU for it. Open: the CPU budget on a Pi 4 and a Pi 5, how the Rytm's sends and FX track map to the slots, and how this sits with the user effects and the bus send FX.
- **LFOs on the Rytm's own parameters** (being worked on): the Sidecar's LFOs moving the Rytm's own sound parameters (RT1..RT12, RFX). Not in 0.5.0: the Rytm-side firmware is not optimised for it yet.
- **The reverse of the Rytm's own parameters** (planned): the Rytm's LFOs, scenes and PERF macros reaching the Sidecar's parameters.
- **Insert FX on the analog voices** (planned): the Rytm tracks' own audio through the Sidecar's inserts.
- **P-locks on send FX 1 and 2 separately** (being explored).
- **Song arrangement and a mix view** (being explored): arrange the song from patterns, a mix view that shows clashes, and an export of the stems as a ready project, in the web UI and a later desktop app.
- **Touch-editable dials on the remaining pages** (planned): VOICE, INSERT FX, MASTER FX and OUT drag since 0.5.1.
- **A friendlier AUTO-SAMPLER form** on the web page, with pickers for source, notes and layers (planned).
- **A graphic LFO page** on the Rytm's screen and the touchscreen (planned).
- **Convert a Rytm project that uses Rytm samples** into a Sidecar project that plays them on the SAMPLER (being explored).
- **A common look for the pages the Sidecar draws on the Rytm's screen** (designed): one set of page templates. Parts of it need a new Rytm firmware flash.
- **More user machines and effects** (being explored): a TB-303-style bass, a Virus-style synth that loads your own Virus presets (never Access's factory banks), the LXR-02 drum engine (its firmware is open source), and more of the open-source Mutable Instruments code: Elements, Rings as a machine, Clouds, Warps, Marbles and others, each with its licence checked first.
- **A tester page in the web UI** (planned): install beta builds over the air and build the Rytm firmware in the browser from your own stock OS.
- **Reclaim the Rytm's sample memory per project** (research): in a project that uses no Rytm samples, use that memory for data the Pi can rebuild.
- **PERF mode, like the Analog Four MKII's:** a mode for playing live. The DATA ENTRY knobs play the PERF macros, the pads pick scenes, FUNC + QPERF morphs between scenes and QPERF alone stays the QPERF macro. Trig keys 1 to 12 mute the twelve tracks and RTRG + a trig key solos one. Trig keys 13 to 16 are your own macros, toggle or momentary: hold one and turn the LEVEL/DATA knob to set its parameters.
- **Temp save:** FUNC + YES saves the active pattern and its kit, the Sidecar's tracks, steps and scenes with them; FUNC + NO brings both back, so you can try something and return to where you were.
- **FREEZE:** an analog track auto-sampled into a multisample poly track (2 round robins per note).
- **A channel strip for the Rytm's analog tracks:** a track's own audio through the Sidecar's EQ and inserts, back before or after the Rytm's compressor and distortion.
- **A track mixer on the Rytm (MIX):** a view of the MASTER page where the eight DATA ENTRY knobs set eight tracks' levels at once, laid out like a mixer: BD · SD · RS/CP · BT · LT · MT/HT · CH/OH · CY/CB, each strip with its level and a peak meter. Push a paired knob to switch between its two tracks (RS or CP, and so on). First the Rytm's own track level, so it works with or without the master FX and is saved with the kit; with the channel strips, a long push opens that track's strip (EQ, inserts, sends). Suggested by a tester.
- **LV2 plugins built from source:** open-source LV2 effects and instruments compiled into Sidecar packages, with a page generated from their controls.
- **Export to a USB stick** again, once the hang at its end is fixed.
- **A touchscreen keyboard** for names (takes, samples, folders, pools, Rytm names).
- **The pairing code, next steps:** a physical "allow pairing now" key, and a list of paired devices on the page.
- **Clean-ups after the 0.3.0 fixes:** no stalls while samples load into the pool, previewing a sample in the file browser (FUNC + PLAY) and a check that restarts the Sidecar's audio to the Rytm when it stays silent after a Pi restart.

Research alongside: **DSP coprocessors** (a Daisy Seed first) as extra plugin targets.

## After that

In order of value:

1. **Stereo and the OUT route, the next phases** (after the measurements on a real Rytm).
2. **A slice editor** and a SAMPLE page.
3. **The user-machine SDK** with declarative pages.
4. **Analog Four MKII and the Rytm at once** on one Sidecar (the A4 as a box of its own comes with 0.4.0): the A4's channels through the Sidecar's effects into the Rytm's analog compressor and distortion. Other Elektron boxes are not planned by us; [device profiles](https://github.com/trigcondition/sidecar-firmware/blob/v0.3.2/docs/device-profiles.md) are the starting point for a community port.

## Also now

Being finished and tested on hardware.

- **Wi-Fi settings** (Pi, in testing): scan, connect and save from the web page, with a 90 s fallback; first setup without a cable with `sidecar-wifi.txt` at the card root; next, from the display.
- **LFOs** (in testing): 8 per kit, with the DESIGN wave and the LFO page; in 0.3.0 also on the inserts and the OUT route.
- **Machine graphics and the sample waveform page** (in testing): the FM algorithm, the JUNO envelope, GRAIN's cloud, DSP SAMPLE's waveform with its markers.

## Designed

Designed, with parts built.

- **The machine catalogue.** Project bundles are in 0.3.0; next, a catalogue of machines and effects that finds what a shared project is missing.
- **The Sidecar Manager / remote UI M2.** A Rytm menu item that turns on what management needs (Wi-Fi, the web server, file access) and turns it off again for performing; richer remote pages for the send FX, user machines and the sample browser.
- **Borrow a voice for shared tracks.** The Rytm's paired tracks (RS/CP, MT/HT, CH/OH, CY/CB) share one analog voice and choke each other. A Sidecar voice could play one track of a pair, so both sound at once.
- **More send effects:** a Clouds-style granular texture (BBD is in 0.5.0, amp modelling with NAM captures is an insert).
- **Real Overbridge through the Sidecar (opt-in).** The Sidecar forwards the instrument's own Overbridge traffic to your computer and presents itself as the connected instrument, so the official Overbridge software works through it while the Sidecar keeps adding its voices and effects. Nothing is stored in the Sidecar: it mirrors the identity of whatever is plugged into its host port at runtime. Off by default, enabled in the settings behind a clear warning (unofficial; Overbridge updates may break it; firmware updates are blocked through it). The class-compliant multichannel mode stays the default.

## Later

Ideas we intend to build; not designed in detail yet.

- **Signal flow:** configure the order of the Rytm's effects and the Sidecar's (inserts on the Sidecar's voices and the OUT route are in 0.3.0).
- **Touch slicing** on the Pi's display: waveform, slice markers, auditioning, auto-slice, for the Sidecar's sample machines; a SAMPLE and AUTO page on the touchscreen.
- **A page designer** in the browser: lay out remote UI pages with widgets, bind parameters, preview at 128x64, export the page for a machine or plugin.
- **One-click bundles over SysEx:** fetch and restore the Rytm project itself as part of a bundle.
- **Remote pages in the browser:** the same pages the Rytm shows, on the web page.
- **Performance features:** more LFO targets, beat repeat variations, more polyphony, master effects.
- **A time-stretch machine with warp markers:** a sample that follows the tempo, with markers you place on the waveform to line its beats up with the grid.
- **More sampler tools:** resample in one click, sample chopping, larger sample banks.
