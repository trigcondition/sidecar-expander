---
title: Voices and machines
description: "PLAITS, JUNO, 6-OP FM, DAISYSP, MD, DSP SAMPLE and GRAIN, knob by knob; in 0.3 the poly machines, the POOL lists, the OUT route and the insert FX on every voice."
sidebar:
  order: 3
---

The Sidecar renders up to **8 voices**, one per Rytm voice: all 12 tracks can choose a Sidecar machine, and like the Rytm's own pairs, RS/CP, MT/HT, CH/OH and CY/CB share one voice, so eight sound at once. A track on a Sidecar machine sends its trigs and knob values to the Sidecar, which plays the voice and returns it on the track's own channel, through the track's analog filter and amp.

**Levels (0.5.0).** Sidecar voices are about **9 dB quieter** than in 0.4.x, because they clipped at the Rytm's track ceiling. A soft limit now rounds off the loudest peaks at that ceiling instead of clipping them. Against the Rytm's own voices a Sidecar voice sits lower than before: set the balance with the track's level. A level of 0 is silent on DAISYSP, and the level and velocity of PLAITS change its volume.

Beside the machines on this page:

- three polyphonic machines, **MULTISAMPLE**, **WAVETABLE** and **GRANULAR**, and poly tracks on every machine: see [Poly machines](/sidecar-expander/using/poly-machines/) and [Poly mode](/sidecar-expander/using/sequencer/);
- **LIVE IN**, which plays the Rytm's AUDIO IN through a voice's insert FX and send FX: see [LIVE IN machine](/sidecar-expander/using/live-in/);
- two [insert FX](/sidecar-expander/using/insert-fx/) slots per voice, and the [OUT route](/sidecar-expander/using/stereo-out/): a voice on its track (TRK) or in stereo on the Rytm's main mix (PRE / POST);
- the project's [POOL lists](/sidecar-expander/using/pools/) as the source of samples, wavetables and instruments;
- **CHOP**, a machine that slices one sample into up to 64 slices and plays them from the trigs and pads: see [CHOP](/sidecar-expander/using/chop/);
- the [MIDI machine](/sidecar-expander/using/midi-machine/), which sends a track's notes as MIDI.

All knobs are 0..127 with the Rytm's fine resolution. List knobs (ENG, PAT, MOD) split their range into equal zones, one per item.

## PLAITS

The Mutable Instruments Plaits macro oscillator, curated to 17 models.

| Knob | |
|---|---|
| ENG | the model: VA VCF, PHASE DIST, WAVE TERRAIN, STRING MACH, CHIPTUNE, VA, WAVESHAPE, 2-OP FM, GRANULAR, HARMONIC, WAVETABLE, CHORDS, SPEECH, SWARM, PARTICLE, STRING, MODAL |
| HRM, TIM, MOR | Plaits' HARMONICS, TIMBRE and MORPH |
| DEC, LPG | the decay and colour of the low-pass gate, pinged by each trig |
| TUN | semitones from the centre (64) |
| LEV | output level |
| Page 2 | TMD MMD FM AUX / FIN VEL GLD VOL (as the Rytm shows them): timbre and morph modulation, frequency modulation, the aux output, fine tune, velocity, glide and volume |

The drum models are left out (MD plays drums), and the six-op FM models are their own machine (6-OP FM).

## JUNO

A Juno-106 style poly-synth voice, our own implementation following the open AMY model of the 106.

| Knob | |
|---|---|
| PAT | the patch: the 106's factory patches (A11..B88), or the project's JUNO list when it has one |
| CUT, RES, ENV | the patch's filter cutoff, resonance and envelope amount |
| ATK, DEC, REL | the envelope |
| LEN | the gate; 127 holds until the note-off or the next trig |

Choosing a patch writes its own slider values onto CUT..REL, so the knobs show the patch.

<span class="sc-test">in testing</span> From 0.6.2 the knobs you saved with the kit stay: a change of kit, pattern or project, a PAT lock or an LFO on PAT no longer puts the patch's values over them. Before, they could. The patch's knobs come only when you choose a patch.

**Presets (JUNO and 6-OP FM).** The release's **starter content** (`sidecar-content-<version>.zip`, already on the Pi's SD card package) puts the Juno-106's 128 factory patches in `/JUNO/Factory/` and three DX7 banks in `/DX7/` on the card, ready for LOAD TO PROJ. PAT steps through the project's list, up to 127 patches, and can be p-locked. Add patches with **LOAD TO PROJ** from the SIDECAR folder in the Rytm's sample browser (the `/JUNO` and `/DX7` folders of `.syx` files on the Sidecar's card), or with **Save current** on the web page's Presets tab (Pool & presets in 0.2.0). Without a project list, PAT shows the factory list (JUNO A11..B88, the FM ROM voices). The lists and the patch libraries live on the Sidecar's card. <span class="sc-ok">hardware</span> (PAT presets on the Pi)

