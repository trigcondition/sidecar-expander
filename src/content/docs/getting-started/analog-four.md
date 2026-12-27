---
title: "Start here: Analog Four MKII"
description: "Everything for a Sidecar with an Analog Four MKII on one page: which versions to use (the A4 firmware a4-sa12 with Sidecar 0.5.3 or 0.6.0 on the Pi), patching and flashing the A4, connecting, picking a machine, the Sidecar's pages, what has been tested where, the limits and going back to stock."
sidebar:
  order: 1.5
---

The Sidecar also drives an **Analog Four MKII**. A track's sound picks a Sidecar machine (PLAITS, JUNO, DAISYSP, 6-OP FM, MD, B2 or one of your user machines); the A4 sends that track's trigs and knobs to the Sidecar over USB, and the machine's audio comes back over Overbridge into that voice's own analog path. So a PLAITS or JUNO voice goes through the A4's filters, overdrive, amp and FX. No audio code on the A4 is patched.

This page is the whole route for an A4. The full reference for the pages and knobs is [Analog Four MKII](/sidecar-expander/using/analog-four/); what may come next is the [Analog Four roadmap](/sidecar-expander/using/analog-four-roadmap/).

## Which versions

| Part | Use | |
|---|---|---|
| The A4 | Analog Four **MKII** on **OS 1.56** | Above 1.56 this would be a downgrade: stop |
| The A4 firmware | **a4-sa12** (A4 mod 0.12), built on our [patcher](/sidecar-expander/patcher/) | The only A4 build. It has not changed since Sidecar 0.4.0: every Sidecar from 0.4.0 on uses the same one |
| The Sidecar (Pi) | **0.5.3 or 0.6.0** | The later releases, 0.6.1 and 0.6.2 (the latest), are 0.6.0 with fixes; they have not been run with an A4 by themselves. On a Pi 5 or a Pi 4B. The same card and the same updates as for a Rytm |

**Why 0.5.3 or 0.6.0, not only 0.4.0:** 0.4.0 is the version that has run with an A4 on hardware. For 0.5.3 we ran the whole A4 test set again in the emulator (the A4's own firmware with the Sidecar 0.5.3 engine): every check passed, nothing in the A4 session changed, and none of the Rytm-only features of 0.5.x reaches the A4. **0.6.0** has had a smaller emulator run (a 0.6.0 build with the A4's firmware: the end-to-end test and 86 checks of the Sidecar pages, link, octave, unplug and restart passed, and the Rytm-only messages of 0.6.0, such as FX OFFLOAD, are stopped before the A4); it has not been run with an A4 itself. Either works as far as we know; use the version you want for the Rytm side, with the one difference below in mind. Already on 0.4.0 with an A4 that works? It is fine to stay there, or to update with the [web update](/sidecar-expander/getting-started/upgrading/).

**One difference since 0.5.0: the machines are about 9 dB quieter.** 0.5.0 lowered every Sidecar voice by about 9 dB and added a soft limit at the top, for the Rytm. It applies to the A4 too: a machine reaches the A4's voice about 9 dB lower than on 0.4.0. Turn the machine's level or the A4's amp up to match. We may raise it again for the A4 in a later release.

## What you need

