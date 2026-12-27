---
title: Roadmap
description: What is planned after 0.6.0 and what each release brought. No dates.
tableOfContents: true
---

This roadmap has no dates on purpose. Items move up when they are ready and tested on real hardware, and the order within a group can change with tester feedback. For what works today, see [What works now](/sidecar-expander/introduction/what-works-now/).

:::tip[Follow the work as it happens]
The [Sidecar roadmap board](https://github.com/users/trigcondition/projects/1) on GitHub shows what is planned, in progress and in testing right now. Comment or 👍 on an item to tell us what matters to you.
:::

## After 0.6.0

Planned, in no fixed order.

### The Pi takes over more from the Rytm

- **Sample offload:** the Pi plays the Rytm's samples, so heavy sample projects lean on the Pi. FX OFFLOAD came first (0.6.0).
- **Sidecar parameters that look like stock dials** on the Rytm's pages, including p-locked values.

### Sounds and machines

- **STRETCHED:** a time-stretch sample player in sync with the tempo, with warp markers (found automatically, or read from an Ableton analysis file next to the sample), transpose, freeze and a tape-style RATE knob for tape stops.
- **Digital filter, amp, drive and sends for samples the Sidecar plays in stereo,** set from the Rytm's own FLTR and AMP pages: a clean digital version first, analog character later.
- **The looper:** a master looper for the transition trick, redesigned so it always plays back at the right level. It is built, and switched off until then.
- **A wavefolder effect** (send, insert or master).
- **An envelope follower** as a modulation source.
- **LFOs on the Rytm's own sound parameters.**
- **A new Monomachine-inspired user machine** (being evaluated).
- **Any user machine or user effect in any kit:** pick from all the machines and effects on the card per sound, like plugins in a DAW, instead of five machine slots and four effect slots for the whole project. A kit change loads nothing, so it never drops out.

### Sequencer and performance

- **Poly and sequencer tracks up to 16 bars** (8 today).
- **GEN:** one menu that generates and transforms a pattern (FILL and SEED together), with fast pattern edits.
- **CTRL ALL:** edit one parameter on all tracks at once.
- **Pattern mutes:** mute states saved per pattern, with a switch between global and pattern mutes.

### Mixing and routing

- **The analog voices through the Sidecar's inserts, EQ and ducking.**
- **Individual outs:** melodic tracks to the Rytm's 8 jacks, and a stereo pair on JACK L+R.
- **A MIX page:** track levels and DEL / REV send faders.
- **A visual 3-band EQ** with a live spectrum.

### Screens and pages

- **A tuner view** on the touchscreen (the spectrum came with 0.6.0).
- **A common look for all the pages the Sidecar draws on the Rytm's screen.**
- **Send FX BASE and WIDTH drawn like the stock filter graphic.**

### Connections and tools

- **USB audio interfaces as extra inputs:** plug a class-compliant USB audio interface into the Sidecar and play its inputs through LIVE IN tracks on the Rytm. First interface: the Zoom L-12 (14 inputs).
- **A USB MIDI hub:** a routing matrix, per-device maps and filters, clock distribution.
- **Two boxes on one Pi.**
- **A sample store on an NVMe SSD** (Pi 5).
- **The RytmHerd project manager** inside the web page.

### Other boxes (research)

- **The next Elektron boxes:** Digitakt mk1, Digitone, Digitakt II, Digitone II, Octatrack.
- **More for the Analog Four MKII:** sample machines, the looper, scenes, sequencer locks, and the A4 and the Rytm on one Sidecar at once.

## Released: 0.6.2
([Release notes](/sidecar-expander/release-notes/#sidecar-062)) A small Pi-only fix release; the Rytm firmware stays 0.6.0:

- **A safer web page:** with the pairing switched off, other websites can no longer send commands to the Sidecar.
- **JUNO tracks** keep the knobs you saved with the kit.
- **Fixes** for step repeats, settings made right after the start, locks on a held trig and updates that cannot finish at once.

## Released: 0.6.1
([Release notes](/sidecar-expander/release-notes/#sidecar-061)) A small Pi-only fix release; the Rytm firmware stays 0.6.0:

- **MIDI keyboards** play and record on every poly track ([Record a keyboard on a poly track](/sidecar-expander/using/usb-audio-midi/#record-a-keyboard-on-a-poly-track)).
- **Safer saving:** a power cut during a save or an interrupted import no longer costs files.
- **Fixes** for OSC and for PERF locks on the send effects.

## Released: 0.6.0
([Release notes](/sidecar-expander/release-notes/#sidecar-060)) A leaner Rytm, with the Rytm firmware 0.6.0 (OS 1.74 only):

- **[FX OFFLOAD](/sidecar-expander/using/fx-offload/):** the Pi plays the Rytm's delay and reverb. On by default for new projects, with a one-time question on the Rytm, an **OFFLOAD tab** and an FX badge on the touchscreen, and more headroom for the effects return.
- **LFO 2:** a second Rytm LFO per track on the LFO key ([The LFO key's pages](/sidecar-expander/using/lfo/#the-lfo-keys-pages)); it runs with FX OFFLOAD.
- **The Sidecar's LFOs on their own track:** they take the track's own targets by default, LINK gives them all, and there is a FADE knob ([Own track and LINK](/sidecar-expander/using/lfo/#own-track-and-link-060)).
- **A lighter Rytm firmware** and a **load meter** on the web page ([Rytm load](/sidecar-expander/using/web-ui/#rytm-load)).
- **SEND FX 1 and 2 lock on their own,** and scene locks and PERF work on them and on most SEND FX knobs ([Locks on the SEND FX values](/sidecar-expander/using/rytm-side/#locks-on-the-send-fx-values)).
- **Paired tracks** (RS/CP, MT/HT, CH/OH, CY/CB): every hit uses the sends and pan of the track that played it ([Paired tracks](/sidecar-expander/using/fx-offload/#paired-tracks)).
- **BANK menu copy, paste and clear** of other patterns take the poly tracks along ([BANK menu edits](/sidecar-expander/using/sequencer/#bank-menu-copy-paste-and-clear-another-pattern)).
- **[OSC out for visuals](/sidecar-expander/using/osc-out/):** trigs, transport, pattern, scenes, mutes and levels over the network, for visuals and lights.
- **A spectrum view** on the touchscreen ([The spectrum](/sidecar-expander/using/touchscreen/#the-spectrum-voice--scope--view)), two fingers on the XY page, slower knobs, and the Rytm's pattern in the bottom bar.
- **The web page names the tracks** in the Rytm's track order.
- **Loading samples while you play** no longer makes every voice drop out.
- **Your settings stay in their project:** edits while a project loads are refused, and SAVE AS, a first save and a rename take everything along.
- **Fixes:** the Rytm's MIDI OUT code on OS 1.74 ([the fault and its fix](/sidecar-expander/release-notes/#the-midi-out-fault-and-its-fix)), a Pi that restarted after many Rytm USB disconnects, a 4 GB Pi 5 that restarted, PLAITS WAVETABLE going silent on high notes, the SEQ page closing at the start of a pattern, and page lights that stayed lit after a poly track.

## Released: 0.5.3
([Release notes](/sidecar-expander/release-notes/#sidecar-053)) A fixes release, with the Rytm firmware 0.5.3 (OS 1.74 only):

- **Heavy projects lag less** (the Rytm side).
- **A quiet Rytm until a Sidecar says hello**, and a Pi that asks for the hello again when the link comes up.
- **Project switches** without the long keep / trash question over a stale name; **send FX kept** after a Pi-only reboot; **PRE send FX in phase** with the Rytm (this changes their sound).

## Released: 0.5.2
([Release notes](/sidecar-expander/release-notes/#sidecar-052)) With the Rytm firmware 0.5.2 (OS 1.74 only):

- **MORPH:** scenes A and B and the fader between them, scene edit on the Rytm's own pages (PAGE + T15 / T16, the knob press removes a lock), on the Rytm and the touchscreen ([MORPH](/sidecar-expander/using/morph/)). The QUICK PERF knob, the XY pad, an LFO and a MIDI controller can move the fader.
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

## Released: 0.4.3
A fix release for the Pi; the Rytm keeps the Rytm firmware 0.4.0 ([Release notes](/sidecar-expander/release-notes/#sidecar-043)): the **CHRO pads play from the first hit** on a selected poly track.

## Released: 0.4.2
- **[Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) on the Pi 5** too, with the same USB-C mode switch as the Pi 4 ([Release notes](/sidecar-expander/release-notes/#sidecar-042)). A Pi 5 on a computer or hub port gets about 1.5 A: a USB-C power and data splitter is recommended.

## Released: 0.4.1
A fix release for the Pi; the Rytm keeps the Rytm firmware 0.4.0 ([Release notes](/sidecar-expander/release-notes/#sidecar-041)):

- **[Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) on the Pi 4** (opt-in), from pull requests 19 and 20 by Iced-Cream, with the **USB-C mode switch** (CLASS COMPLIANT / OVERBRIDGE) on the web page, the Rytm and the touchscreen.
- **USB robustness:** a USB transaction error no longer stops the voices, the Rytm comes back after its cable is pulled, and the hub re-arm (pull request 15 by Iced-Cream).
- DSP SAMPLE no longer silent after a machine change, the web page's buttons in Chrome, the plugin list after long uptime, **MODEL E** in the user machines zip.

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

## Released: 0.3.2
**Device profiles are done:** the [guide for porters](https://github.com/trigcondition/sidecar-firmware/blob/v0.3.2/docs/device-profiles.md) and the [Digitakt](/sidecar-expander/developers/digitakt/) as the worked example.

A Pi-only release: super basic native support for Digitakt (experimental, emulator only) and a starting point for other devices, device profiles, the Touch Display 2 on the Pi 5, and a fix for the Pi 5 stopping at the first USB MIDI message to the Rytm ([Release notes](/sidecar-expander/release-notes/)).

## Released: 0.3.1
A fix release: no more dropouts when loading user machines, presets and multisamples, the black box, and send FX that follow a kit switch ([Release notes](/sidecar-expander/release-notes/)).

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

## Before 0.3.0
The early work, finished and confirmed on real hardware.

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