**The preset browser (0.4.0).** PAT (knob A of the SRC page) on JUNO and 6-OP FM opens the same bank list as the pools: the rows are the project's list, YES takes a row, NO leaves, LEFT / RIGHT move eight rows. **FUNC + YES** on the list browses the card's presets, `/JUNO` and `/DX7`, from an index in RAM, with **FACTORY** and **ROM** as folders; YES on a preset adds it to the list's first empty row, and YES again takes it. The first add fills the list with the built-ins at their PAT numbers first, so a saved PAT keeps its preset. On JUNO every PAT is a factory patch, so an add asks `REPLACE nnn? YES` for the row under the cursor: pick a row no sound uses. <span class="sc-ok">hardware</span>

Put Juno-106 patch dumps (`.syx`, single patches or banks) in `/JUNO` on the Sidecar's card, browse them in the SIDECAR folder and LOAD TO PROJ to build the project's JUNO list.

## 6-OP FM

Plaits' six-operator FM engine playing DX7 voices.

| Knob | |
|---|---|
| PAT | the voice: from the project's FM list, or else 96 built-in ROM voices |
| TIM, MOR | timbre and morph offsets on the voice as stored (64 = as stored) |
| DEC, LPG | decay and colour of a low-pass gate after the voice; DEC 127 turns it off so held notes sustain |
| TUN | semitones from 64 |
| LEV | output level |
| LEN | the gate, as JUNO's |

Put packed 32-voice DX7 banks (4104-byte `.syx`) in `/DX7`. In the SIDECAR folder each bank is a folder of its 32 voices; LOAD TO PROJ on a voice adds it to the project's FM list. Banks are found by their content, so renaming or moving a bank keeps the list working.

## DAISYSP

Physical-model resonators from DaisySP, excited by the Rytm.