- An Analog Four MKII on OS 1.56, and Elektron's stock `Analog-Four_MKII_OS1.56.syx` (from Elektron's Analog Four MKII support page). We never hand out firmware, stock or patched.
- A Raspberry Pi 5 or Pi 4B with a Sidecar 0.5.3 SD card: [Install Sidecar](/sidecar-expander/getting-started/install-pi/). The card is the same as for a Rytm.
- Elektron Transfer on a computer, and a USB A-to-B cable for the A4.
- Your projects backed up with Transfer first, and a MIDI DIN interface in reach in case the A4 does not boot (see [Back to stock](#back-to-stock)).

## Set it up

1. **Back up** your projects, kits and sounds with Transfer.
2. **Patch the A4 firmware.** Open the [patcher](/sidecar-expander/patcher/), pick the **A4** build (a4-sa12), drop the stock `Analog-Four_MKII_OS1.56.syx` on the page, press **Patch**, then **Save**. It all happens in your browser; nothing is uploaded, and the result is checked against the tested build.

   :::danger[Use our patcher]
   Don't build the A4 firmware anywhere else. Another tool can pick other versions of the parts and give a file nobody has tested on an A4.
   :::

   Never share the file you saved: it contains Elektron's firmware.
3. **Flash the A4.** On the A4, GLOBAL > SYSTEM > USB CONFIG: **USB MIDI**, connected to your computer. Drop the patched file on Transfer as an OS update and press YES at UPGRADE OS NOW?. The A4 restarts.
4. **Make the Pi's SD card** for Sidecar 0.5.3 if you have none: [Install Sidecar](/sidecar-expander/getting-started/install-pi/#make-the-sd-card).
5. **Connect.** On the A4, set USB CONFIG to **OVERBRIDGE**. Connect the A4 to a USB-A port of the Pi, no hub, with a good, short cable. Power the Pi.
6. **First start.** The Sidecar sees an A4 and restarts once, into its own state folder `/.a4`. That is expected. Samples, plugins and patch libraries stay shared with a Rytm.
7. **Clock (optional).** Turn on CLOCK SEND and TRANSPORT SEND on the A4 if you want the Sidecar's synced LFOs and its transport. Without them the Sidecar hears neither.

## Play a machine

1. Pick a track and press the **OSC1** key twice: the **NOISE** page.
2. Turn knob **D (MCH)** from OFF to a machine: PLTS, JUNO, DSY, FM6, MD, B2 or U1..U5. The pick writes the machine's defaults and sets OSC1 LEV to 0, so the analog oscillator is out of the way.
3. Play the track. The machine's knobs are on **OSC1** (and G..J on NOISE), under the machine's own names. Locks, LFOs, kits and the sound pool keep them, by the A4's own path.
4. The A4's **amp envelope shapes the machine**: the voice only sounds while the amp is open.
5. **More knobs:** knob **F (OS2)** set to MACHINE puts more of the machine's parameters on OSC2's page.
6. **Chords:** a chord on a step reaches the machine whole, on any track, poly config or not.

U1..U5 are your own [user machines](/sidecar-expander/using/user-machines/); pick what goes in those slots on the USER SLOTS page (below) or on the Sidecar's web page.

## The Sidecar's pages on the A4: UP + YES

Hold **UP** for a moment and press **YES**: the A4's screen shows the Sidecar's pages. UP + YES again leaves.

- **LEFT / RIGHT** step through SIDECAR, SYSTEM, a page for each track with a machine, SCOPE, REC and USER SLOTS.
- **YES** on SIDECAR opens the MENU; **NO** goes back; any stock page key leaves.
- If the Sidecar goes away, the stock screen comes back by itself within about a second.

While a Sidecar is connected, UP and DOWN don't change the keyboard's octave on a parameter page (so UP + YES leaves it alone): use OCT+ and OCT-.

## What has been tested where

| | real A4, Sidecar 0.4.0 | emulator, Sidecar 0.4.0 | emulator, Sidecar 0.5.3 and 0.6.0 |
|---|---|---|---|
| Overbridge stream, machine through filter, drive and FX | Yes, 0 underruns, Pi 5 and Pi 4 | Yes | Yes (about 9 dB lower, see above) |
| First start into `/.a4` | Yes | Yes | Yes |
| A swap with a Rytm | Yes | Yes | The Pi's own tests only |
| USB unplug and replug, an A4 restart with the Pi running | Yes | Yes | Yes, the A4's side |
| Clock and transport (CLOCK SEND, TRANSPORT SEND) | Yes, on an earlier build | Not checked | Not checked |
| Chords and a step's preview | Yes | Yes | Yes |
| MCH from OFF and back, OS2 on MACHINE | Yes | Yes | Yes |
| Locks and LFOs on the machine's knobs | Yes | Yes | Yes |
| UP + YES, the Sidecar's pages and MENU, the octave left alone | Yes | Yes | Yes |
| None of the Rytm-only messages reach the A4 | Yes | Yes | Yes |
| Going back to stock | Not on record | Rehearsed, no machine set | Same A4 firmware as 0.4.0 |

The full test set ran on 0.5.3; for 0.6.0 the chords, MCH, OS2 and locks rows rest on the end-to-end test, the rest on the 86 checks. Neither ran on an A4 itself.

Not tried anywhere: a computer in Overbridge with a machine set, so keep every sound OFF for computer sessions. Tried it on hardware with 0.5.3? Tell us on [Discord](/sidecar-expander/about/community/); the table grows with your reports.

## Limits

- **4 voices, one Overbridge channel each.** All of a chord's audio enters that track's analog voice, through its filters and amp, so that amp must be open.
- **Sample machines are not on the A4,** nor the Rytm's pages that need its pools, sequencer, send FX or project reports.
- **The Pi's own touchscreen** shows the A4's name and T1..T4 on HOME, STATUS, REC, SCOPE, INSERT FX and Sound, but its VOICE page and the Rytm-only pages (SEQ, PAT, SONG, PROJECT, MORPH) are made for the Rytm and mean little with an A4. Use the pages on the A4's own screen (UP + YES).
- **No FX channel in SCOPE:** the A4's stream has MAIN, the 4 voices and IN L/R.
- **A restart of the A4 with the Pi running** once failed to come back on USB ("A4 not connected" on the web page). Restarting the Sidecar cleared it.
- **OSC1 LEV at 0** is what keeps the analog oscillator out of a machine's sound.

More detail on each: [Analog Four MKII: Limits](/sidecar-expander/using/analog-four/#limits).

## A Rytm too?

One Sidecar serves one box at a time. A box already streaming keeps the Sidecar and the other waits; at a start with both attached, the Rytm takes it. Each box has its own state folder (`/.rytm` and `/.a4`).

## Back to stock

1. Set every sound's machine to **OFF** and save. That takes the hidden values back into stock's ranges.
2. Send the stock `Analog-Four_MKII_OS1.56.syx` with Transfer, as an OS update.

**If the A4 will not boot:** hold FUNC at power-on, press TRIG 4 for OS UPGRADE, and send the stock file over MIDI DIN (Transfer's legacy mode). This is the A4's own route; it has not been rehearsed with this mod.

## Something wrong?

- **The A4 shows nothing of the Sidecar:** USB CONFIG must be OVERBRIDGE, the cable in a USB-A port of the Pi, no hub. Give the first start its one restart.
- **A machine is silent:** check that the amp is open (the amp envelope), that OSC1 LEV is not hiding it, and that MCH is not OFF.
- **The machine is quieter than it was on 0.4.0:** expected since 0.5.0, see [Which versions](#which-versions).
- More: [Troubleshooting](/sidecar-expander/using/troubleshooting/), or ask on [Discord](/sidecar-expander/about/community/).
