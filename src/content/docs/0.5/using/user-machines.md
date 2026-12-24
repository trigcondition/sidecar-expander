---
slug: 0.5/using/user-machines
title: User machines
description: Installing machine plugins, the slots U1..U5, fingerprints, inheritance and the !NAME warnings.
sidebar:
  order: 4
editUrl: false
---

User machines are **machine plugins**: small sound generators in `.rmp` files that you install on the Sidecar and play in the Rytm's slots **U1..U5**. Each project has its own choice of machine per slot.

A user machine is an **RMPA** package for the Pi. The Sidecar refuses other packages (such as the Sidecar Mini's RMP1) with a clear message.

Status: loading and playing on the Pi <span class="sc-ok">hardware</span>; the slot menu fixes, slot fingerprints from the project <span class="sc-test">in testing</span>.

## The starter set

Six machines of our own (MIT licence), ready to install:

| Machine | What it is |
|---|---|
| ACID | 303-style bass: saw/square, resonant 4-pole, envelope mod, accent, slide, drive |
| WAVEPAD | morphing wavetable pad: 3 detuned voices, LFO on the morph, sub oscillator, slow envelope |
| METAL | metallic FM percussion: inharmonic ratios (BELL..TINE), index decay, pitch drop |
| SNARE | snare and noise designer: two tuned bodies, band-passed noise, snap |
| PLUCK | Karplus-Strong string with pick position and body |
| GRAIN | granular texture over a built-in sample: position, spray, size, density, pitch, reverse |

## New in 0.5.1: BP303

**BP303** is a 303-style bass line machine (MIT), a port of BLACKPYRAMIDS_303 (Zac Kyoti and contributors), which is built on Open303 (Robin Schmidt). It is a package of its own, `bp303.a64.rmp`, in the plugins zip and the starter zip. Knobs: P1 CUT, P2 RES, P3 ENV, P4 DEC, P5 ACC, P6 WAVE, P7 SLID, P8 VOL, P9 TUNE. A note with a velocity above 100 is an **accent**; a trig while the gate is still open is a **slide** (it glides there without a retrigger). Its licences and notice come with the package.

More machines from the community: [The machine catalog](/sidecar-expander/0.5/using/machine-catalog/).

## New in 0.5.0: MIST

**MIST** is a granular texture machine, shipped as a package of its own: see [MIST](/sidecar-expander/0.5/using/mist/).

## New in 0.4.1: MODEL E

<span class="sc-test">in testing</span> (emulator and Mac renders). A three-oscillator voice with a ladder filter, for basses and leads, in the 0.4.1 user machines zip (`modele.a64.rmp`; install like the starters):

| Machine | What it is | Knobs (P1..P8 / P9..P16) | Voices | Based on |
|---|---|---|---|---|
| MODEL E | three oscillators (all 36 range and wave pairs each, oscillator 3 as a modulator), noise, a 4-pole ladder filter that self-oscillates, filter and loudness contours, glide, analog drift | OSC1 OSC2 OSC3 TUN2 TUN3 MIX O3NZ MOD / CUT EMPH CONT G<>A DEC SUS MODE LEV | mono (glides from the last note), or 4 on a poly track | the oscillators of [ModelDigi](https://github.com/simonjohansson/ModelDigi) (GPL-2.0-or-later) |

**MODEL E is GPL-2.0-or-later**, unlike the other user machines (MIT): its licence (`modele-LICENSE.txt`), notices (`modele-NOTICE.txt`) and complete source (`modele-source.tar.gz`) are in the zip beside it; if you pass the package on, pass those on too. Its oscillator lists hold 36 names and need the Rytm firmware 0.4.0: an older Rytm shows 16 of them. The knobs in detail: [MODEL E's README](https://github.com/trigcondition/sidecar-firmware/blob/v0.4.1/plugins/modele/README.md).

## New in 0.4.0: SOPHIE

A port of an open-source instrument, a package of its own (install like the starters):

| Machine | What it is | Knobs (P1..P8 / P9..) | Voices | Based on |
|---|---|---|---|---|
| SOPHIE | metallic FM percussion: four operator models and a kick body, color, metal, feedback, sweep, crush, drive, ring delay, multimode filter | TUN MODL COLR METL FDBK SWP DEC CRSH / DRV CUT RES FLT RTIM RFB RMIX RTON | 8 (two hits a track) | [Sophie](https://github.com/mestela/schwung-sophie) v0.5.1 by Matt Estela (MIT) |

A new track starts on Sophie's kick. Each hit takes the knobs as they are when it starts, so a p-lock or an LFO shapes the next hit, not the one that rings. A hit plays out by itself; the Rytm's AMP can cut it short. Level is the track's own: SOPHIE has no LEV knob.

## New in 0.3.0: four more machines

<span class="sc-test">in testing</span> (Mac renders; not yet played on a Pi). Ports of open-source instruments, each its own
package (install like the starters):

| Machine | What it is | Knobs (P1..P8 / P9..) | Voices | Based on |
|---|---|---|---|---|
| NUSAW | supersaw for pads and stabs: 7 detuned saws, sine sub, resonant filter with its own envelope | DETN MIX CUT RES ENV ATK REL SUB / TUN DEC SUS FDEC FSUS VEL LEV | 8 | [NuSaw](https://github.com/charlesvestal/schwung-nusaw) by Charles Vestal (MIT) |
| VOX | a singing / speaking vocal tract: vowels, tongue and lips, consonant-like closures, breath, vibrato, glides | VOWL TONG CONS CDIA TENS BRTH VIBR NASL / ATK REL GLID WOBL VRAT VEL LEV | 8 (about 2.3 % of a Pi 4 core each) | [Pink Trombone](https://dood.al/pinktrombone/) by Neil Thapen (MIT) |
| HUSH1 | SH-101-style mono bass and lead: saw, pulse with PW, sub, noise, resonant filter, glide, VCA env / gate | SAW PULS PW SUB NOIS CUT RES ENV / ATK DEC SUS REL GLID TRK LEV VCA | 8 (glides on a mono track) | [schwung-hush1](https://github.com/charlesvestal/schwung-hush1) by Charles Vestal (MIT) |
| RAFFO | four oscillators into a ladder filter: fat basses and leads, slides on overlapping trigs | WAV1 WAV2 DTN2 MIX SUB CUT RES ENV / ATK DEC SUS REL FDEC FSUS GLID LEV | 8 | [RaffoSynth](https://github.com/nicoroulet/RaffoSynth) by Nicolas Roulet and Julian Palladino, via [schwung-moog](https://github.com/charlesvestal/schwung-moog) (MIT) |

On a poly track they play chords (one instance a note); on a plain track HUSH1 and RAFFO glide like the originals.
No LFOs of their own: use the Sidecar's LFOs on any knob.

## MD: Machinedrum-style drums

<span class="sc-test">in testing</span> (Pi). **MD** is 30 drum voices in three families, built from the open [mdkit](https://github.com/soejrd/mdkit) project. It is **built in** since 0.4.0, so from 0.4.1 its user machine (`mdk_md.a64.rmp`) is no longer in the user machines zip; an installed copy still works, but you can delete it from `/Plugins/` and free its slot.

MD is also **built in** (in the machine slot that was DIGIDRUM, [Voices and machines](/sidecar-expander/0.5/using/machines/#md)). With the Rytm firmware 0.4.0 the built-in MD has the same full page as below, with all 30 types (with 0.3.1 it showed DIGIDRUM's old page).

| Knob | Page | |
|---|---|---|
| **P9 ENGINE** | SMPL | the family: FM, PI or TRX |
| **P10 TYPE** | SMPL | the drum, from the list of that ENGINE |
| **P11 LEV** | SMPL | the output level |
| **P1..P8** | SRC | the voice's own controls |

| ENGINE | TYPEs |
|---|---|
| FM | BD SD XT CP RS CB HH CY |
| PI | BD SD MT ML MA RS RC CC HH |
| TRX | BD SD XT CP RS CB CH OH CY MA CL XC B2 |

- **The names follow.** Turn ENGINE and the TYPE list changes with it; turn TYPE and P1..P8 take the names of that drum's controls.
- **Turning ENGINE keeps TYPE's place** in the list (the first stays the first, the last the last), so BD stays BD.
- **P-lock ENGINE or TYPE per step** for a different drum on each step. The voice that is ringing fades out under the new hit, so there are no clicks.
- The knobs keep their values when TYPE changes: an SD after a BD plays with the BD's knob positions.
- MD is a mono drum voice: the trig's note is not used (tune with the voice's own PTCH), and the velocity scales the hit. Loudness differs a lot between voices; use LEV.
- Only the voice you are using costs CPU; the others in the machine cost nothing.
- MD needs Sidecar 0.3.0 or later. An older one refuses the package ("format not supported") rather than show the wrong TYPE names.
- Earlier test builds had three machines, MD-PI, MD-EFM and MD-TRX. MD replaces them.

## Install

User machines and user effects are `.rmp` files (on the Pi: `.a64.rmp`). They live in the folder `/Plugins/` on the
Sidecar's SD card. There are three ways to put them there.

### From the web page (0.5.0 and later)

1. Open the Sidecar's web page: `sidecar.local` in your browser (or the address on the Sidecar's screen).
2. Go to **Library › Files** and open the folder **`Plugins`**.
3. Press **Upload files** and choose the `.a64.rmp` files. They go into the open folder. (Don't drop them on the drop
   zone: that one is for samples and puts files in `/Samples/Inbox`.) Each file is checked (header, size, CRC, API
   version, board) before it goes in place; a file that does not fit is refused with the reason.
4. Go to **Voices › User machines**. The new machines are in the installed list at once. If one is missing, press
   **Rescan the card**.
5. Put a machine in a slot (U1..U5), see [Assign a slot](#assign-a-slot). User effects go in the slots UFX1..UFX4 on
   the same page.

To remove a machine, delete its file in **Library › Files › Plugins**. A slot that used it shows the machine as missing
until you pick another one.

### From the catalog (0.5.1 and later)

**Voices › User machines › Catalog** lists the community machines for your board, with Install and Update buttons.
Your browser needs internet for this, the Sidecar does not. See [Machine catalog](/sidecar-expander/0.5/using/machine-catalog/).

### By hand

Power the Sidecar off, put its SD card in your computer and copy the `.a64.rmp` files into `/Plugins/`. They are
checked when the Sidecar starts.

The installed list shows each machine's name, version, size, fingerprint, memory, CPU (measured once it has played),
the slots that use it, and whether it fits.

## Assign a slot

Four ways, all ending in the same slot map:

- **On the Rytm:** the track menu (FUNC + CHRO), `U1..U5`, YES steps through the installed machines. See [User slots](/sidecar-expander/0.5/using/rytm-side/#user-slots-u1u5).
- **On the box's screen: the USER SLOTS page** (new in 0.4.0), on the Rytm and the [Analog Four](/sidecar-expander/0.5/using/analog-four/). See [below](#the-user-slots-page).
- **On the web page / console:** the project's U1..U5, each with an assign / clear select.
- **Import a slot list:** a JSON file exported from another Sidecar (`sidecar-slots` format). Machines that are not installed are named, so you know what to get.

Then pick U1..U5 as the track's machine. Choosing a slot sets the track's knobs to the machine's defaults.

### The USER SLOTS page

New in 0.4.0. One of the Sidecar's own pages, drawn on the box's screen, so it works the same on the Rytm and on the Analog Four, which has no slot menu of its own.

1. **UP + YES** opens the Sidecar's pages.
2. **Reach USER SLOTS** along the ring with LEFT / RIGHT (on the Rytm after AUTO; on the A4 press LEFT once on SIDECAR), or press **YES** on SIDECAR for the SIDECAR MENU and pick its USER SLOTS row.
3. **Knob A or UP / DOWN** picks the slot, U1..U5. Each row shows what the slot plays now: `---` for empty, the machine's name, `NAME...` while it loads, or a `!` reason as [below](#name-on-the-rytm).
4. **Knob B** steps through the installed machines, one a detent, starting from what the slot plays. `---`, first in the list, clears the slot. The row shows the pick with a `?`.
5. **YES** assigns the pick (or clears the slot). **NO** drops the pick and keeps what the slot had; with no pick, NO goes back to SIDECAR.

The bottom bar says what YES will do (`YES: SET U3  NO: KEEP`) and then what happened (`U3 = NUSAW`, `U3 CLEARED`, `KEPT`). With nothing in `/Plugins/` it says `NO MACHINES IN /PLUGINS`. A pick is dropped when you change rows or leave the page. Knobs C..H do nothing on this page, so a stray turn does not edit the sound under it.

An assignment here is the same as one on the web page: it goes into the project's slot list, with the same fingerprint rules ([Which machine a slot plays](#which-machine-a-slot-plays)).

## Which machine a slot plays

A slot list behaves as one instrument across your projects, and a project shared with another Sidecar finds its machines. When a project loads, per slot:

1. **A cleared slot stays empty.** "Start this project empty" clears all five.
2. **Fingerprints.** Every sound remembers the machine it was made for (a fingerprint of the machine's id). If the project's sounds on a slot point to one installed machine, the slot plays it. A changed assignment is shown as "updated from the project's sounds".
3. **The project's own saved list** decides for slots with no fingerprint information.
4. **Inherit.** A new project with no list takes the previous project's machines and saves them as its own.

When nothing fits, the web page says what is wanted: "a machine with fingerprint NNNN", with its name if known. Two installed machines with the same fingerprint are flagged as a collision.

## !NAME on the Rytm

A `!` before a machine name means it cannot play. Instead of a bare `!`, the Rytm shows the reason in front of a short name:

| On the Rytm | Reason |
|---|---|
| `!ROOM NAME` | no code space left: the package does not fit in the memory that is left |
| `!CRSH NAME` | it crashed and was muted |
| `!TIME NAME` | it took too long (a timeout, or over its CPU budget three times in a row) and was muted |
| `!MISS NAME` | the package is not installed, or not in the version range the slot needs |
| `!BAD NAME` | the package failed its checks |
| `!SAFE NAME` | the Sidecar started in safe mode and did not load user machines |
| `NAME...` | it is being loaded |

The web page shows the full reason in the slot list, for example "no room: needs N B, M B free" or "muted: timed out".

A machine name with a plain `!` and no reason means the track's sound was made for another machine than the slot now plays. The track stays silent until a trig with a matching sound.

## Limits

| | Sidecar (Pi) |
|---|---|
| Code space for loaded machines | 4 MB code + 4 MB data |
| State per voice | 64 KB |
| Installed machines listed on the Rytm | up to 32 |
| Presets (`/PRESETS/<id>/`, the PRE knob, up to 127 a machine) | yes |
| Sample pool access (`pool_info` / `pool_read`) | yes, from the sample RAM |

Writing your own: [Writing user machines](/sidecar-expander/0.5/developers/writing-user-machines/).