| Knob | |
|---|---|
| ENG | MODAL, STRING or RESON |
| STR, BRI, DMP | structure, brightness, damping |
| INP | the exciter: INT (internal), NAT (the track's own analog voice), NOISE, or another analog voice's output |
| EXC | exciter amount |
| TUN, LEV | tuning, level |
| Page 2 | EXCITER: OUT FB XLV XTN / XDC XP4 XP5 WID (as the Rytm shows them). OUT at 64 or above sends the resonance to MAIN; below, back to the voice |

With INP on an analog voice, an analog drum rings a Sidecar resonator.

## MD

<span class="sc-test">in testing</span> New in 0.3.0. **MD** is built in: Machinedrum-style drums from the open [mdkit](https://github.com/soejrd/mdkit) project, 30 drum types in three families (FM, PI, TRX). It replaces **DIGIDRUM**, which is gone: the machine slot that was DIGIDRUM in the Rytm's machine list now plays MD, and your old DIGIDRUM tracks play MD.

<span class="sc-ok">hardware</span> New in 0.4.0: **MD's own page** with the Rytm firmware 0.4.0: ENGINE, TYPE and all 30 drum types, with each drum's controls named, the same page as the [MD user machine](/sidecar-expander/using/user-machines/#md-machinedrum-style-drums). The Sidecar sends the names, so the Rytm holds none of them.

- Old DIGIDRUM sounds keep their values and play through MD. Whether they sound exactly as before has not been compared by ear.
- With the Rytm firmware 0.3.1 the Rytm showed DIGIDRUM's old page for this machine, with 11 types on knob 1.
- MD is a mono drum voice: the trig's note is not used, and the velocity scales the hit. Per-step locks of the drum type are click-free.
- On the Sidecar Mini (Teensy) a track on this machine stays silent: MD is built into Sidecar (Pi) only.

## SAMPLER

A sample from the project's SAMPLES pool, played like a Digitakt sample track: no resonator, one page of knobs and a PLAY mode that sets the direction and the loop. New in 0.5.0, with the Rytm firmware 0.5.0, next to DSP SAMPLE. DSP SAMPLE is unchanged. <span class="sc-test">in testing</span>

| Page | Knobs A..H |
|---|---|
| SRC | **SMP STRT END PLAY** / **TUNE FINE LOOP LEV** |

| Knob | |
|---|---|
| A **SMP** | the sample: a row of the project's SAMPLES [pool](/sidecar-expander/using/pools/). **000 is OFF**: the track is silent |
| B **STRT**, C **END** | where the sample starts and ends. 0 to 120 covers the whole file. The waveform shows both |
| D **PLAY** | the play mode (below) |
| E **TUNE** | -60 to +60 semitones |
| F **FINE** | fine tuning |
| G **LOOP** | where the loop starts, for FLP and RLP. 0 is OFF |
| H **LEV** | level |

**PLAY** has nine zones, one a detent: **FWD** (STRT to END, once), **REV** (END to STRT, backwards, once), **FLP** (forwards, then loops), **RLP** (backwards, then loops), then **SLICE**, **GRAIN**, **STRCH**, **PLUCK** and **WAVE**, which work as DSP SAMPLE's modes of the same names. In those five, STRT, END and LOOP do what DSP SAMPLE's STA, END and LOP do.

- If END is before STRT, the direction turns round.
- FLP plays STRT to END and then loops from LOOP to END. RLP plays END to STRT and then loops from LOOP down to STRT. With LOOP at 0, or not between STRT and END, the whole region loops.
- A loop from a loop point needs the sample in the Sidecar's memory (up to about 87 seconds). A longer sample loops its whole region, streamed from the card.
- In the sample list, **FUNC + NO** moves the cursor to OFF and **YES** unloads the sample.
- [FILL](/sidecar-expander/using/fill/) can p-lock SMP across a track's trigs.
- This page's layout changed during the 0.5.0 test (it was SMP TUNE FINE PLAY / STRT END LOOP LEV). Saved sounds and p-locks are not affected.
- A 0.4.x Sidecar with a 0.5.0 Rytm plays a SAMPLER track as DSP SAMPLE.

**Zero-crossing snap.** When a trig plays, STRT, END and the LOOP point move to the nearest zero crossing within about 2 ms, so a start or loop seam in the middle of a waveform doesn't click. The values you set stay as they are: the snap only happens during playback, so kits and p-locks keep their exact numbers. A sample that sits off zero (a DC offset or a very low tone) may have no crossing that close; then the point plays where you set it. A loop that would get much shorter from the snap keeps its points as set.

## DSP SAMPLE

A sample from the Sidecar's card, played through a resonator.

With the Rytm firmware 0.4.0:

| Page | Knobs A..H |
|---|---|
| SRC | SMP STR BRI DMP MIX SEED TUN LEV |
| SMPL | TUN FIN MOD ENG STA END LOP LEV |

| Knob | |
|---|---|
| SMP | the sample: a row of the project's SAMPLES pool |
| ENG | MODAL, STRING or RESON (on the SMPL page from 0.4.0) |
| STR, BRI, DMP | structure, brightness, damping |
| MIX | dry sample against the resonator; 0 (only the sample) on a new sound from 0.4.0 |
| SEED | no effect yet |
| TUN, LEV | tuning, level |

- **SMP** (new in 0.4.0: knob A of the SRC page, as on GRANULAR, WAVETABLE and MULTISAMPLE) picks a row of the project's SAMPLES [pool](/sidecar-expander/using/pools/) in any of its eight banks: turning it opens the same bank list as GRANULAR's, and FUNC + YES there loads a file into a row. **FUNC + YES on DSP SAMPLE's SRC page** opens the card's sample browser. LOAD TO PROJ in the SIDECAR folder fills the pool too. <span class="sc-test">in testing</span> (emulator). With the Rytm firmware 0.3.1, SMP and ENG had each other's places: ENG on SRC knob A, SMP on the SMPL page. Saved sounds and locks are unchanged.
- The page the Sidecar draws shows the playhead. <span class="sc-ok">hardware</span>
- **MOD** is the playback mode, a stepped list (one item a detent): ONE, LOOP, SLICE, GRAIN, STRCH, PLUCK, WAVE. The STA, END and LOP labels change with it (STA END SLC for SLICE, POS SIZ DNS for GRAIN, and so on).
- On the Pi, samples play from memory (256 MB by default).
- **0.5.0:** DSP SAMPLE sounds and pages are unchanged. What is new around it: the sample list's [quick load, file menu and FUNC + LEFT / RIGHT banks](/sidecar-expander/using/pools/#quick-load-and-the-file-menu-050), and **push knob B** on the SRC view to open the track's sample in [SAMPLE EDIT](/sidecar-expander/using/sample-edit/) (also on a SAMPLER track).
- In 0.3.0 a stereo sample plays in stereo when the voice is on PRE or POST (on TRK, as before, the sum of its two channels), and the OUT view's **DEC** sets DSP SAMPLE's decay there ([Stereo and the OUT route](/sidecar-expander/using/stereo-out/)).

## GRAIN

DSP SAMPLE's **GRAIN** mode: a granular voice over the pool sample, from memory, with position, size and density on STA END LOP. Each Pi render core can sound up to 32 grains. In 0.3.0 the polyphonic **GRANULAR** machine is a granular machine of its own, with its source from the SAMPLES pool (card samples, built-ins or the Rytm's live audio): see [Poly machines](/sidecar-expander/using/poly-machines/#granular).

For a stand-alone granular machine with its own built-in sample, see the GRAIN user machine in the starter set ([User machines](/sidecar-expander/using/user-machines/)).

## CPU

Measured on the Pi 4, each voice costs about 0.2 % (the old DIGIDRUM) to 1.2 % (6-OP FM) of one core, so eight voices leave most of the Pi free. A voice that runs over its budget, or crashes, is muted on its own; the others keep playing.
