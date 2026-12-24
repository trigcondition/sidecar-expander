---
title: LFOs
description: "The four LFO pages behind the Rytm's LFO key (the Rytm's own LFO, LFO 2 with FX OFFLOAD, and the Sidecar's two LFOs), and the Sidecar's 26 LFOs (A and B on every Rytm track): targets on the voices, the send effects, the insert chains, the OUT route and the master, own track and LINK, fade, the target list and the DESIGN wave."
sidebar:
  order: 3
---

<span class="sc-test">in testing</span> (new in 0.1.0; saved per kit in `/.rytm/lfo/<project>/kNNN.txt` on the Sidecar's card)

The Sidecar has its own LFOs: **26** on the Sidecar (Pi), **4** on the Sidecar Mini. Each one modulates one parameter, on top of the value the Rytm sets (its knob or a p-lock). They are **saved per kit**, like the Rytm's own LFOs.

**Two LFOs a track (0.5.0).** Each of the 12 Rytm tracks and the FX track has an **A** and a **B** LFO: T1A, T1B, T2A ... T12B, FXA, FXB. Which track an LFO belongs to only decides where you find it on the LFO page. Both aim at the same Sidecar targets.

- **A and B** aim at the Sidecar's own targets only: the voices, the send effects, the inserts, the master, the sends and the OUT routes. In 0.5.0 no LFO can move the Rytm's own parameters ([below](#lfos-on-the-rytms-parameters-later)).
- The **Sidecar Mini keeps its 4 LFOs**, numbered 1 to 4 as before.

**The LFO key has four pages on a track in 0.6.0.** Only the first is the Rytm's own LFO; **LFO 2** belongs to [FX OFFLOAD](/sidecar-expander/using/fx-offload/); the last two are the Sidecar's LFOs from this page ([The LFO key's pages](#the-lfo-keys-pages)).

Since 0.3.0 they follow the Rytm's kit **SAVE** and **RELOAD** (YES + KIT / NO + KIT, or the KIT menu), the way poly patterns follow pattern SAVE and RELOAD: change an LFO, reload the kit, and the saved LFO comes back ([Saving and reloading](/sidecar-expander/using/key-combinations/#saving-and-reloading-the-rytms-own-keys)).

## Targets

| Target | What moves |
|---|---|
| **V1..V8** | a Sidecar voice's parameters (the engine's voices: V1 BD, V2 BT, V3 SD, V4 LT, V5 CH/OH, V6 MT/HT, V7 CY/CB, V8 RS/CP), by the machine's own names (HRM, CUT, STA, ...), user machines too |
| **FX1, FX2** | the send effect's P2..P5, by the effect's labels (HALO's DCY, CHORUS's DPTH, ...) |
| **I1..I8** (0.3) | a voice's [insert chain](/sidecar-expander/using/insert-fx/): INSERT A P1..P4 and INSERT B P1..P4, by the effect's labels |
| **B1..B3** (0.3) | an FX bus's insert chain, the same eight parameters |
| **O1..O8** (0.3) | a voice's [OUT route](/sidecar-expander/using/stereo-out/): LEV, PAN, WID |

On an insert or the OUT route an LFO is an offset on top of the knob or the step lock. <span class="sc-test">in testing</span>

## The target list (0.5.0)

On the LFO page, the **TGT** list runs: OFF, then the eight voices **V1..V8** one by one, then FX1, FX2, the inserts, the outs, the master and the sends. The list ends there, on A and B alike: it has no Rytm tracks (RT1..RT12, RFX) in 0.5.0.

A voice's **PAR** list shows only the parameters its machine names, by the machine's own names. A machine that names none (it has not reported yet, or a user machine without labels) lists all 16, so a voice is never left without a list. On **SAMPLER** the list starts at TUNE (TUNE FINE SMP PLAY STRT END LOOP LEV), with no empty P1..P8. When you pick a voice, PAR lands on P2 if the machine names it, else on its first named parameter. The web page's PAR list follows the same rule.

A kit or project that stored a parameter the machine does not name still loads it, and the list keeps that row until you move PAR off it.

Two LFOs on one parameter add up. Selectors that are read only at a trig (6-OP FM's PAT, DSP SAMPLE's SMP) do not follow an LFO. On a [poly track](/sidecar-expander/using/sequencer/#p-locks-on-poly-steps), an LFO on a locked parameter moves around the lock. A kit you save is never altered by a running LFO.

## Waves, rate, retrig, depth

- **Waves:** SINE, TRI, SAW+, SAW-, SQR, S&H, RND (smooth random) and **DESIGN**: 16 steps you draw, each a value and a shape: HOLD (the value until the next step), RAMP (a line to the next step) or SMTH (an S-curve to it). Presets: RAMP, TRI, STEPS, RND.
- **Rate:** free (0.02 to 20 Hz), or synced to the Rytm's clock, from 1/32 to 8 bars, with triplets and dotted values. Synced LFOs follow the song position while the Rytm plays.
- **Retrig:** FREE, TRIG (the target's trig) or PLAY (the Rytm's start).
- **Depth:** -64 to +63 steps around the Rytm's value; negative inverts the wave.

## The LFO key's pages

Press the Rytm's **LFO** key on a track (a sound track or the FX track). Each press steps to the next page. After the last page it is the Rytm's own again.

| Press | Title on the Rytm | What it is | Runs |
|---|---|---|---|
| 1 | **LFO** | the Rytm's own LFO of the track: LFO 1 | always |
| 2 | **LFO 2** | a second Rytm-style LFO, with the same knobs and destinations as the stock one | only with [FX OFFLOAD](/sidecar-expander/using/fx-offload/) on |
| 3 | **SIDECAR LFO 1** | the track's first Sidecar LFO (A in the files) | always |
| 4 | **SIDECAR LFO 2** | the track's second Sidecar LFO (B in the files) | always |

Pages 2 to 4 are new in 0.6.0. Coming back to the LFO key from another page always starts on the Rytm's own LFO. Leave a page with another page key.

- **The Rytm's own LFO (page 1)** is the stock page. Nothing changes there.
- **LFO 2 (page 2)** looks and works like the stock LFO page: MUL, WAV, MOD, DST, SPD, FAD, SPH and DEP. DST lists the same destinations as the stock LFO on that track (the synth, sample, filter and amp words, the delay and reverb sends, and on the FX track the delay, reverb, distortion and compressor), or None. LFO 2 **runs only while FX OFFLOAD is on**: [the Rytm's FX gate has to be closed](/sidecar-expander/using/fx-offload/#lfo-2-needs-fx-offload). With FX OFFLOAD off the page still shows and saves, and LFO 2 does nothing. It is saved with the kit, and the Sidecar sends it to the Rytm. It has no p-locks, scenes or PERF.
- **The Sidecar LFOs (pages 3 and 4)** are the LFOs of the rest of this page: they move the Sidecar's own parameters. They need no FX OFFLOAD.

With the Rytm firmware and the Sidecar of 0.6.0 and later, **the LFO key is the only way in**: UP + LFO is no shortcut of its own any more (the KEYS page and UP's map still list it). Older Rytm firmware has one LFO page and keeps UP + LFO.

### The names, in each place

The screens do not use one set of names yet.

| Place | Rytm's own | LFO 2 | Sidecar LFOs |
|---|---|---|---|
| The Rytm's screen | LFO | LFO 2 | SIDECAR LFO 1, SIDECAR LFO 2 |
| The web page, Voices > Modulation | (not shown) | Rytm LFO 2 | T3 LFO 1, T3 LFO 2 (a track's pair) |
| Files and the console (`lfo=`) | (not shown) | `lf2=T3:...` | `T3A`, `T3B` |

The web page's **Rytm LFO 2** card sits under the track's pair. A line on it names the rows that run, for example `LFO 2 active on T1 (VOL), FX (MIX)`, or says that rows are saved and run only with FX OFFLOAD on. The Rytm's own LFO 1 is not on the web page.

### LFO 2 on the console

`lf2` prints which tracks have an LFO 2 running. `lf2=T1` and `lf2=FX` print the rows of that track. `lf2=T1:dep:-30` sets a field (MUL, WAV, MOD, DST, SPD, FAD, SPH or DEP), and `lf2=T1:off` switches the track's LFO 2 off (its DST becomes None). The black box lists each active row at a kit load and when the gate closes.

A kit takes its LFO 2 rows only from its own file, not from the project's default LFO file: [LFO 2 and your kits](/sidecar-expander/using/fx-offload/#lfo-2-and-your-kits).

### Own track and LINK (0.6.0)

A track's two Sidecar LFOs take **the track's own targets** by default: its Sidecar voice, the voice's inserts and OUT route, its sends. **LINK** gives them every target again. Set it with **FUNC + H** on the Sidecar LFO page, with the **Link to all tracks** box in the track's header on the web page, or `lfo=T3:link:1` on the console. LINK is saved per kit. Turning it off is refused while an LFO of the track is on another track's target.

### Fade (0.6.0)

Knob A of the Sidecar LFO page is **FADE**, -64 to +63 as on the Rytm's own LFO: negative fades the depth in, positive fades it out, 0 is off. Use TRIG or PLAY to restart the fade (FREE starts it only when you edit it or load the kit).

## The Sidecar LFO page on the Rytm

The Sidecar's two LFOs are pages 3 and 4 of the [LFO key](#the-lfo-keys-pages). On Rytm firmware before 0.6.0, hold **UP** and press **LFO** to open the page. The SIDECAR MENU's LFO row (UP + YES, then YES) opens it too.

- **The LFO key shows the selected track's LFO**: page 3 is its first, page 4 its second. The page follows the track you select on the Rytm. With the Rytm's older firmware, **LEFT / RIGHT** go between the two and **FUNC + A** steps to another track.
- **The page replaces the Rytm's page** like SRC: no page dots and no siblings. In the design view LEFT / RIGHT step the design step. The footer says `YES: DESIGN  LFO: NEXT`. Leave with the LFO key (it steps on) or another page key; from the design view, NO goes to the main view first.
- **Main view:** the wave over one cycle with a dot at the phase. A **FADE** (0.6.0; knob A was the LFO's number before), B **TGT** (the [target list](#the-target-list-050), with I1..I8, B1..B3 and O1..O8 since 0.3), C **PAR** (by name), D **DEP**, E **WAVE**, F **RATE** (FUNC: steps of 8), G **SYNC** (FREE / CLK), H **TRIG** (FREE / TRIG / PLAY). FUNC + H is LINK.
- **YES** opens the **design view**: the 16 steps with the playhead. The trig keys **T1..T16** pick a step, B sets its value, C its shape, D applies a preset. YES or NO goes back.

![The LFO page: LFO 1 on voice 3's TIM, a sine synced to 1/8, retrig on the trig](../../../assets/rytm/remote-lfo.png)
![The LFO design view: 16 steps with HOLD, RAMP and SMTH shapes, step 7 selected](../../../assets/rytm/remote-lfo-design.png)

<small>Screenshots: the emulator with the Sidecar's host code (mock values).</small>

## LFOs on the Rytm's parameters (later)

In 0.5.0 the Sidecar's LFOs move **Sidecar parameters only**. They cannot move the Rytm's own sound parameters: the Rytm-side firmware is not optimised for that yet. LFOs on the Rytm's own parameters are coming in a later version. What does work in 0.5.0 is the [XY pad, MIDI learn and the p-locks of poly tracks](/sidecar-expander/using/rytm-params/) on those parameters.

## Old kits, rollback and numbers

- **Old kits.** A kit saved with 8 numbered LFOs loads as before: old LFO 1 becomes track 1's A, with the same target, and so on. The next save writes the new names (T1A ... FXB).
- **After a rollback or downgrade** to an older Sidecar build, the LFOs show OFF. The files are kept, so going back to 0.5.0 brings them back. The older build does not read the new names, and it leaves the files alone.
- **Console numbers.** In the console, `lfo=N` counts the 26 LFOs in list order: `lfo=1` is T1A, `lfo=2` is T1B, `lfo=3` is T2A. A numbered line **in an old file** is different: line N there means T<N>A. You can use names instead: `lfo=T3B:dep:-12`. The console's `lfo` prints a summary of all 26.

## On the web page and the console

The web page has an **LFO** tab with the same settings per LFO: target, parameter, wave, rate, sync, retrig, depth, and the design steps. In 0.3.0 its target list has the I, B and O targets too. In 0.5.0 it shows a bar of tracks (T1..T12, FX) with that track's two LFOs, and it follows the track you select on the Rytm. Neither list has Rytm parameters, and a voice's PAR list shows only the parameters its machine names.

![The web page's Voices tab, Modulation: LFO A and LFO B of a track, the second with a DESIGN wave, the design grid with HOLD / RAMP / SMTH and the presets](../../../assets/ui/web-modulation.png)

<small>Screenshot: the 0.1.0 web page with mock data.</small>

The console's `lfo` prints a summary; `lfo=N:KEY:VALUE` sets one LFO, N being 1..26 or its name (for example `lfo=1:tgt:v3`, `lfo=T3A:dep:20`, `lfo=1:pre:tri`). `lfo=1` is T1A and `lfo=2` is T1B ([Old kits, rollback and numbers](#old-kits-rollback-and-numbers)). A and B both refuse a Rytm target.
