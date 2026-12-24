---
title: FX OFFLOAD
description: "The Pi plays the Rytm's own delay and reverb so the Rytm has time to spare: what changes in the sound, how to turn it on and off (the badge and OFFLOAD tab on the touchscreen, the PROJECT page, the web page, the console), the default for new projects and its one-time notice, why it only changes while the Rytm is stopped, more headroom for the effects return, what LFO 2 needs, and OVERBRIDGE (usb=mirror)."
sidebar:
  order: 2.3
---

<span class="sc-ok">hardware</span> New in 0.6.0, **on by default for new projects**. Tried on a unit (a Pi 5 with the final Rytm image): the default and its notice, a restart of the Rytm, pulling the Rytm's cable (its own effects came back after 10 to 12 seconds, with no thump), delay and reverb knobs turned while the Rytm was stopped, kit loads, and the heaviest project without a dropout. Not checked on this image: the reverb decay set by a CC after a kit load. The paired tracks, the extra headroom and LFO 2 below are still <span class="sc-test">in testing</span>. It needs the Sidecar and the Rytm firmware of the same version.

**FX OFFLOAD** hands the Rytm's own **delay and reverb** to the Sidecar. The Rytm stops computing them, and the Pi plays them instead, following the same settings. You set the effects on the Rytm as always: the DELAY and REVERB pages, and each track's DEL and REV sends. The Rytm gains the time it no longer spends on its effects, and some features use that time ([LFO 2](#lfo-2-needs-fx-offload)).

It is a switch **per project**. It is separate from the Sidecar's own [send effects](/sidecar-expander/using/send-effects/): those are additional effects on the Sidecar's voices. FX OFFLOAD moves the Rytm's own delay and reverb.

## What changes in the sound

- **The Pi plays the Rytm's delay and reverb.** It follows each track's DEL and REV send (for a pair of tracks that share a voice, see [Paired tracks](#paired-tracks)), the DELAY and REVERB settings, and the effects' routing. The return comes back into the Rytm over USB, before or after the master distortion and compressor, as each effect is routed on the Rytm.
- **Everything else stays the Rytm's.** The analog tracks, their filters, the overdrive, the master distortion and the compressor still run on the Rytm. A dry analog sound never goes through the Pi.
- **It is not the same code as the Rytm's effects.** The Pi's delay and reverb are made to follow the Rytm's. Compare by ear before a gig.
- **The return has 12 dB more headroom,** so loud effects clip less ([More headroom for the effects return](#more-headroom-for-the-effects-return)). In OVERBRIDGE the stock level stays.
- **Paired tracks use the sends of the track that played.** RS/CP, MT/HT, CH/OH and CY/CB share one voice on the Rytm. Every hit follows the DEL, REV and PAN of the track that played it, and a muted track does not count ([Paired tracks](#paired-tracks)).
- **Loud send settings can still clip.** One voice at a full send is fine. Several tracks with high sends, high delay FEEDBACK or the delay's overdrive can clip the return, most easily at the stock level (in OVERBRIDGE). If the effects crackle, turn the sends or the feedback down.

## Paired tracks

RS/CP, MT/HT, CH/OH and CY/CB share one voice on the Rytm. With the Rytm firmware 0.6.0, **every hit uses the DEL, REV and PAN of the track that played it**, so a closed hat with no delay stays dry beside an open hat with a long one. A track that is muted, or silenced by a solo, does not count: while the other track of the pair is heard, only it decides.

- A change of owner is smoothed, so there is no click.
- Every hit using its own track's sends needs the Rytm firmware 0.6.0 and the Pi 0.6.0. With an older Rytm firmware the pair sends at the louder of its two tracks; a muted track, or one silenced by a solo, does not count.
- A Sidecar voice routed to PRE or POST keeps the louder-of-the-two rule.
- The same rule applies to the Sidecar's own [send effects](/sidecar-expander/using/send-effects/).
- <span class="sc-test">in testing</span> (emulator; not tried on a unit)

## What you need

- The Rytm firmware with the FX gate: use the current build from our web flasher. A Rytm firmware without it says **NEEDS A NEWER RYTM BUILD**, and the switch stays off.
- The Sidecar connected. FX OFFLOAD is on only while the Pi is there and answering.

## The default for new projects

A project that has never answered gets **FX OFFLOAD on**, when the Rytm can take it. Releases before 0.6.0 had no FX OFFLOAD.

- A project that already has its own setting keeps it.
- The default only decides what a project does that has no setting yet. Change it on the web page: **Library > Offload**, **Default for new projects**. The console has `scmode=default:off` and `scmode=default:fx` (the default, not the project).
- A Rytm that is linked after the project has loaded gets it as soon as the Rytm is stopped.

### The one-time notice

The first time a project gets FX OFFLOAD from the default, the Rytm's **PROJECT page** opens by itself with a notice:

```
FX ENGINE: SIDECAR
THE SIDECAR PLAYS THE
RYTM'S DELAY AND REVERB
NO: THE RYTM PLAYS THEM,
LFO 2 IS OFF THEN
```

The footer reads `YES: KEEP  NO: RYTM`.

If the loaded kit has LFO 2 rows, a line below says which run, for example `LFO 2 ON: T1 T3 FX`. If the project's default LFO file has LFO 2 rows that the kit does not take, it says `DEFAULT LFO 2 ROWS: OFF` (see [LFO 2 and your kits](#lfo-2-and-your-kits)).

| Key | Does |
|---|---|
| **YES** | keep FX OFFLOAD (the Rytm shows `FX ENGINE: SIDECAR KEPT`) |
| **NO** | go back to the Rytm's own effects (`FX ENGINE: RYTM SAVED`) |

The answer is saved with the project, so the notice never asks again for that project. Using the switch (below) also answers it. NO is refused while the Rytm plays (`FX ENGINE: STOP FIRST`), and the notice stays until you stop it. The notice waits while a project change is still loading, and while a project export or import is showing its progress or result on the PROJECT page. Until you answer, it comes back after a reboot, a project switch or a save of the project's tracks or samples.

## Turn it on and off

Each of these changes the project of the Rytm that is loaded.

- **On the touchscreen:** tap the badge at the top of the screen (**FX: SC** or **FX: RYTM**), then **Off** or **On** on the OFFLOAD tab ([The OFFLOAD tab](/sidecar-expander/using/touchscreen/#the-offload-tab-and-the-fx-badge)).
- **On the Rytm:** **UP + T12** opens the [PROJECT page](/sidecar-expander/using/projects-bundles/#the-rytm-the-project-page) (or pick PROJECT in the SIDECAR MENU: UP + YES, then YES). **T6** opens **OFFLOAD**, with FX OFFLOAD and SAMPLE OFFLOAD (greyed out: not available yet). **T2** switches FX OFFLOAD. **NO** goes back.
- **On the web page:** **Library > Offload**, the **FX offload** box.
- **On the console:** `scmode=fx` turns FX OFFLOAD on, `scmode=off` turns it off. `scmode` alone prints the state.

The Sidecar saves the switch with the project, a second after the last change.

### Only while the Rytm is stopped

FX OFFLOAD changes only **when a project loads or while the Rytm is stopped**. Press STOP, switch, then play. A switch while the Rytm plays is refused with `FX ENGINE: STOP FIRST` on the Rytm and `STOP THE RYTM FIRST` on the touchscreen. The web page's Offload tab says the FX engine changes only while the Rytm is stopped.

Switching it **off** hands the effects back to the Rytm. The Pi keeps playing its tails for about two seconds. The Rytm then has a short gap of a few seconds before its own effects sound again.

### If the Sidecar goes away

If the Pi stops answering, the Rytm takes its own effects back by itself after about ten seconds. The effects are heard again from the Rytm, and **LFO 2 stops** (see below). When the Sidecar is back, FX OFFLOAD comes on again at the next stop of the Rytm.

## More headroom for the effects return

The Pi plays the Rytm's delay and reverb back with 12 dB more headroom, so loud effects clip less. Automatic, except in USB mode OVERBRIDGE (mirror), where the stock level stays.

- Each time you switch FX OFFLOAD on or off while something sounds, the Sidecar fades the Rytm's four USB audio channels out for a few tens of milliseconds, switches, and fades back in. There is no click and no jump in level.
- `stockfx4x=0` in `cmdline.txt` turns the extra headroom off. `stockfx4x=1` always uses it and refuses FX OFFLOAD in OVERBRIDGE.
- It needs the Rytm firmware 0.6.0. With an older Rytm firmware the switch waits 3 seconds and then plays at the stock level.
- <span class="sc-test">in testing</span> (emulator; the fade is still to be checked on a unit)

## LFO 2 needs FX OFFLOAD

The Rytm has **one LFO** on each track. With FX OFFLOAD, the Sidecar adds a **second** one, **LFO 2**, which works like the stock LFO and aims at the same destinations. It lives on the Rytm's LFO key ([the LFO key's pages](/sidecar-expander/using/lfo/#the-lfo-keys-pages)).

LFO 2 runs **only while the Rytm's FX gate is closed**, which means FX OFFLOAD is on and the Rytm has confirmed that its own effects are stopped. It fades out in a few milliseconds when the gate opens.

- **With FX OFFLOAD off** you can still edit LFO 2 and it is saved with the kit, but it does nothing.
- **With stock FX** (the notice's NO) LFO 2 is off.
- LFO 2 has no p-locks, scenes or PERF.
- A track's LFO 2 settings come back when FX OFFLOAD is on again.

The web page tells you when rows are saved but do not run. On the Offload card and on the LFO 2 card of the track it says `LFO 2 active on T1 (VOL), FX (MIX)` when FX OFFLOAD is on, and `LFO 2 rows saved, they run only with FX OFFLOAD on` when it is off.

### LFO 2 and your kits

A kit takes its LFO 2 rows **only from its own file**. The project's default LFO file is not used for LFO 2: a kit without its own file has no LFO 2 rows, so an LFO 2 row that you once set on the default no longer plays on every kit. The black box says so once per project. Set LFO 2 on the kits that should have it and save the kit. A kit that already saved those rows into its own file keeps them. Changing LFO 2 on the console or the web page is refused while no kit is known.

### If a sound drops with FX OFFLOAD on

A kick that is cut only while FX OFFLOAD is on is usually an LFO 2 row on that track, not the effects. An LFO 2 on a level, volume or decay destination, with a negative depth and **TRIG** mode, restarts at every trig and cuts the sound.

1. On the Rytm, select the track, press **LFO** until the page says **LFO 2**, and set **DST** to **None**. Or on the console: `lf2=T1:off` (and `lf2=FX:off` for the FX track).
2. `lf2` on the console prints which tracks have LFO 2 running. The black box lists each active row at a kit load and when the gate closes, for example `lf2: kit 7 T1 DST VOL WAV EXP MOD TRIG DEP -64`, with a first line that says whether the rows run. Every later change of a row is logged with where it came from (the Rytm page, the console, the web page, RELOAD KIT, RESTORE KIT or SAVE KIT).

## OVERBRIDGE (usb=mirror)

[OVERBRIDGE](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar) (`usb=mirror`) passes the Rytm through to the computer. FX OFFLOAD works with it. In OVERBRIDGE the computer's audio reaches the Rytm directly, so the Sidecar cannot add the headroom there: the stock level stays. The advice on loud sends above applies.

The extra headroom is the default everywhere else. If you set `stockfx4x=1` in `cmdline.txt` (always on), it cannot be set while OVERBRIDGE is on, so **FX OFFLOAD is refused there** and the Rytm says `NEEDS USB: NOT MIRROR`. Leave the option at its default if you use OVERBRIDGE.

## When it will not switch on

The OFFLOAD page on the Rytm names the reason under FX OFFLOAD:

| It says | What to do |
|---|---|
| `NEEDS A NEWER RYTM BUILD` | flash the current Rytm firmware with our web flasher |
| `NEEDS STOCKFX=1` | `stockfx=0` is set in `cmdline.txt`: remove it, so the Pi keeps memory for the effects |
| `NEEDS USB: NOT MIRROR` | `stockfx4x=1` is set and the USB-C mode is OVERBRIDGE: turn one of them off |
| `FX ENGINE: STOP FIRST` (touchscreen: `STOP THE RYTM FIRST`) | stop the Rytm, then switch |
| `LOCKED: NOT SAVED` | the project's offload file comes from a newer Sidecar: it is shown, and changes are not saved |
