# Release notes

> Also on the documentation site: <https://trigcondition.github.io/sidecar-expander/release-notes/>

## Sidecar 0.6.2

**A small Pi-only fix release after 0.6.1. The Rytm needs no flash: the Rytm firmware stays 0.6.0, and Pi 0.6.2 with Rytm 0.6.0 is the pair that belongs together.** The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. Updating is advised for everyone.

### Fixed in 0.6.2

- **Safer web page.** With the pairing switched off, other websites can no longer send commands to the Sidecar. Updating is advised for everyone.
- **A track on JUNO keeps the knobs you saved with its kit.** The Sidecar could put the CUT, RES, ENV, ATK, DEC and REL of the factory or list patch over your own settings: after a change of kit, pattern or project, at the first hit after a start, and on steps with a PAT lock or with an LFO on PAT. The saved kit only changed if you saved it afterwards. The patch's knobs still come when you choose a patch (turn PAT on the SRC page, pick a row in the bank list, or choose JUNO in the machine list; a track that has not played JUNO yet gets them with its first hit). Two JUNO tracks that share a voice (RS/CP, MT/HT, CH/OH, CY/CB) keep their knobs, and PAT sent by MIDI from outside no longer brings a patch's knobs. (in testing)
  A kit saved on 0.6.0 or 0.6.1 plays the JUNO knobs saved in it: if one sounds different now, choose its patch again and save the kit.
- **A change in the first seconds after the start stays in your kit.** An LFO, insert, scene or XY setting made before the project was read could end up in the project's other kits. This only happened in a project that had no such settings yet. (in testing)
- **Step repeats:** RTRG in UPDN mode with five or more notes over four octaves (six or more over three) could play wrong notes or disturb the Sidecar. (in testing)
- **No more notes left sounding until STOP** after many fast step repeats on several tracks at once. (in testing)
- **A lock set while you hold a trig goes on the step you see,** also after the pattern got shorter than the page you were on. (in testing)
- **An update that cannot be finished at once is tried again,** and the screens say what to do ([Updating from the web page](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050)). (in testing)

### What was tried

Tried on a Pi 5: the update from 0.6.1, back to the previous version and forward again; a command from another website is refused; and playing with a real Rytm (on a test build of its firmware) without dropouts. **Not tried yet on hardware:** the other fixes in this list (software tests only), a Pi 4, and a Rytm on the released firmware 0.6.0.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.6.2.scu` (SHA-256 `5243d3714b4f5a2994b60dce90e6cd90b867074e35128b2975bd5d06d9c6f45d`, 12,758,902 bytes), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0 or later |
| Rytm firmware, OS 1.74 only (unchanged) | the build `rel0-6-0-os1.74` in the [web flasher](https://trigcondition.github.io/sidecar-expander/patcher/). If you run it already, there is nothing to do |
| Build | from commit `f7e9fdc` |
| A new card | the [SD card image of 0.6.0](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.0), then the update file above. There are no 0.6.2 card images |

Download: the [sidecar-firmware 0.6.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.2). There is no 0.6.2 release of the Rytm part.

### Upgrading

1. Download `sidecar-0.6.2.scu`.
2. In the Sidecar's web page open **Settings > Update** and pick the file.
3. Keep the Sidecar switched on and wait for the trial boot: after about 30 seconds the page says the update is permanent.

If the Sidecar does not come back, power it off and on: it runs your old version again. If the screens report an SD card error, see [No start after an SD card error](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) first. Your projects, samples, `/Plugins` and settings stay. **From 0.5.x:** update the Pi to 0.6.2 directly, then flash the Rytm's 0.6.0 ([Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/)).

### Known issues (still open)

- **The web page can be gone from the USB-C cable after a restart** (seen with the computer's screen locked). Unlock the computer and restart the Sidecar once more. This is old (0.6.1 has it too) and gets fixed in 0.7.0.
- **The Sidecar can keep the previous machine:** as in [Sidecar 0.6.1](#sidecar-061). Hit the track's pad once.
- The known issues of [Sidecar 0.6.0](#sidecar-060) are unchanged.

## Sidecar 0.6.1

**A small Pi-only fix release after 0.6.0, first of all for everyone who plays the Sidecar from a MIDI keyboard. The Rytm needs no flash: the Rytm firmware stays 0.6.0, and Pi 0.6.1 with Rytm 0.6.0 is the pair that belongs together.** The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. If you use a keyboard on the Sidecar, or OSC with an address you typed in yourself, please update. For everyone else nothing changes in how it plays.

### Fixed in 0.6.1

- **A MIDI keyboard on the Sidecar plays and records on every poly track.** Since keyboard support came in 0.3.0 there were two holes:
  - On a poly track with **JUNO, PLAITS, DAISYSP, DSP SAMPLE, MD, SAMPLER or a user machine** (U1 to U5) the keys were silent, a held trig stayed empty, and RECORD + PLAY recorded nothing. No setting helped; only the pads worked.
  - On the **other machines** (6-OP FM, MULTISAMPLE, WAVETABLE, GRANULAR, CHOP) RECORD + PLAY could record nothing with KEYBOARD ROUTE on SELECTED, the default. The Sidecar only knew the selected track while the Rytm showed the SRC page or was in step recording; otherwise it had to guess it from the Rytm's answer, and with the Rytm's RECEIVE NOTES off no answer came.

  Now the keyboard follows the track you select on the Rytm, whatever page it shows, and the Sidecar plays and records the notes itself. The Rytm's MIDI settings no longer matter for this. (in testing)

  Tried on a Pi 5 with a real Rytm (on a test build of its firmware), with the notes sent from a computer: poly tracks with JUNO and PLAITS, into a held trig (chords too), RECORD + PLAY, a key held at STOP and at a track change, and ten keys at once. **Not tried yet: a real keyboard in the Pi's USB-A port.** 6-OP FM, DAISYSP, DSP SAMPLE and MD were checked in our tests only; SAMPLER and the user machines use the same code.
- **An OSC target that is not on the network no longer restarts the Sidecar.** This only concerns you if you switched OSC on **and** typed in a fixed target address (`osc=target:...`). OSC is off by default. If that address was not on the network the Sidecar was on, and that network had no router (the USB-C cable, or a fixed address), the Sidecar stopped and restarted, and again at every start. Now nothing is sent until the address can be reached. (in testing)
- **A power cut while saving:** if the power went off at the very moment the Sidecar was saving or finishing an update, a file could be lost at the next start. This was rare.
- **An import that was interrupted:** the Sidecar finishes it at the next start and no longer deletes files you saved in the meantime. Files that were in its way are kept in the folder `/Bundles/kept-1` (`kept-2` and so on) on the card, or in the project trash.
- **OSC: the Rytm's own tracks** now show up on the right track when you changed the track channels in the Rytm's MIDI settings. Each track still needs SEND MIDI, a switch per track and per pattern (FUNC + TRIG). (in testing)
- **PERF locks on the send effects** no longer stay off after a USB hiccup at the start. They need 0.6.0 or newer on **both** the Rytm and the Pi: "NO PERF LOCK HERE" on an effect's own knobs usually means the Pi is older. A PERF lock on SEND FX 1's FREQ was tried on a unit; the USB hiccup itself only in our tests.
- **The web page's commands refuse other sites' names.** Over the USB-C cable the page asks for no pairing code, so a harmful web site open on the same computer could have sent the Sidecar a command by a trick with its own name. Open the page as before: `http://sidecar.local` or the Sidecar's address. A name of your own for it (from your router, such as `sidecar.lan`) no longer works over the cable.

### Record with a keyboard, step by step

1. Plug a USB MIDI keyboard into one of the Pi's USB-A ports. SIDECAR MENU > MIDI shows its name. Leave KEYBOARD ROUTE on SELECTED.
2. Select a poly track on the Rytm. The keys play it.
3. **Into a step:** hold the trig and play. The step takes every note you play, a chord too.
4. **Live:** press RECORD + PLAY and play.
5. **Chords live:** switch **CHORD REC** on first (the track's POLY CONFIG page, knob H). It is off by default, and then live recording keeps one note at a time: of a chord only the last note stays.

### Good to know

- A keyboard that comes in through the **computer** plays by MIDI channel: channel 1 is BD, 2 is SD, and so on. To play the selected track, send on the auto channel (14 unless you changed it).
- On JUNO, PLAITS, DAISYSP, DSP SAMPLE, MD and the user machines a key you still hold ends when you press STOP or mute the track. On 6-OP FM and MULTISAMPLE it sounds until you let go, as before.
- On those same machines the keys use the track's POLY CONFIG (VOICES, UNISON), so a big chord can take voices from the pattern's own notes.
- On a track that is **not** a poly track, with an analog sound or JUNO, PLAITS, DAISYSP and the like, the Rytm still plays the keyboard's notes. For those the Rytm needs RECEIVE NOTES on, INPUT FROM with USB, and the same auto channel as the Sidecar. The manual asked for this on JUNO, PLAITS and DAISYSP always; on a poly track it is no longer needed.
- With the Rytm's **FX track** selected, the keys play the last sound track you had selected.
- A keyboard in the **Rytm's own MIDI IN** still cannot record on a poly track. Plug it into the Sidecar.
- **If your Sidecar restarts over and over now because of an OSC target,** it cannot take the update. Take out the card, add `osc=0` (with a space before it) at the end of the one line in `cmdline.txt`, start, and update. Then set the target again or leave it off, and take `osc=0` out.
- Everything new in 0.6.0 (FX OFFLOAD, LFO 2 and the rest) is as it was: see [Sidecar 0.6.0](#sidecar-060).

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.6.1.scu` (SHA-256 `269c198b5b17262f93b5244c4217ac09c9c82a25abbe18d72594df7a973700ec`, 12,739,877 bytes), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0 or later |
| Rytm firmware, OS 1.74 only (unchanged) | the build `rel0-6-0-os1.74` in the [web flasher](https://trigcondition.github.io/sidecar-expander/patcher/). If you run it already, there is nothing to do |
| Build and checksums | `BUILD-INFO-pi.txt` and `SHA256SUMS` on the release page |
| A new card | the [SD card image of 0.6.0](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.0), then the update file above. There are no 0.6.1 card images; the plugins, the starter content and the user manual (PDF) are 0.6.0's, unchanged |

Download: the [sidecar-firmware 0.6.1 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.1). There is no 0.6.1 release of the Rytm part.

### Upgrading

1. Download `sidecar-0.6.1.scu`.
2. In the Sidecar's web page open **Settings > Update** and pick the file.
3. Keep the Sidecar switched on and wait for the trial boot: after about 20 seconds the page says the update is permanent.

If the Sidecar does not come back, power it off and on: it runs your old version again. Your projects, samples, `/Plugins` and settings stay. **From 0.5.x:** update the Pi to 0.6.1 directly, then flash the Rytm's 0.6.0 ([Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/)).

### Known issues (still open)

- **The Sidecar can keep the previous machine** after you change the machine or the kit, on a poly track or a track with SYN off that has not played its own sound since the start. Hit the track's pad once. With SYN off the pad does not help: switch SYN on, then hit the pad. This is old (since 0.5.0) and gets fixed in 0.7.0.
- The known issues of [Sidecar 0.6.0](#sidecar-060) are unchanged.

## Sidecar 0.6.0

**A leaner Rytm, FX OFFLOAD and a second LFO.** Sidecar 0.6.0 is a Pi and Rytm release, and the first one that takes work off the Rytm: the Pi can play the Rytm's own delay and reverb. The Pi update comes first; the Rytm part (two files, a flash) completes it. Update **both**. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. **The looper is still not in it.** The release before it is 0.5.3.

### What's new on the Pi

- **[FX OFFLOAD](https://trigcondition.github.io/sidecar-expander/using/fx-offload/) is on by default** for a project that has never answered, when the Rytm can take it. The first time, the Rytm's PROJECT page opens by itself with a notice: YES keeps it, NO goes back to the Rytm's own effects. The answer is saved with the project. The switch changes only while the Rytm is stopped. (hardware) Tried on a unit (a Pi 5 with the final Rytm image): the default and the notice, a restart of the Rytm, pulling the Rytm's cable (the Rytm's own effects came back after 10 to 12 seconds, with no thump), delay and reverb knobs turned while the Rytm was stopped, and kit loads. The heaviest project we have ran without a dropout. Not checked on this image: the reverb decay set by a CC after a kit load.
- **LFO 2** is the Rytm's second LFO per track, on the LFO key: press LFO to step from the Rytm's LFO to LFO 2, SIDECAR LFO 1 and SIDECAR LFO 2 ([The LFO key's pages](https://trigcondition.github.io/sidecar-expander/using/lfo/#the-lfo-keys-pages)). It runs only while FX OFFLOAD is on. The web page, the PROJECT notice and the black box now say which rows run. **A kit takes LFO 2 rows only from its own file**, not from the project's default LFO file: a kit that has none of its own no longer plays rows that were only set on the default. (in testing)
- **Slower knobs on the Sidecar's pages:** a number knob moves a unit for every three counts, as on the Rytm's own pages ([Slower knobs](https://trigcondition.github.io/sidecar-expander/using/rytm-side/#slower-knobs-on-the-sidecars-pages)).
- **The Rytm's pattern in the bottom bar** (A01 to H16), at the right.
- **The XY page takes two fingers** (one on the pad, one on HOLD, SETUP or a slider), and its pad starts a little lower ([The XY page](https://trigcondition.github.io/sidecar-expander/using/touchscreen/#the-xy-page-two-fingers)). Not tried on a unit.
- **[Rytm load](https://trigcondition.github.io/sidecar-expander/using/web-ui/#rytm-load)** on the web page: the Rytm's mean and longest audio block, and the longest gap, with a button to copy the numbers for a report. Off until you switch it on.
- **The Sidecar LFOs take the track's own targets** by default, with LINK for all of them, and a FADE knob ([LFOs](https://trigcondition.github.io/sidecar-expander/using/lfo/#own-track-and-link-060)).
- **A spectrum view** on the touchscreen: VOICE > Scope > View swaps the waveform for a spectrum, with BARS or LINE, a peak trace, FREEZE, a touch to read a frequency and a SLOPE. It needs the Rytm's Overbridge audio ([The spectrum](https://trigcondition.github.io/sidecar-expander/using/touchscreen/#the-spectrum-voice--scope--view)). (in testing)
- **The OFFLOAD tab and the FX badge.** The badge at the top of the screen says **FX: SC** or **FX: RYTM**. Tap it and switch FX OFFLOAD on the OFFLOAD tab ([The OFFLOAD tab](https://trigcondition.github.io/sidecar-expander/using/touchscreen/#the-offload-tab-and-the-fx-badge)). SAMPLE OFFLOAD is on the tab but not available. (in testing)
- **More headroom for the effects return.** The Pi plays the Rytm's delay and reverb back with 12 dB more headroom, so loud effects clip less. Automatic, except in USB mode OVERBRIDGE (mirror), where the stock level stays. The switch fades so it does not click ([More headroom](https://trigcondition.github.io/sidecar-expander/using/fx-offload/#more-headroom-for-the-effects-return)). (in testing)
- **Paired tracks use their own sends.** RS/CP, MT/HT, CH/OH and CY/CB share one voice. Every hit using its own track's sends and pan needs the Rytm firmware 0.6.0 and the Pi 0.6.0. With an older Rytm firmware the pair sends at the louder of its two tracks; a muted track, or one silenced by a solo, does not count ([Paired tracks](https://trigcondition.github.io/sidecar-expander/using/fx-offload/#paired-tracks)). (in testing)
- **Fixed: the SEQ page closing at the start of a pattern.**
- **BANK menu copy, paste and clear of another pattern** follow on that pattern's saved steps without touching the pattern you are in; the Rytm firmware 0.6.0 names the cleared pattern and reports up to 16 targets of one paste ([BANK menu edits](https://trigcondition.github.io/sidecar-expander/using/sequencer/#bank-menu-copy-paste-and-clear-another-pattern)). There is no undo for them. (hardware) Copy, paste and clear of a pattern with poly tracks were tried on a unit (the keys are held for about a second).
- **Loading samples while you play** no longer makes every voice drop out: the streamed voices of DSP SAMPLE and SAMPLER never read the card on the core that renders the sound. A first hit whose sample takes more than 250 ms to come from the card is skipped, and a hit on an empty pool slot plays nothing ([Loading samples while you play](https://trigcondition.github.io/sidecar-expander/using/pools/#loading-samples-while-you-play)). MULTISAMPLE is unchanged. (hardware) On a unit, 93 samples were added to the pool during play, with a different sample locked on every step: no dropout.
- **Edits are refused while a project loads,** or while the PROJECT page asks a question, so they cannot land in the old project. This holds for the poly tracks and for the LFOs, the inserts, the morph scenes, the XY pad and the offload switches. The Rytm's screen says why, on the page you are on: `PROJECT LOADING`, `ANSWER THE PROJECT PAGE` or `PROJECT CHANGING: TRY AGAIN`. A knob you turned goes back to its saved value a moment after you let go ([While a project loads](https://trigcondition.github.io/sidecar-expander/using/projects-bundles/#while-a-project-loads)). (in testing)
- **Fixed: settings saved into the wrong project, or lost.** SAVE AS, a first save and a rename now take the morph scenes, the XY pad and the offload switches along, as they already did the LFOs and inserts. A JUNO / FM list or a user slot edited while the files move is saved in the project's new place. An edit made right after the boot, before the project's settings were read, no longer replaces them with a file that holds only that edit. Samples and instruments asked for just before a project change go into the project you asked in. Patterns edited on a new card before the first project is named are kept for it. Arming the song recorder and then loading another project ends the arm (`another project: ARM again`) instead of recording into the other project. Found and fixed in tests on the Mac, not tried on a unit. (in testing)
- **Fixed: another Rytm's slot list moved projects to the trash.** A slot that the Rytm's list showed as empty, while the card had a project for it, was taken as deleted while the Sidecar was away, and its files went to the trash at every connect. The files stay now. A new project in that slot still asks KEEP or TRASH when its name differs. One SD card for each Rytm is still the rule (see the known issues). (in testing)
- **The PROJECT page's question no longer holds up the next project.** A question about a slot's new name used to hold every later project switch for up to 2 minutes. When the Rytm goes to another slot the question is dropped, and it asks again on that slot's next visit. Restoring from a full trash (64 entries) no longer loses the entry it restores. (in testing)
- **The web page names the tracks in the right order.** The Mix, Sidechain, Voices and sampler lists stand in the Rytm's track order (BD, SD, RS/CP, BT, LT, MT/HT, CH/OH, CY/CB) with the track name as the heading; the voice numbers (V1 to V8) are no longer shown there. The Voices page's track buttons, Home's track list and the sidechain sources follow the Rytm's twelve tracks (BD, SD, RS, CP, BT, LT, MT, HT, CH, OH, CY, CB). Before, some strips carried the name of another track. With a stock Elektron box plugged in beside the Rytm, the page also keeps the Rytm's sections: it follows the box the Sidecar serves, not the first one plugged in ([The web page](https://trigcondition.github.io/sidecar-expander/using/web-ui/)). Not tried on a unit.
- **Fixed: PLAITS WAVETABLE going silent on high notes.** The voice was muted on high notes when MORPH or TIMBRE sat near the top and HARMONICS around 0.57 to 0.71. It plays now.
- **Fixed: the Pi restarting after many Rytm USB disconnects** after about 70 to 135 disconnects on a Pi 5; a Pi 4 should get there sooner (calculated, not measured). Fixed, and tested on a Pi 5 with 1200 automatic disconnects, and by hand with cable pulls on a Pi 4 (10) and a Pi 5 (13): no restart, no underruns, the USB requests in use stayed the same. If the Rytm keeps disconnecting, see [The Rytm keeps disconnecting](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#the-rytm-keeps-disconnecting): in the case we could trace, it was a ground problem.
- **Fixed: a 4 GB Raspberry Pi 5 that restarted by itself** on the test builds of this release. The fix is in the Pi's memory set-up. It ran 2 hours 10 minutes without a restart in a test on a test build, and a tester's first session on an earlier 0.6.0 build with the fix ended without a restart. That is one session on a second 4 GB unit, so please tell us if yours still restarts.

### The Rytm part (the Rytm firmware 0.6.0, OS 1.74 only)

The Rytm firmware 0.6.0 is 0.5.3 on a leaner base, plus:

- **A fix for the Rytm's MIDI OUT code** (OS 1.74): [see below](#the-midi-out-fault-and-its-fix). (in testing) Tried on a unit: about 27 double STOPs with OUTPUT TO on MIDI + USB and both sends on, no freeze. The fault is rare (about 1 in 1,000 double STOPs in the emulator before the fix), so this shows no harm, not proof.
- **A leaner Rytm:** the mods sit on elekloader's core 0.23, the per-block work is trimmed (parameters at rest, silent voices and idle sample and FX stages skip their work), and the Rytm can measure its own load for the Sidecar. The load meter and an optional instruction-cache lock are off after every boot and switched on only by the Sidecar. In our emulator tests a busy project takes no more of the Rytm than on 0.5.3.
- **The Rytm side of FX OFFLOAD:** the Rytm's own delay and reverb stop and the Pi's return comes in on the USB line. It is off after every boot, switches only while the Rytm is stopped, and the Rytm takes its effects back by itself about ten seconds after the Sidecar stops asking. When the Rytm's own effects come back they stay muted for 2 to 4 seconds, and a tail that was ringing when they stopped can sound once after that. A Rytm without a Sidecar behaves as stock.
- **A second LFO per track** (LFO 2) with its own page.
- **SEND FX 1 and 2 lock on their own:** SFX1 and SFX2 are separate lockable fields (a lock on one no longer locks the other), and old projects convert when they load. The SEND FX pages show full parameter names. **Scene locks on SFX1, SFX2 and the FX track's P2..P5 now play**, with the lock box and value drawn as for a stock parameter ([Locks on the SEND FX values](https://trigcondition.github.io/sidecar-expander/using/rytm-side/#locks-on-the-send-fx-values)). TYPE, ROUT, BASE and WIDTH take no scene, PERF or trig lock. (in testing) (emulator only)
- **PERF on SFX1, SFX2 and SEND FX P2..P5**, just like scenes: the pads, QUICK PERF and a MIDI controller move them, and the last macro you touch wins. Depths on SFX1 and SFX2 that a 0.6.0 test version saved never played; they play now. A kit sent as a SysEx dump leaves these depths out: save the project to keep them ([Locks on the SEND FX values](https://trigcondition.github.io/sidecar-expander/using/rytm-side/#locks-on-the-send-fx-values)). (in testing) (emulator only, except that removing a PERF depth by pushing the knob was tried on a unit: (hardware))
- **A refused lock says so:** `NO PERF LOCK HERE` and `NO SCENE LOCK HERE` where a lock cannot be made (TYPE, ROUT, BASE, WIDTH), and `PAGE 2+: NO LOCKS`, because pages 2 and 3 of a plugin effect take no scene, trig lock or LFO. (in testing) (emulator only)
- **The Rytm's lights and keys on the SEQ page:** the next pattern is right after a chain; BANK and the other stock selections (SCALE, TRIG MUTE, ACCENT, SWING, SLIDE, QPER, the sound browser) show the Rytm's own trig lights; the four PAGE lights and TRIG show the right state; **NO leaves step recording** when it closes the SEQ page ([The Rytm's lights and keys](https://trigcondition.github.io/sidecar-expander/using/rytm-side/#the-rytms-lights-and-keys-on-the-seq-page)). (in testing) (emulator only; the lights are still to be seen on a unit)
- **Every hit of a paired track uses its own sends:** the Rytm tells the Pi which track of a pair played (the Pi's side is above). (in testing) (emulator only)
- **Fixed: page lights staying lit after you leave a poly track.** After a poly track the SMPL, FLTR, AMP and LFO key lights could keep the Sidecar's page colours until you pressed a key. The Rytm now hands the lights back twice. We could not make the fault happen in the emulator, so this is a likely cause and the fix is tested in the emulator only: please tell us if the lights still stick.
- **A stuck screen now names its place.** If the Rytm's screen stops, the Sidecar's log has a `FREEZE PROBE` line with where the Rytm's screen task is and who called it. Save the log at once ([Troubleshooting](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/)).
- Everything from 0.5.3 carries over: the heavy-project lag fix, the quiet until a Sidecar says hello, the guard on the stock USB queue.

### The MIDI OUT fault and its fix

On OS 1.74 the Rytm's own code for the MIDI OUT socket (DIN) can lose messages and, rarely, stop the screen and the keys at a double STOP. It needs OUTPUT TO set to MIDI (MIDI or MIDI + USB), with CLOCK SEND and TRANSPORT SEND on. It is a rare timing case in code that works for nearly everyone, and it is easy to miss in normal use. **0.6.0 fixes it**, with a small change to that code.

What we know, and how sure we are:

- **On one unit** the Rytm's screen and keys stopped once at a STOP, while a heavy project's samples were still loading, with these settings on. The Pi's log showed that the Rytm's screen task was still running, and that the sound and the USB link went on.
- **In our emulator** the same code, with a MIDI OUT that runs at the real wire speed, loses messages in many double STOPs at some processor speeds, and stops the screen the same way in about 1 double STOP in 1,000. With the fix, more than 2,000 double STOPs lost no message and did not stop.
- **In Elektron's own OS 1.74** we saw the lost messages in the emulator too. We did not see a full freeze there (none in about 1,050 double STOPs), which is too few to tell the two apart.
- **That this fault was the freeze on the unit is inferred.** We have not seen it on the unit. The fix was tried there with about 27 double STOPs (OUTPUT TO on MIDI + USB, both sends on) and no freeze; because the fault is so rare, that shows no harm, not proof. If the Rytm still stops, leave it on and send the black box: 0.6.0 can name the place it stopped.

**On older versions** (0.5.3, earlier 0.6.0 test builds, and Elektron's own OS): if you do not use the MIDI OUT socket, set OUTPUT TO to USB. That avoids it.

### Good to know

- **Back up every project before flashing.** **Going back to an older OS loses what you made with 0.6.0 on the Sidecar's own parameters:** scene locks and PERF depths on SFX1, SFX2 and SEND FX P2..P5 are lost in whatever an older OS saves. Loading alone is safe. (Tested in the emulator with saved data.)
- **Update both.** Pi 0.6.0 with Rytm 0.6.0 is the tested pair. The Pi 0.6.0 works with a Rytm that still has older firmware, without FX OFFLOAD (the Rytm page says NEEDS A NEWER RYTM BUILD), LFO 2 and the load meter. A Rytm 0.6.0 on an older Pi was not tested.
- **FX OFFLOAD is on for new projects.** If you would rather keep the Rytm's own effects, answer NO to the notice, or switch it off on the PROJECT page.
- **Not in 0.6.0:** the Pi playing the Rytm's samples (sample offload; the OFFLOAD tab shows it greyed out), LFOs on the Rytm's own sound parameters and Sidecar dials that look like stock dials. They are on the [roadmap](https://trigcondition.github.io/sidecar-expander/roadmap/).
- **Tried on a unit** (2026-12-23, a Pi 5 with the final Rytm image): FX OFFLOAD (the default and its notice, a restart of the Rytm, pulling its cable, knobs turned while stopped, kit loads; the heaviest project without a dropout), the slower knobs (on a release candidate), removing a PERF depth by pushing the knob, BANK menu copy, paste and clear of a pattern with poly tracks, and adding samples to the pool during play (93 samples, a different sample locked on every step: no dropout). Double STOPs with MIDI OUT: about 27, no freeze; that is too few to prove the fix (see above). **Not tried on a unit:** the XY page's second finger, LFO 2, paired tracks with their own sends, the spectrum view, the OFFLOAD tab, the extra headroom, the scene locks and PERF on the SEND FX values apart from the removal above, the Rytm's lights and NO key, the poly lights fix and the web page's new track order, and the reverb decay set by a CC after a kit load. The final Rytm image passed our emulator suites (25 suites on a second machine and 10 here, with the known failures only) and the flash rehearsals, 9 of 9 checks each time: from Elektron's own OS, from 0.5.3 and from the earlier 0.6.0 test image to the new one, and from the new one back to Elektron's OS and to the earlier test image. It runs on one unit, with a Pi 5.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.6.0.scu` (SHA-256 `4e02ec1b5ba1701296bafa7717bfe8139f048d7dd9dc06f753d58159a7241e0c`, 12705445 bytes), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0 or later |
| SD card images, card files, release zip | `sidecar-0.6.0-sd-800x480.img.zip` (`09342ef2...e27592`) and `sidecar-0.6.0-sd-1024x600.img.zip` (`a1619ea5...18333c`), each with its `.sha256`; the release zip `sidecar-0.6.0.zip` (`5d7d7403...681b60`); the starter zip `sidecar-0.6.0-starter.zip` (`1262cc67...4fd071`); the card files `sidecar-pi-sd-0.6.0-78a13bd-800x480.zip` (`d93d7892...c6304c`) and `sidecar-pi-sd-0.6.0-78a13bd-1024x600.zip` (`06a516b9...c74112`), each with its `.sha256`; `sidecar-pi-plugins-0.6.0.zip` (`d28a31ca...ae6413`) and `sidecar-content-0.6.0.zip` (`cd7665f4...991753`). Built from Pi commit 78a13bd |
| Rytm firmware, OS 1.74 only | the build `rel0-6-0-os1.74` in the [web flasher](https://trigcondition.github.io/sidecar-expander/patcher/) (the file it builds, version 1.74: `fc82626a0544a685c56b8742d8a3a5b4afde6ca77a91bc3cfda6d8f9ce9082da`; if yours differs, do not flash it) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the [sidecar-firmware 0.6.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.0) and the [sidecar-mods 0.6.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.6.0). We ship no OS file: you build it from your own stock OS.

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

1. **The Pi first.** Download `sidecar-0.6.0.scu`. In the Sidecar's web page open **Settings > Update**, pick the file, and wait for the trial boot (about 20 seconds until it says the update is permanent). If the Sidecar does not come back, power it off and on: it runs the old version again.
2. **Then the Rytm.** Back up your projects. Open the [web flasher](https://trigcondition.github.io/sidecar-expander/patcher/), choose the build `rel0-6-0-os1.74`, drop in your own stock OS 1.74 and send the result to the Rytm ([Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share the file you build: it holds Elektron's firmware.

### Known issues (still open)

- **One SD card for each Rytm.** The Sidecar cannot tell two Rytms apart yet: a project in the same slot on another Rytm uses the same Sidecar data.
- The looper is not in this release (no LOOP page; a `loop.txt` on the card is left alone). The LFO and MIDI-learn target lists still show LOOP:BAL and LOOP:LEV: they do nothing.
- After a rollback to an older Sidecar build the LFOs show OFF (going back to 0.5.0 brings them back).
- The CHOP editor's audition ignores GATE (trigs and pads obey it).
- SONG Restore still uses the old write: a fill that a SONG Restore removed comes back after a power-off.
- The Pi's own touchscreen on an A4 still shows Rytm pages ([Analog Four](https://trigcondition.github.io/sidecar-expander/getting-started/analog-four/)).
- The FX OFFLOAD notice opens the PROJECT page by itself when a project loads; if the Rytm's remote page is not live then, the question waits on the PROJECT page.
- When the Sidecar's sample memory is full, the first hit of a sample that is not in memory yet can come a few milliseconds late, together with the other trigs of that moment; with thousands of very short samples loaded it can be more. (estimated, not measured on a unit)
- **A project replaced while the USB cable was out is not noticed** if the Sidecar stays on (read in the code, not tested). If the Rytm's slot is deleted and another project saved there while the cable is out, the old project's settings play in the new one and edits are saved into the old project's files. Restarting the Sidecar, or loading another slot and then this one, makes it ask.
- **A new project in the slot you have open can get the old one's sample lists.** This happens after INIT NEW or PASTE on the slot that is loaded, or after NO to the KEEP / TRASH question, when you then load that slot. Load another project first, or restart the Sidecar, and it does not happen. The old project's lists are in the Sidecar's trash.
- **Two projects that use the same sample in CHOP share its slices.** An edit in one shows in the other.
- **A name that begins like ours is taken for the same project.** The card has `DRUM KIT 2` in a slot and the Rytm's list says `DRUM KIT` there: the Sidecar keeps its files without asking. After a rename on the Rytm this is right; with another Rytm, or another project saved in that slot while the Sidecar was away, it is wrong.
- **CREATE NEW, then LOAD another project without saving,** can leave the new project's label wrong until the next switch. Nothing is lost.

## Sidecar 0.5.3

**The fixes release after 0.5.2: heavy projects lag less, a quiet Rytm until a Sidecar speaks, project switches without the long question, send FX kept after a Pi reboot and PRE send FX in phase.** The Pi update comes first and works on its own; the Rytm part (two files, a flash) completes it. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. **The looper is still not in 0.5.3:** it is switched off in this build and comes back redesigned in a later release.

### What's new

- **Heavy projects lag less** (the Rytm side, [issue #64](https://github.com/trigcondition/sidecar-expander/issues/64)): the Rytm's mod does much less in its audio-block hooks when nothing is wanted of them, the stock sample player skips silent voices, and the send FX report compares only the tracks that changed. A heavy project loads faster and is more responsive while it plays. This needs the 0.5.3 Rytm files.
- **Quiet until a Sidecar says hello:** a Rytm with the 0.5.3 mod sends nothing after its first hellos until a host speaks, and stops waiting on a Pi that is gone. The Pi asks for the hello again when the Rytm's link comes up and none was heard (three tries from each link-up), and it remembers the hello per link.
- **Project switch without the 2-minute question:** switching projects on the Rytm no longer makes the Pi ask its keep / trash question because of the Rytm's project name (a stale tail, or two names swapped by the load); the slot list's names settle that. It still asks when a different project was saved over a slot while the Sidecar was away. The new project's prints and trig tags are no longer applied under the old project's key while a switch waits.
- **Send FX are kept after a Pi-only reboot:** a project with no effects file of its own now writes the user send FX it inherits under its own key, so after a reboot of the Pi alone they are not MISSING and are offered on the Rytm again.
- **PRE send FX return in phase:** the Rytm mixes its USB pair 2/3 with a negative coefficient, so what the Pi sent there reached the main outs inverted. It is now negated once, only for the Rytm.

### The Rytm part (the Rytm firmware 0.5.3, OS 1.74 only)

The Rytm firmware 0.5.3 is 0.5.2 plus:

- **The lag fix for heavy projects:** four per-block hooks skip their work when nothing is wanted of them, the stock sample player skips silent voices, and the send FX report compares only the tracks that changed.
- **Quiet until a Sidecar says hello:** after its first hellos the Rytm sends nothing until a host speaks, and it stops waiting on a Pi that is gone.
- **A guard on the stock USB queue:** a race in the Rytm's own USB queue when the link drops during traffic can no longer fault the Rytm.

**Flash the Rytm's 0.5.3 files too.** Pi 0.5.3 with Rytm 0.5.3 is the tested pair. The Pi 0.5.3 is built to keep working with a Rytm still on 0.5.2 (the Pi asks for the hello again and a 0.5.2 Rytm answers), but that pair was not tested on hardware. The lag fix and the quiet need the 0.5.3 Rytm files.

### Good to know

- **The PRE fix changes the sound** of a Sidecar send FX routed PRE and of the computer's audio outputs 2/3 (the Analog Four follow too): they are no longer polarity-inverted against the Rytm, so they add to the Rytm's own sound and to a POST send FX differently from 0.5.2. POST (outputs 0/1) and the Rytm's own sound are unchanged. A project that you balanced by ear against the old sound may need a fresh listen.
- **The looper is still not in 0.5.3** (no LOOP page, nothing recorded or played; a `loop.txt` on the card is left alone). The LFO and MIDI-learn target lists still show LOOP:BAL and LOOP:LEV: they do nothing.
- **No "Install it anyway":** 0.5.3 has a three-number version, so the update offers itself on every earlier 0.5.x.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.5.3.scu` (SHA-256 `7d2d8ec7...239b46`), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0, 0.5.1, 0.5.1.1, 0.5.1.2 or 0.5.2 |
| SD card image (new card) | `sidecar-0.5.3-sd-800x480.img.zip` (`4e5ca1e5...56ea02`) and `sidecar-0.5.3-sd-1024x600.img.zip` (`4f2d0147...489460`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Release zip | `sidecar-0.5.3.zip` (`72d05403...b49339`): both images, the card files for both sizes, the two Rytm `.elemod` files, a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.3-4bebb76-800x480.zip` (`a9c07cca...3c6da6`) and `sidecar-pi-sd-0.5.3-4bebb76-1024x600.zip` (`10fcd1d6...ac0b76`), each with its `.sha256`, or the starter zip `sidecar-0.5.3-starter.zip` (`dcc80fb0...5b8346`); `BUILD-INFO-pi.txt` names the commit and both kernels |
| User machines (Pi) | `sidecar-pi-plugins-0.5.3.zip` (`43e91a94...067901`): the user machines and effects |
| Starter content | `sidecar-content-0.5.3.zip` (`f65dbd0c...e5e017`) |
| Rytm firmware, OS 1.74 only | `rytm-sidecar-0.5.3-os1.74.elemod` (SHA-256 `283261f853637d72621469d1331d03808e73595482a68602d1442649f7210537`) with `core-0.1-os1.74.elemod` (unchanged, SHA-256 `89c00065e8f83ce839978c45a32200e09879682b8b95cbff0bdb71ca09dc3c8a`), or the build `rel0-5-3-os1.74` in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/) (the file it builds, version 1.74: `13d04dfb1bdb460ea1bb29365e1cf13b9fe908219a9b33d1ae48e7dfdb23f4b7`; if yours differs, do not flash it) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.5.3 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.3) (the Pi side, the images, the release zip) and the [sidecar-mods 0.5.3 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.3) (the two Rytm `.elemod` files). We ship no OS file: you build it from your own stock OS.

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

**The Pi first (from 0.5.2, 0.5.1.2, 0.5.1.1, 0.5.1 or 0.5.0), three steps:**

1. Download `sidecar-0.5.3.scu`.
2. Open the Sidecar's web page: **Settings > Update**, pick the file. The update offers itself without the "Install it anyway" box.
3. Wait for the trial boot: the page follows it, and after about 20 seconds it says the update is permanent (nothing to confirm).

If the Sidecar does not come back, power it off and on: it runs your old version again. Your projects, samples, `/Plugins` and settings stay.

**Then the Rytm: two files, a flash.** Back up your projects first (never flash without a backup). Use the browser patcher build `rel0-5-3-os1.74` with your own stock OS 1.74 ([Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)), or add both files in the web flasher. Never share the file you build: it holds Elektron's firmware.

**From 0.4.x:** flash the Rytm firmware 0.5.3 (OS 1.74), then copy the 0.5.3 card files over the card, or write the 0.5.3 SD card image to a new card, as for 0.5.0.

**New card: the easy way.** Write `sidecar-0.5.3-sd-800x480.img.zip` (an 800x480 HDMI display, a DSI display or none) or `sidecar-0.5.3-sd-1024x600.img.zip` (a 1024x600 HDMI display) to a microSD card of 4 GB or more with Raspberry Pi Imager or balenaEtcher, without unzipping. One card boots the Pi 4B and the Pi 5 ([Set up Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/setup/)). A new card needs the Rytm files above to get everything.

### Known issues (still open)

- After a rollback to an older Sidecar build the LFOs show OFF (going back to 0.5.0 brings them back).
- The CHOP editor's audition ignores GATE (trigs and pads obey it).
- SONG Restore still uses the old write: a fill that a SONG Restore removed comes back after a power-off.

## Sidecar 0.5.2

**The feature release after 0.5.1.2: MORPH, the sidechain, WAVETABLE v2 and more.** The Pi update comes first and works on its own; the Rytm part (two files, a flash) completes it. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. **The looper is not in 0.5.2:** it is switched off in this build and comes back redesigned in a later release.

### What's new

- **[MORPH](https://trigcondition.github.io/sidecar-expander/using/morph/):** scenes A and B and the fader that morphs between them, from the QUICK PERF pot, the XY pad, the MIDI page's learn rows or the MORPH page (the Rytm, the touchscreen and the web page). A scene holds up to 64 locks; there are 12 scenes for each kit.
- **SIDECHAIN** on every insert chain: PUMP from the trigs, DUCK from a source, with the key's band (KBAS, KWID) and MON to hear the key. On the Rytm: INSERT / MASTER FX, RIGHT for the EQ view, then DOWN. On the web page: Mix > Sidechain ([Insert FX](https://trigcondition.github.io/sidecar-expander/using/insert-fx/#sidechain-052)).
- **[WAVETABLE v2](https://trigcondition.github.io/sidecar-expander/using/poly-machines/#wavetable):** a second table (TBL B, POS B, MIX), nine warps, eight filter types; **MAKE WT** turns a sample region into a wavetable in [SAMPLE EDIT](https://trigcondition.github.io/sidecar-expander/using/sample-edit/#make-wt-a-sample-region-as-a-wavetable-052); table B has its own pool browser.
- **[MIDI page](https://trigcondition.github.io/sidecar-expander/using/midi-settings/):** LEARN FADER, LEARN SCENE A and LEARN SCENE B.
- **[CHORD REC](https://trigcondition.github.io/sidecar-expander/using/sequencer/#poly-config):** live recording is mono by default; a per-track setting records chords.
- **Themes:** the pixel font as an accent in the SIDECAR contrasts, and a header status strip with the Rytm's pattern and tempo.
- **Connect:** FILL (a quick UP + RIGHT) claims its keys even when the Pi missed the Rytm's hello (the 0.5.1.2 fix), and the Pi now asks the Rytm for a new hello.

### The Rytm part (the Rytm firmware 0.5.2, OS 1.74 only)

The Rytm firmware 0.5.2 is 0.5.1.1 plus the Rytm side of MORPH and a few more things:

- **MORPH on the Rytm:** the QUICK PERF pot's scene morph, and **scene edit on the Rytm's own pages**: hold PAGE + T15 / T16 and turn a knob to lock that parameter in scene A / B; **press the knob to remove that lock.** A Send FX lock that the pattern save would drop is refused with the Rytm's own `LOCK MEM FULL!` message.
- **On a Sidecar machine's SRC page** the source (the sample, table or preset knob) is **not lockable** under a side: the knob shows `NOT LOCKABLE` and opens no pool list, and FUNC + YES does nothing there while PAGE + T15 / T16 is held. The readout shows over the view.
- **Full effect names** and further SEND FX pages for a user effect's parameters.
- **WAVETABLE labels** (TBLB, POSB, MIX, FTYP) and table B's pool browser (the SMPL page's knob E).
- **Re-hello:** a Sidecar that missed the Rytm's hello can ask for a new one.

**Flash the Rytm's 0.5.2 files too.** Pi 0.5.2 with Rytm 0.5.2 is the tested pair. The Pi 0.5.2 is built to keep working with a Rytm still on 0.5.1.1 (what worked with 0.5.1.1 keeps working), but that pair was not tested on hardware. The new Rytm-side parts need the 0.5.2 files: scene edit on the Rytm's own pages (PAGE + T15 / T16 and the knob press), the Rytm-side morph, table B's pool browser, the Rytm's answer to the re-hello, and the new labels for WAVETABLE's P13..P16.

### Good to know

- **The looper is not in 0.5.2** (no LOOP page, nothing recorded or played; a `loop.txt` on the card is left alone). The LFO and MIDI-learn target lists still show LOOP:BAL and LOOP:LEV: they do nothing. The next release hides them.
- **WAVETABLE sounds different in old projects:** WARP settings above 14 map to the new warps, and chords are gone (a sound with a chord plays its root). P13..P16 are TBL B / POS B / MIX / FTYPE now, so a p-lock on them locks those. See [WAVETABLE](https://trigcondition.github.io/sidecar-expander/using/poly-machines/#wavetable).
- The sidechain's DUCK keys are band-passed now (KBAS, KWID).
- **No "Install it anyway":** 0.5.2 has a three-number version, so the update offers itself on every earlier 0.5.x.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.5.2.scu` (SHA-256 `d9a5e88e...8a0fa3`), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0, 0.5.1, 0.5.1.1 or 0.5.1.2 |
| SD card image (new card) | `sidecar-0.5.2-sd-800x480.img.zip` (`4fe9cd29...e2d4a4`) and `sidecar-0.5.2-sd-1024x600.img.zip` (`f17b6cc7...7694a4`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Release zip | `sidecar-0.5.2.zip` (`4c1d27c6...adb6f9`): both images, the card files for both sizes, the two Rytm `.elemod` files, a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.2-eb7517e-800x480.zip` (`39726f95...1da57b`) and `sidecar-pi-sd-0.5.2-eb7517e-1024x600.zip` (`1c7edf06...c837c3`), each with its `.sha256`, or the starter zip `sidecar-0.5.2-starter.zip` (`5979f83e...ce7394`); `BUILD-INFO-pi.txt` names the commit and both kernels |
| User machines (Pi) | `sidecar-pi-plugins-0.5.2.zip` (`7c35460b...a742b9`): the user machines and effects |
| Starter content | `sidecar-content-0.5.2.zip` (`634dcc01...5cf233`) |
| Rytm firmware, OS 1.74 only | `rytm-sidecar-0.5.2-os1.74.elemod` (SHA-256 `105391f18f6cd548a94d0c2ea65f3177a804f4b20ec3dfa2c7eecd0f03ad6600`) with `core-0.1-os1.74.elemod` (unchanged, SHA-256 `89c00065e8f83ce839978c45a32200e09879682b8b95cbff0bdb71ca09dc3c8a`), or the build `rel0-5-2-os1.74` in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/) (its `.syx`: `2e4ffe079b3723c26ece4406d85c8ff94045020dcaff5f99f849dd1d1b4d1966`) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.5.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.2) (the Pi side, the images, the release zip) and the [sidecar-mods 0.5.2 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.2) (the two Rytm `.elemod` files). We ship no `.syx`: you build it from your own stock OS.

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

**The Pi first (from 0.5.1.2, 0.5.1.1, 0.5.1 or 0.5.0), three steps:**

1. Download `sidecar-0.5.2.scu`.
2. Open the Sidecar's web page: **Settings > Update**, pick the file. The update offers itself without the "Install it anyway" box.
3. Wait for the trial boot: the page follows it, and after about 20 seconds it says the update is permanent (nothing to confirm).

If the Sidecar does not come back, power it off and on: it runs your old version again. Your projects, samples, `/Plugins` and settings stay.

**Then the Rytm: two files, a flash.** Back up your projects first (never flash without a backup). Add both files in the web flasher with your own stock OS 1.74: `rytm-sidecar-0.5.2-os1.74.elemod` and `core-0.1-os1.74.elemod`, or use the browser patcher build `rel0-5-2-os1.74` ([Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share the `.syx` you build: it holds Elektron's firmware.

**From 0.4.x:** flash the Rytm firmware 0.5.2 (OS 1.74), then copy the 0.5.2 card files over the card, or write the 0.5.2 SD card image to a new card, as for 0.5.0.

**New card: the easy way.** Write `sidecar-0.5.2-sd-800x480.img.zip` (an 800x480 HDMI display, a DSI display or none) or `sidecar-0.5.2-sd-1024x600.img.zip` (a 1024x600 HDMI display) to a microSD card of 4 GB or more with Raspberry Pi Imager or balenaEtcher, without unzipping. One card boots the Pi 4B and the Pi 5 ([Set up Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/setup/)). A new card needs the Rytm files above to get everything; the Pi should also run with 0.5.1.1 (untested) or 0.5.0 (untested).

### Known issues (still open)

- After a rollback to an older Sidecar build the LFOs show OFF (going back to 0.5.0 brings them back).
- The CHOP editor's audition ignores GATE (trigs and pads obey it).
- SONG Restore still uses the old write: a fill that a SONG Restore removed comes back after a power-off.

## Sidecar 0.5.1.2

**A small Pi-only fix release after 0.5.1.1: two fixes. The Rytm needs no flash: the Rytm firmware stays 0.5.1.1 (the 0.5.0 firmware works too).** The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged. Everyone on the Pi with 0.5.1.1 or an earlier 0.5.x should update.

### Fixed in 0.5.1.2

- **FILL and the keys that wait for the Rytm's hello now work when the Pi starts or updates while the Rytm is already on.** The Rytm says hello only when its USB port comes up, so a Pi that started after it never heard one, and the features that depend on it stayed off (a quick UP + RIGHT for FILL, among others). The Pi now claims FILL on the first Rytm message it hears and again about every 2 s; the first hello, if one comes, decides as before. A box other than the Rytm is not affected.
- **The CONNECTED screen no longer stays up or comes back** after the Rytm connects.
- **/status** shows `hellos` (how many hellos the Pi has heard) and `capsKnown` (whether the Pi knows the Rytm's capabilities); the log says once per link when they are unknown.

### Good to know

- **MORPH, sidechain (PUMP and DUCK), the MIDI page's learn rows and the new WAVETABLE came in 0.5.2.** 0.5.1.2 keeps the 0.5.0 WAVETABLE. (The looper did not make 0.5.2: it comes in a later release.)
- **Updating from 0.5.1 or 0.5.0:** the web page says "The versions cannot be compared" once: tick **"Install it anyway"**. From 0.5.1.1 on, updates offer themselves without the box.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.5.1.2.scu` (SHA-256 `ba9025f7...982bef`), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0, 0.5.1 or 0.5.1.1 |
| SD card image (new card) | `sidecar-0.5.1.2-sd-800x480.img.zip` (`384d685a...086699`) and `sidecar-0.5.1.2-sd-1024x600.img.zip` (`abcb1739...325b4f`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Release zip | `sidecar-0.5.1.2.zip` (`34613313...e60a96`): both images, the card files for both sizes, a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.1.2-f75a950-800x480.zip` (`ab682a0d...221168`) and `sidecar-pi-sd-0.5.1.2-f75a950-1024x600.zip` (`a046541b...aefe04`), each with its `.sha256`, or the starter zip `sidecar-0.5.1.2-starter.zip` (`5b5991b0...3f2ae5`); `BUILD-INFO-pi.txt` names the commit and both kernels |
| User machines (Pi) | `sidecar-pi-plugins-0.5.1.2.zip` (`691d02da...b08e1d`): the user machines and effects |
| Starter content | `sidecar-content-0.5.1.2.zip` (`20ffeaea...36cabb`) |
| Rytm firmware, OS 1.74 only (unchanged, optional) | the 0.5.1.1 files: `rytm-sidecar-0.5.1.1-os1.74.elemod` (SHA-256 `5edea14a5d5fd0af5b944d1f257e9b62468a23dc1f64a9d5d96756ab9926edf0`) with `core-0.1-os1.74.elemod` (SHA-256 `89c00065e8f83ce839978c45a32200e09879682b8b95cbff0bdb71ca09dc3c8a`), or the build `rel0-5-1-1-os1.74` in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.5.1.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.1.2) (the Pi side, the images, the release zip) and, for the Rytm part, the [sidecar-mods 0.5.1.1 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.1.1) (the two `.elemod` files; there is no 0.5.1.2 mods release).

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

**The Pi (from 0.5.1.1, 0.5.1 or 0.5.0), three steps:**

1. Download `sidecar-0.5.1.2.scu`.
2. Open the Sidecar's web page: **Settings > Update**, pick the file. On 0.5.1 or 0.5.0, **tick "Install it anyway" once** (a version with four numbers cannot be compared there); the file is still checked completely.
3. Wait for the trial boot: the page follows it, and after about 20 seconds it says the update is permanent (nothing to confirm).

If the Sidecar does not come back, power it off and on: it runs your old version again. Your projects, samples, `/Plugins` and settings stay.

**The Rytm: no flash.** The Rytm firmware is the one from 0.5.1.1 (or 0.5.0). If you have not flashed 0.5.1.1 yet and want its smoother Rytm, see [Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/); it is optional.

**From 0.4.x:** flash the Rytm firmware (0.5.1.1 or 0.5.0) if it is not on the Rytm yet (OS 1.74), then copy the 0.5.1.2 card files over the card, or write the 0.5.1.2 SD card image to a new card, as for 0.5.0.

### Known issues (still open)

- After a rollback to an older Sidecar build the LFOs show OFF (the older build does not read the new LFO files; going back to 0.5.0 brings them back).
- The CHOP editor's audition ignores GATE (trigs and pads obey it).
- SONG Restore still uses the old write: a fill that a SONG Restore removed comes back after a power-off.

## Sidecar 0.5.1.1

**The fixes release between 0.5.1 and 0.5.2.** It fixes a handful of bugs found since 0.5.1, adds the black box download and audio previews in the catalog, and comes with two small Rytm files for a smoother Rytm. **The Pi update is the easy part and works on its own: the Pi 0.5.1.1 also runs with the Rytm still on 0.5.0.** The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

### Good to know

- **MORPH, sidechain (PUMP and DUCK), the MIDI page's learn rows and the new WAVETABLE came in 0.5.2.** 0.5.1.1 keeps the 0.5.0 WAVETABLE. (The looper did not make 0.5.2: it comes in a later release.)
- **Versions may have a fourth number** (0.5.1 < 0.5.1.1 < 0.5.2). A Sidecar that runs 0.5.1 or 0.5.0 cannot compare such a version, so the first update to 0.5.1.1 needs **"Install it anyway"** ticked once (below). From 0.5.1.1 on, updates offer themselves without the box.

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.5.1.1.scu` (SHA-256 `a44091de...57b86a`), with its `.sha256`, for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0 or 0.5.1 |
| SD card image (new card) | `sidecar-0.5.1.1-sd-800x480.img.zip` (`4d1082d8...cbdfb2`) and `sidecar-0.5.1.1-sd-1024x600.img.zip` (`6c155970...f0d6cf`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Release zip | `sidecar-0.5.1.1.zip` (`d77db1c7...bc8fc1`): both images, the card files for both sizes, the two Rytm `.elemod` files, a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.1.1-9e80f4e-800x480.zip` (`b767fd6f...5e42fa`) and `sidecar-pi-sd-0.5.1.1-9e80f4e-1024x600.zip` (`f9f49f01...0af88a`), each with its `.sha256`, or the starter zip `sidecar-0.5.1.1-starter.zip` (`5aee3ee5...434103`); `BUILD-INFO-pi.txt` names the commit and both kernels |
| User machines (Pi) | `sidecar-pi-plugins-0.5.1.1.zip` (`479ebda2...1aee58`): the user machines and effects |
| Starter content | `sidecar-content-0.5.1.1.zip` |
| Rytm firmware, OS 1.74 only (optional) | `rytm-sidecar-0.5.1.1-os1.74.elemod` (SHA-256 `5edea14a5d5fd0af5b944d1f257e9b62468a23dc1f64a9d5d96756ab9926edf0`) with `core-0.1-os1.74.elemod` (unchanged, SHA-256 `89c00065e8f83ce839978c45a32200e09879682b8b95cbff0bdb71ca09dc3c8a`), or the build `rel0-5-1-1-os1.74` in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.5.1.1 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.1.1) (the Pi side, the images, the release zip) and the [sidecar-mods 0.5.1.1 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.1.1) (the two Rytm `.elemod` files).

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

**The Pi (from 0.5.1 or 0.5.0), three steps:**

1. Download `sidecar-0.5.1.1.scu`.
2. Open the Sidecar's web page: **Settings > Update**, pick the file. **Tick "Install it anyway" once:** a Sidecar that runs 0.5.1 or 0.5.0 cannot compare a version with four numbers ("The versions cannot be compared"); the file is still checked completely.
3. Wait for the trial boot: the page follows it, and after about 20 seconds it says the update is permanent (nothing to confirm).

If the Sidecar does not come back, power it off and on: it runs your old version again. Your projects, samples, `/Plugins` and settings stay.

**The Rytm part, when you want it (two files, a flash, OS 1.74 only):** back up your projects first (never flash without a backup), then add both files in the web flasher with your own stock OS 1.74: `rytm-sidecar-0.5.1.1-os1.74.elemod` and `core-0.1-os1.74.elemod`; or patch your stock file in the [browser patcher](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/) (build `rel0-5-1-1-os1.74`). Without it the Pi works with the Rytm firmware 0.5.0 as before, only without the four things below.

**From 0.4.x:** flash the Rytm firmware (0.5.1.1 or 0.5.0) if it is not on the Rytm yet (OS 1.74), then copy the 0.5.1.1 card files over the card, or write the 0.5.1.1 SD card image to a new card, as for 0.5.0.

### New in 0.5.1.1

**The Rytm part (optional)**

- **No stray samples under Sidecar machines.** A track on a Sidecar machine (SAMPLER, PLAITS, ...) no longer plays the Rytm sample its SMP points to.
- **Smooth scrolling in the machine list.**
- **A little CPU back** on the Rytm.
- **The SMPL key fix:** the key never shows the waveform sub-page of a Sidecar machine.

**Other**

- **Download the black box** from Settings > About: one file to send with a bug report (the pairing code, passwords and tokens are masked).
- **Audio previews in the catalog:** listen before you install (Voices > User machines; your browser streams them, the Sidecar stays offline).
- **Lag diagnostics:** a "Lag now" marker and the Rytm's report timing in the black box.
- **For plugin authors:** API 2 `pool_info` / `pool_read` now take the SAMPLES list code (`bank * 128 + row`, banks A..H) as well as bank A's slot 1..127. Slot values 128..1016 used to mean the host's internal line and now mean the list code (128 is bank B's OFF); no known plugin used them. The SDK has `rmp_pool_code` and `rmp_pool_code_of_knob`. Plugins and the catalog keep three version numbers; existing plugins load as before.

### Fixed in 0.5.1.1

- **PLAITS SPEECH** no longer drones after stop when HARM moves into a word bank.
- **UP + T5** opens the FX page (Send FX), as the sidebar's FX key does.
- **POOL** opened from a PRESET page no longer loops forever, and DONE returns to where it came from.
- **FILL** undo and the pattern writer survive the Rytm repeating its project report.
- **SPACE** has no runaway hiss before the tape has heard a signal.
- **The Rytm's machine list** no longer gets SRC frames from the remote UI while it covers the view.
- **The sample library walk** no longer writes past its table 12 folders deep.
- Loading a project no longer holds the control pass for 10 ms.

### Known issues (still open)

- After a rollback to an older Sidecar build the LFOs show OFF (the older build does not read the new LFO files; going back to 0.5.0 brings them back).
- The CHOP editor's audition ignores GATE (trigs and pads obey it).
- SONG Restore still uses the old write: a fill that a SONG Restore removed comes back after a power-off.

## Sidecar 0.5.1

**New touchscreen themes and layouts, touch controls on the Pi's screen, a catalog of community machines in the web page, the BP303 bass machine, and a fix for a USB-C cable pulled in the middle of traffic.** This is a **Pi-only update. The Rytm stays on the Rytm firmware 0.5.0: no flash.** The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

### Good to know

- **MORPH, sidechain (PUMP and DUCK), the MIDI page's learn rows and the new WAVETABLE came in 0.5.2** (the looper did not: it comes in a later release). 0.5.0 said 0.5.1; they moved. 0.5.1 keeps the 0.5.0 WAVETABLE. UP + T14 still shows "MORPH: 0.5.1" on a 0.5.0 build; on 0.5.1 it says 0.5.2. A project that uses the Sidecar's morph keeps its settings.
- **The new themes are chosen in Settings > Display (UI style).** The default stays what you know (OLED).

| Part | File |
|---|---|
| Update file (Pi 4 and Pi 5, the web app included) | `sidecar-0.5.1.scu` (SHA-256 `560d9ee4...289d02`), for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) on a Pi that runs 0.5.0 |
| SD card image (new card) | `sidecar-0.5.1-sd-800x480.img.zip` (`ca06d95b...25b59e`) and `sidecar-0.5.1-sd-1024x600.img.zip` (`31a2ea78...445ed6`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Release zip | `sidecar-0.5.1.zip` (`2969b56c...c7936d`): both images, the card files, the Rytm `.elemod` files (the 0.5.0 ones, no `.syx`), a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.1-c31b591-800x480.zip` and `sidecar-pi-sd-0.5.1-c31b591-1024x600.zip`, each with its `.sha256`, or the starter zip `sidecar-0.5.1-starter.zip`; `BUILD-INFO-pi.txt` names the commit and both kernels |
| User machines (Pi) | `sidecar-pi-plugins-0.5.1.zip`: the 0.5.0 set plus **BP303** |
| Starter content | `sidecar-content-0.5.1.zip` |
| Rytm firmware | unchanged: the 0.5.0 build (`rel0-5-0-os1.74` in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/)) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.5.1 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.1). The Rytm firmware stays the [sidecar-mods 0.5.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.0).

### Upgrading

Full steps: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

**From 0.5.0 (the easy way, three steps):**

1. Download `sidecar-0.5.1.scu`.
2. Open the Sidecar's web page: **Settings > Update**, pick the file.
3. Wait for the trial boot (the page follows it) until it says the update is done.

If the Sidecar does not come back, power it off and on: it runs 0.5.0 again. Your projects, samples, `/Plugins` and settings stay. No Rytm flash.

**From 0.4.x:** flash the Rytm firmware 0.5.0 if it is not on the Rytm yet (OS 1.74), then copy the 0.5.1 card files over the card, or write the 0.5.1 SD card image to a new card, as for 0.5.0.

### New in 0.5.1

**Themes and touch**

- **New touchscreen themes.** SIDECAR is redrawn in the layout language of **GRID**, a new theme, and SIDECAR has three more contrast options: **High blue**, **High green** and **Viper** (Settings > Display > Contrast). Text is Arimo Bold ([The display](https://trigcondition.github.io/sidecar-expander/using/display/#themes-and-looks)).
- **Sections with sub-page rows.** The eight navigation keys are sections; each has a row of sub-pages under the header (nothing was dropped). **HOME** is now an Overview (the pattern, the XY pad, the send FX, the eight voices, the recorder, health and links) and a Perform page.
- **Touch controls.** Bigger touch targets; drag the VOICE, INSERT FX, MASTER FX and OUT knobs on the Pi's own screen (a double tap resets).

**Machines**

- **The catalog of community machines** (Voices > User machines > Catalog in the web page): lists the community registry's machines and effects for your board and installs one. **Your browser needs internet; the Sidecar does not.** The browser downloads the package and checks its SHA-256, then sends it to the Sidecar, whose loader checks it again. Every entry is marked "community" (native code, no sandbox, not tested by Sidecar). [The machine catalog](https://trigcondition.github.io/sidecar-expander/using/machine-catalog/).
- **BP303**, a 303-style bass line user machine (MIT; a port of BLACKPYRAMIDS_303 and Open303), in the plugins zip ([User machines](https://trigcondition.github.io/sidecar-expander/using/user-machines/)).

**Other**

- **The remote service on the USB-C cable** (a headless feed with an open protocol, for companion apps). Nothing changes for you unless a client uses it.

### Fixed in 0.5.1

- **A USB host that vanishes mid-traffic** (the cable pulled, a computer asleep) no longer halts the Pi. It comes back when the cable is plugged in again.

### Known issues in 0.5.1

Still open from 0.5.0:

- **After a rollback to an older Sidecar build the LFOs show OFF.** The older build does not read the new LFO files; going back to 0.5.0 brings them back.
- **The CHOP editor's audition ignores GATE:** trigs and pads obey it.
- **SONG Restore still uses the old write:** a fill that a SONG Restore removed comes back after a power-off.

## Sidecar 0.5.0

**The SAMPLER machine, CHOP, SAMPLE EDIT, FILL, MIST, the Rytm's own parameters on the XY pad and MIDI learn, two more LFOs on each Rytm track, user send effects (PHASER, BBD, NIMBUS and GALACTIC), a new web page, updating from the web page, and a fix for clipping voices.** It comes with the **Rytm firmware 0.5.0**, built for **OS 1.74 only**: from 0.5.0 on the Rytm needs OS 1.74, and there is no 0.5.0 build for OS 1.73. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

### Good to know

- **Sidecar voices are about 9 dB quieter than in 0.4.x.** Voices clipped at the Rytm's track ceiling, so every Sidecar voice now plays 9 dB lower, with a soft limit at the ceiling. A sound you balanced against the Rytm's own voices may need a new balance.
- **MORPH and the looper are not in 0.5.0.** They arrive in **0.5.1**, with sidechain (PUMP and DUCK), the learn rows on the MIDI page and a new version of morph. The MORPH page (UP + T14) is hidden in 0.5.0: UP + T14 stays the Rytm's own key. **A project that uses the Sidecar's morph keeps its settings** (the scenes stay in the project's files), and they work again in 0.5.1.

| Part | File |
|---|---|
| Rytm firmware, OS 1.74 only | the 0.5.0 `.elemod` files (elekloader, GPL-2.0-or-later), or the 0.5.0 build in the browser patcher, from Elektron's stock `Analog-Rytm_MKII_OS1.74.syx` ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share a built `.syx`: it holds Elektron's firmware. The files: `core-0.1-os1.74.elemod` (`89c00065…`) and `rytm-sidecar-0.5.0-os1.74.elemod` (`328cecb3…`); the patcher build `rel0-5-0-os1.74`; the built `Analog-Rytm_MKII_OS1.74_rel0-5-0.syx` has SHA-256 `17bcca0119c97676567018f1f42c5f1206948bf632f0444410dd69caa6649514` |
| SD card image (new card) | `sidecar-0.5.0-sd-800x480.img.zip` (SHA-256 `1e99a38d8c555f4ed731e18069730c24aff0fc7858172c81044a9498bfa99104`) and `sidecar-0.5.0-sd-1024x600.img.zip` (`fa690813dfef28d02551a485f2774328f2dcb2d88b7fc48fa5745cdb2f39b555`), each with its `.sha256`: write one with Raspberry Pi Imager or balenaEtcher, without unzipping ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/#make-the-sd-card)) |
| Release zip | `sidecar-0.5.0.zip` (SHA-256 `cd00ff1dfbc33c26d4cb41a64f44b88826689050725d9e202195f45956fce1c5`): both images, the card files, the Rytm `.elemod` files (no `.syx`), the manual, a quick start |
| Card files (copy by hand) | `sidecar-pi-sd-0.5.0-06801ee-800x480.zip` and `sidecar-pi-sd-0.5.0-06801ee-1024x600.zip`, each with its `.sha256`, or the starter zip `sidecar-0.5.0-starter.zip` (the 800x480 card files with the user machines, the starter content and demo samples); `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| Update file (Pi 4 and Pi 5) | `sidecar-0.5.0.scu` (SHA-256 `4464b443207139670a4c36a9bd8473759497b6142618a435d4e9ce90922eb6a1`), for [Settings > Update](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050) |
| User machines (Pi) | `sidecar-pi-plugins-0.5.0.zip`: the 0.4.4 machines (the six starters, NUSAW, VOX, HUSH1, RAFFO, SOPHIE, MODEL E), plus MIST and the user effects PHASER, BBD, NIMBUS and GALACTIC (Plugin API 3) |
| Starter content | `sidecar-content-0.5.0.zip`: the JUNO and DX7 patches (also on the card) |
| User manual | `Sidecar-0.5.0-User-Manual.pdf`, on the [Sidecar 0.5.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.0) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the [sidecar-firmware 0.5.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.5.0) (the Pi side, the images, the release zip) and the [sidecar-mods 0.5.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.5.0) (the Rytm firmware's `.elemod` files and their source).

### Upgrading from 0.4.4

Full steps, also for the new web page: [Upgrade an existing Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/upgrading/).

1. **Flash the Rytm firmware 0.5.0** ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Back up every project first. The Rytm must run OS 1.74. A Rytm on OS 1.73 needs Elektron's OS 1.74 first.
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay), or update a Pi that already runs 0.5.0 from its web page.

A Rytm that stays on the Rytm firmware 0.4.4 works with the 0.5.0 card, without what needs the new Rytm firmware: the Rytm's own parameters on the XY pad and MIDI learn, UP + RIGHT, the SAMPLER machine (it plays as DSP SAMPLE), send FX BASE and WIDTH, and the browser's preview, quick load and file menu. FILL opens from the SIDECAR MENU.

To go back, flash the Rytm firmware 0.4.4 and copy the 0.4.4 card files back ([Recovery to stock](https://trigcondition.github.io/sidecar-expander/getting-started/recovery/)). A 0.4.4 Sidecar does not read the new LFO files: see the known issues below.

From 0.4.3 or older, also see [Upgrading from 0.4.3](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-043) and the sections below it.

### New in 0.5.0

**New machines and sample tools**

- **The SAMPLER machine** (with the Rytm firmware 0.5.0): a Digitakt-style sample player next to DSP SAMPLE, which is unchanged. One page, SMP STRT END PLAY / TUNE FINE LOOP LEV. PLAY is FWD, REV, FLP (forwards, then loops), RLP, then SLICE, GRAIN, STRCH, PLUCK and WAVE. SMP 000 is OFF. STRT, END and LOOP snap to zero crossings during playback (within about 2 ms), so starts and loop seams don't click. The stored values don't change ([SAMPLER](https://trigcondition.github.io/sidecar-expander/using/machines/#sampler)).
- **CHOP** cuts one sample into up to 64 slices and plays them from trigs, pads, the sequencer or keys, with per-slice pitch, gain, reverse, envelope, loop, choke, stutter and tape stop. It includes RESAMPLE. A hit on a CHOP track cuts the slices still playing, with a 2 ms fade, so long slices no longer pile up (**mono**, the default). Each slice has a **POLY** switch (it may ring over itself and the other slices) and a **GATE** switch (it plays at full level while the pad or trig is held and fades out over DEC on release). In the slice editor, a tap of **UP** switches between editing one slice and **ALL** slices. The waveform shows as soon as you pick a sample ([CHOP](https://trigcondition.github.io/sidecar-expander/using/chop/)).
- **SAMPLE EDIT.** Crop, normalise, trim, fade, reverse and gain a sample from the pool, hear the edit on the track while you work, undo, and save the region as a new file. The original is never written ([SAMPLE EDIT](https://trigcondition.github.io/sidecar-expander/using/sample-edit/)).
- **The sample browser previews, quick-loads and edits** (with the Rytm firmware 0.5.0). **FUNC + YES** on a file plays it while YES is held, and **knob H** sets the preview **level** (-40 to -6 dB, default -9 dB). **RIGHT** loads a file and moves on to the next empty row. **FUNC + LEFT / RIGHT** change the bank. **FUNC + RIGHT** on a file opens a file menu: LOAD, LOAD TO NEXT EMPTY, PREVIEW, SAMPLE EDIT and INFO ([Pools](https://trigcondition.github.io/sidecar-expander/using/pools/#quick-load-and-the-file-menu-050)).
- **MIST, a texture user machine** (Plugin API 3, with the 0.5.0 Sidecar). A granular texture over a built-in oscillator or wavetable, played at the trig's note: SRC, TIME, SIZE, DENS, PTCH, SHAP, FDBK, SPRD, MIX, then RVB, FRZ, QUAL, BANK, WAVE and more. It is a plugin shipped on its own, not in the starter set ([MIST](https://trigcondition.github.io/sidecar-expander/using/mist/)).

**Install**

- **Set up Sidecar, one page.** A step-by-step page with the whole setup in it: the stock OS, the patcher, flashing, the SD card image for your screen with the card config editor, connecting and playing ([Set up Sidecar](https://trigcondition.github.io/sidecar-expander/getting-started/setup/)).
- **SD card images.** One ready card image for each screen size (800x480 and 1024x600), written with Raspberry Pi Imager or balenaEtcher: no formatting, no copying. The image grows to fill the card on its first boot (SD grow, below). The release zip `sidecar-0.5.0.zip` holds everything: both images, the card files for copying by hand, the Rytm `.elemod` files (never a `.syx`) with the patcher link, the manual and a quick start. The images are also separate downloads ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/#make-the-sd-card)).

**FILL**

- **FILL** (UP + RIGHT) p-locks one target of the selected track (the sample, the engine, a preset or the velocity) onto its trigs with a range of values, in order, backwards or at random. It plays chosen samples in order or at random, as the fill functions of a tracker do. **YES** fills, **FUNC + YES** clears, **FUNC + NO** undoes. A fill is kept in the pattern the Rytm stores, so it survives a save and a power-off. If the active pattern is not known yet, FILL shows PATTERN UNKNOWN and writes nothing. UP + LEFT is kept for a later release ([FILL](https://trigcondition.github.io/sidecar-expander/using/fill/)).

**Modulation**

- **The Rytm's own parameters** (with the Rytm firmware 0.5.0). The XY pad, MIDI learn and the p-locks of poly tracks can move a track's filter, amp, LFO, synth and sample parameters, its velocity and the FX track's delay, reverb, distortion and compressor. The Sidecar sends an offset on top of the Rytm's own value: a kit you save keeps the knob's value ([The Rytm's own parameters](https://trigcondition.github.io/sidecar-expander/using/rytm-params/)).
- **26 LFOs on the Pi:** an **A** and a **B** LFO on each of the 12 tracks and the FX track, so two more LFOs on each Rytm track. Both aim at the same Sidecar targets. In 0.5.0 no LFO can move the Rytm's own parameters (the Rytm-side firmware is not optimised for that yet): LFOs on the Rytm's own parameters are coming in a later version. A voice's target list shows only the parameters its machine names: on SAMPLER it starts at TUNE, with no empty P1..P8. The Sidecar Mini keeps its 4 LFOs ([LFOs](https://trigcondition.github.io/sidecar-expander/using/lfo/)).
- **The XY pad** on the touchscreen: a Kaoss-style controller for up to four targets per axis, with HOLD.

**Effects**

- **User send effects:** four slots (UFX1..UFX4) per project (Plugin API 3). **PHASER** is a stereo phaser with RATE, DPTH, FDBK and SPRD. **BBD** is a bucket-brigade delay with TIME, FDBK, W/F and TONE. **NIMBUS** is an ensemble reverb: a pad that follows the harmony of what you send, in a big reverb (DCY, ENS, TONE, MOD). **GALACTIC** is Airwindows' Galactic, a huge, soft, drifting space for endless washes (REPL, BRT, DTUN, BIG). The Rytm shows their own knob names ([User effects](https://trigcondition.github.io/sidecar-expander/using/user-effects/)).
- **Send FX as inserts.** CHORUS, COMB, SPACE, RINGS, CLOUD and HALO are now INSERT TYPEs on the bus chains B1..B3 as well as on the master, each with a MIX knob (H). Four fit at a time, the master and the buses together: the INSERT page says `SEND FX INSERTS: 4 IN USE` and skips the fifth. A voice's chain never takes one ([Insert FX](https://trigcondition.github.io/sidecar-expander/using/insert-fx/)).
- **Send FX BASE and WIDTH** (knobs G and H of the SEND FX page, with the Rytm firmware 0.5.0): a high-pass and a low-pass on the effect's return, as on the stock DELAY and REVERB pages ([Send effects](https://trigcondition.github.io/sidecar-expander/using/send-effects/)).

**Knobs and keys**

- **Knobs snap to their centre.** Pan, EQ, tone and LFO depth stop at their middle: turn a few more clicks to leave it.
- **FUNC + turn takes bigger steps.** It moves a knob in larger steps, and TUN by an octave.
- **Holding UP scrolls a list** instead of opening the shortcut map, on the pages whose rows UP and DOWN move.
- **TRK is the Rytm's own key again.** The Sidecar no longer catches it. Holding TRK on a Sidecar page lights the current track's pad, as on the stock Rytm, and **TRK + pad** selects a track, as does a plain pad press: SEQ, INSERT, ARP and POLY follow to the new track. They never close by themselves: on a track that plays a Rytm synth they stay open and show that the track has no Sidecar voice, and SEQ on a Sidecar track that is not a sequencer track yet offers to make it one. The first version's track shortcuts **TRK + YES, TRK + TRIG, TRK + LFO and TRK + FX are gone**: UP + the same key does each of them ([Key combinations](https://trigcondition.github.io/sidecar-expander/using/key-combinations/)).
- **Holding UP, DOWN, LEFT or RIGHT repeats the key** on those pages, after a short wait ([Key combinations](https://trigcondition.github.io/sidecar-expander/using/key-combinations/)).

**Web and connection**

- **A new web page** (faster, works on Safari) in the same "UV night" look as the touchscreen, with a mixer, a piano roll, the voices and LFOs, the recorder, the library and settings, and a live WebSocket API (`/ws`) for editors and tools ([Web UI](https://trigcondition.github.io/sidecar-expander/using/web-ui/)). The Morph tab is hidden until 0.5.1.
- **The SIDECAR touchscreen theme** replaces CLASSIC: the new web page's look on the touchscreen (night-blue cards, pill keys, arc knobs; the page keys in the header, or a rail from 1024x600). OLED stays. A card that says `uistyle=classic` comes up in SIDECAR ([The touchscreen](https://trigcondition.github.io/sidecar-expander/using/touchscreen/)).
- **Updating from the web page** (Pi 4 and Pi 5): Settings > Update takes one file, tries the new version first and makes it permanent after 30 seconds. If the new version does not start, the Sidecar falls back to the previous one. The Update card follows the trial across the restart, so nobody installs twice. The touchscreen and the Rytm's screen show a notice while it installs ([Updating from the web page](https://trigcondition.github.io/sidecar-expander/using/web-ui/#updating-from-the-web-page-050)).
- **USB-C network** on the Pi 5: the web page over the USB-C cable (tried with a Mac).
- **MIDI settings.** The SIDECAR MENU has a MIDI page, and the touchscreen has Settings > MIDI. Both set the keyboard route (**SELECTED**: notes play the selected track; **CHANNEL**: MIDI channel 1..12 plays tracks 1..12), the auto channel and computer notes, and show the USB-A keyboards and the MIDI learn routes. A change is saved at once ([MIDI settings](https://trigcondition.github.io/sidecar-expander/using/midi-settings/)).
- **The Pi 5's fan.** The Sidecar now drives the Pi 5's fan header (the Active Cooler or a case fan). **AUTO**, the default, follows Linux's curve: it spins up from about 50 °C and steps up at 60, 67.5 and 75 °C. **ON** and **OFF** are the other modes. Set it with `fan=auto`, `fan=on` or `fan=off` in `display.txt` on the card, or with the console's `fan`. `/status` shows the mode, level and speed. OFF still runs the fan when the SoC reaches 80 °C. Before this the fan was left as the boot found it ([The Pi 5's fan](https://trigcondition.github.io/sidecar-expander/using/pi5-fan/)).
- **The Digitakt profile** has user slot labels and the remote UI.
- **The card config editor.** A page on this site writes `config.txt` and `cmdline.txt` from a form: the Pi, the display, the network ([Card config editor](https://trigcondition.github.io/sidecar-expander/getting-started/config-editor/)).

### Fixed in 0.5.0

**Sound**

- **Sidecar voices no longer clip.** Every voice is 9 dB lower, with a soft limit at the track ceiling (see Good to know).
- **DaisySP STRING is silent at level 0** (LEV 0).
- **Plaits level and velocity now change the volume.**
- **Wavetable:** a table that failed to load can be picked again.
- **RESAMPLE takes are recorded at the voice's own level,** so a resampled slice plays as loud as the one it replaces. The LIVE IN measure clicks keep their old level too.

**Screen**

- **Engine names are no longer cut off** on the Rytm's screen.
- **A hint when the Pi 5 got no screen info.** If the Pi 5 comes up at 640x480 because the screen sent no EDID at power-on, the log, the boot screen and `/status` now say so: power the screen first, then the Pi. Many panels show nothing at 640x480.

**Sequencer and poly**

- **CHRO pads enter notes into a held step on JUNO, DAISYSP and PLAITS poly tracks,** and live recording takes them. The pads enter notes only in CHRO pad mode (the CHRO key lit), not by the sound's CHROMATIC setting.
- **After a cold boot, a poly track plays the right machine.** The Rytm now tells the Sidecar the machine, so a JUNO track no longer starts on the wrong one.
- **A Rytm restart no longer sends a burst of late notes** or shifts the poly track's steps.
- **The SEQ page opens and closes 150 ms after you select or leave a poly track,** so a short blip no longer opens or closes it. The keys and LEDs follow after the same 150 ms.
- **The pattern clipboard belongs to the project.** A copied pattern survives a Pi restart before you paste, and a copy that does not load keeps the clipboard as it was.
- **Late timing on JUNO:** a slow JUNO attack (ATK) makes a chord swell in late: try ATK 0. The poly track's LENGTH and SPEED must match the Rytm track's ([Troubleshooting](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/)).

**Keys and knobs**

- **Knobs work on Sidecar pages while REC is on.**
- **A speed (SPD) change continues from the current step,** it no longer jumps.
- **List knobs are less jumpy.**
- **TRK + pad (and a pad press) makes the track pages follow** as described above.

**FILL and transfers**

- **The FILL undo works reliably.**
- **Rytm firmware: the fx-in mix report no longer lands inside a pattern dump,** so FILL no longer ends in NO ANSWER and SONG fetches go through on the first try.

**Storage and web**

- **SD grow.** The SD card image grows on its first boot: its one partition and its FAT32 volume stretch to use the whole SD card (up to 512 GiB), safely across a power cut. `sdgrow=0` in `cmdline.txt` turns it off ([Storage](https://trigcondition.github.io/sidecar-expander/using/storage/#the-sd-card-image-grows-to-fill-the-card-050)).
- **The user effects file survives read errors.**
- **Web pages are no longer blank on Safari.**

### Known issues in 0.5.0

- **After a rollback to an older Sidecar build the LFOs show OFF.** The older build does not read the new LFO files. It leaves them alone, so going back to 0.5.0 brings them back.
- **The CHOP editor's audition ignores GATE:** YES in the editor plays the selected slice to its end. Trigs and pads obey GATE.
- **SONG Restore still uses the old write** until a later release. A fill that a SONG Restore removed comes back after a power-off. FILL does not write while the pattern is changing.

## Sidecar 0.4.4

**A held step's values on the SRC view, the pads' octave keys on the SEQ and ARP pages, one NO to leave a page, and the CONNECTED screen when the Rytm boots after the Sidecar.** It comes with the **Rytm firmware 0.4.4** (OS 1.74 or OS 1.73): flash it for the held step's values and the boot screen. Apart from that it is Sidecar 0.4.3. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

| Part | File |
|---|---|
| Rytm firmware, OS 1.74 | `core-0.1-os1.74.elemod` + `rytm-sidecar-0.4.4-os1.74.elemod` (elekloader, GPL-2.0-or-later), or build `rel0-4-4-os1.74` in the browser patcher, from Elektron's stock `Analog-Rytm_MKII_OS1.74.syx`. One `.syx` with SHA-256 `3bb035a2035857c0a3035dfb95fab0703191a4f8fdd1b8de3a31302d2770d77c`. Has run on a real Rytm ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)) |
| Rytm firmware, OS 1.73 | `core-0.1.elemod` + `rytm-sidecar-0.4.4.elemod` (elekloader, GPL-2.0-or-later), or build `rel0-4-4` in the browser patcher, from your stock `Analog-Rytm_MKII_OS1.73.syx`. One `.syx` with SHA-256 `421cccc9dd16709f3981a1e4f0155bfdcabb337f2130ceb6fee26431967acf26`. Never share a built `.syx`: it holds Elektron's firmware |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-05c4818-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-05c4818-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.4.4.zip`: the same machines as 0.4.3 |
| Starter content | `sidecar-content-0.4.4.zip`: the same patches as 0.4.3 (also on the card) |
| User manual | `Sidecar-0.4.4-User-Manual.pdf` ([download](https://github.com/trigcondition/sidecar-firmware/releases/download/v0.4.4/Sidecar-0.4.4-User-Manual.pdf)) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the [sidecar-firmware 0.4.4 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.4.4) (the Pi) and the [sidecar-mods 0.4.4 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.4.4) (the Rytm firmware).

### Upgrading from 0.4.3

1. **Flash the Rytm firmware 0.4.4**, the build for your Rytm's OS: in the [patcher](https://trigcondition.github.io/sidecar-expander/patcher/), `rel0-4-4-os1.74` (the default) or `rel0-4-4` for OS 1.73 ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Back up every project first. A Rytm that stays on the Rytm firmware 0.4.0 works with the 0.4.4 card too, without the held step's values on the SRC view and without the CONNECTED screen at the Rytm's boot.
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).

To go back, flash the Rytm firmware 0.4.0 (`rel0-4-0-os1.74` or `rel0-4-0` in the patcher) or Elektron's stock file of your OS ([Recovery to stock](https://trigcondition.github.io/sidecar-expander/getting-started/recovery/)).

From 0.4.0, 0.4.1 or 0.4.2, also see [Upgrading from 0.4.2](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-042), [Upgrading from 0.4.1](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-041) and [Upgrading from 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-040). From 0.3.2 or older: follow [Upgrading from 0.3.2](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-032) with the Rytm firmware 0.4.4 and the 0.4.4 card.

### New in 0.4.4

- **A held step's values on the SRC view** (with the Rytm firmware 0.4.4). On a track with a Sidecar machine, while you hold a step in GRID RECORDING mode, the SRC view shows that step's values: its locks, and the sound's values where it has none. Turn a knob and the view follows the lock. Let go of the step and the view shows the sound's values again. Before, the view always showed the sound's own values ([The SRC view](https://trigcondition.github.io/sidecar-expander/using/rytm-side/#the-src-view)).
- **Knob turns on the SRC view show sooner while a pattern plays:** at most every 100 ms, not every 200 ms as in 0.4.3. Other live pages keep 0.4.3's limits.
- **The pads' octave keys work on the SEQ and ARP pages.** In CHRO mode UP and DOWN move the pads' range. On the SEQ page (UP + TRIG) under its questions, such as the make prompt, and on the ARP page (UP + FLTR), the Sidecar took UP and DOWN and did nothing with them. Now a page that stands alone takes UP and DOWN only when it uses them: the SIDECAR MENU, KEYS, POOL, CHOP, WEB UI and USB-C, and the SEQ page only in its track menu or with FUNC held (FUNC + DOWN). On the other pages, such as SEQ, ARP, INSERT and LFO, they are the Rytm's. The pages of the LEFT / RIGHT ring (SIDECAR, SYSTEM, REC ...) keep them.
- **One NO leaves a page you opened with its shortcut.** UP + TRIG, UP + LFO, UP + FX, UP + AMP, UP + a trig key and the TRK + key forms: one NO closes the page, whatever you opened on the way. Before, NO walked back through the pages you came from, and on UP + AMP's OUT view the first NO went to the INSERT page first. A page reached with LEFT / RIGHT or picked in the SIDECAR MENU still goes back to SIDECAR on NO; NO on the SIDECAR MENU goes back to SIDECAR, and NO on SIDECAR leaves ([Key combinations](https://trigcondition.github.io/sidecar-expander/using/key-combinations/)).
- **The CONNECTED screen when the Rytm boots after the Sidecar** (with the Rytm firmware 0.4.4). With the Sidecar on first and the Rytm powered on after it, the connect screen did not show. Now it shows once the Rytm has started. This works with older Sidecar cards too.

### Known issues in 0.4.4

- **The Rytm's page keys (SRC, SMPL, FLTR, AMP, LFO) stay with the Sidecar while one of its pages is open:** press NO first, then the key.
- Everything in [Known issues in 0.4.3](https://trigcondition.github.io/sidecar-expander/release-notes/#known-issues-in-043) still applies.

## Sidecar 0.4.3

**The CHRO pads on poly tracks: they play from the first hit, and on JUNO, PLAITS, DAISYSP, MD and user machines they play at all; and fewer redraws of the Rytm's screen.** Apart from that it is Sidecar 0.4.2. It goes with the **Rytm firmware 0.4.0** you already have: **no new Rytm flash**, only new card files. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

| Part | File |
|---|---|
| Rytm firmware | unchanged: the Rytm firmware 0.4.0 for OS 1.74 or OS 1.73 ([Sidecar 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#sidecar-040), [Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)) |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-1debc00-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-1debc00-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.4.3.zip`: the same machines as 0.4.2 |
| Starter content | `sidecar-content-0.4.3.zip`: the same patches as 0.4.2 (also on the card) |
| User manual | `Sidecar-0.4.3-User-Manual.pdf` ([download](https://github.com/trigcondition/sidecar-firmware/releases/download/v0.4.3/Sidecar-0.4.3-User-Manual.pdf)) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.4.3 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.4.3) (the Pi). The Rytm firmware stays on the [sidecar-mods 0.4.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.4.0).

### Upgrading from 0.4.2

1. **The Rytm:** nothing to do if it runs the Rytm firmware 0.4.0 (OS 1.74 or 1.73).
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).

From 0.4.0 or 0.4.1, also see [Upgrading from 0.4.1](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-041) and [Upgrading from 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-040). From 0.3.2 or older: follow [Upgrading from 0.3.2](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-032) (flash the Rytm firmware 0.4.0) with the 0.4.3 card.

### New in 0.4.3

- **The CHRO pads play from the first hit on a selected poly track.** In 0.4.2, right after you selected a poly track, the first pad hit or two could be silent: the pads played nothing until a first note had been triggered on the track (by a p-locked step, or by holding a step and pressing a pad), while the Sidecar learned which voice the pads play. Now the Sidecar binds the pads' channel to the selected poly track at once. **PAD DEST** on **INT+EXT** is still needed for poly tracks and chords, and **CHROMATIC** on **SYNTH** or **SYN+SMP** for the pads to play pitches ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/), [Sequencer](https://trigcondition.github.io/sidecar-expander/using/sequencer/)).
- **The CHRO pads play a poly track with JUNO, PLAITS, DAISYSP, MD or a user machine.** In 0.4.2 the pads played nothing on such a track (its sequenced trigs did play); only 6-OP FM and the sample machines played from the pads. Now they play the track's machine, one note at a time, and a pad's note ends when you let go, also when you change track or machine while holding it.
- **PAD OCT shifts a pad's note the same every time.** On a poly track with JUNO, PLAITS, DAISYSP, MD or a user machine, a pad could sound an octave off now and then, depending on which of the Rytm's two messages for the pad came first.
- **Lighter work for the Rytm's screen.** Users reported a sluggish Rytm (its screen and keys responding late) with some machines, such as WAVETABLE. Every redraw Sidecar sends makes the Rytm redraw its whole screen, and a live page could send up to 20 to 40 a second. Now Sidecar's live pages redraw the Rytm's screen at most 5 times a second while a pattern plays, and the moving pictures (WAVETABLE's position, DSP SAMPLE's and CHOP's playheads) at most 10 times a second. Your own key presses and knob turns on Sidecar's pages still show at once.

### Known issues in 0.4.3

- **A Pi 5 on a weak computer or hub port** can be short of power (under-voltage, resets): use a USB-C power and data splitter with the 27 W supply.
- **Switching the USB-C mode is a replug** for the computer: stop the DAW first, and never switch during a transfer or an OS update.
- Everything else in [Known issues in 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#known-issues-in-040) still applies.

## Sidecar 0.4.2

**Overbridge through the Sidecar on the Pi 5 too.** Apart from that it is Sidecar 0.4.1. It goes with the **Rytm firmware 0.4.0** you already have: **no new Rytm flash**, only new card files. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

| Part | File |
|---|---|
| Rytm firmware | unchanged: the Rytm firmware 0.4.0 for OS 1.74 or OS 1.73 ([Sidecar 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#sidecar-040), [Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)) |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-b74af29-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-b74af29-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.4.2.zip`: the same machines as 0.4.1 |
| Starter content | `sidecar-content-0.4.2.zip`: the same patches as 0.4.1 (also on the card) |
| User manual | `Sidecar-0.4.2-User-Manual.pdf` ([download](https://github.com/trigcondition/sidecar-firmware/releases/download/v0.4.2/Sidecar-0.4.2-User-Manual.pdf)) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.4.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.4.2) (the Pi). The Rytm firmware stays on the [sidecar-mods 0.4.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.4.0).

### Upgrading from 0.4.1

1. **The Rytm:** nothing to do if it runs the Rytm firmware 0.4.0 (OS 1.74 or 1.73).
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).
3. **For Overbridge:** set the USB-C mode to OVERBRIDGE ([Overbridge through the Sidecar](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar)).

From 0.4.0, also see [Upgrading from 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-040) (MODEL E). From 0.3.2 or older: follow [Upgrading from 0.3.2](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-032) (flash the Rytm firmware 0.4.0) with the 0.4.2 card.

### New in 0.4.2

- **Overbridge through the Sidecar on the Pi 5** (opt-in), hardware (Pi 5, macOS): as on the Pi 4 since 0.4.1, the computer on the Pi's USB-C sees the Rytm itself, so Overbridge Engine and the Analog Rytm plugin work while the Sidecar plays alongside. The USB-C mode switch (web page, the Rytm's SIDECAR MENU > USB-C, the touchscreen's Settings > Sound) now offers OVERBRIDGE on the Pi 5 too. On a real Pi 5: live switches between CLASS COMPLIANT and OVERBRIDGE with the Overbridge Analog Rytm app open, 12 channels and the plugin streaming, no reset, no underruns. Based on pull requests 19 and 20 by [Iced-Cream](https://github.com/Iced-Cream).
- **Power on the Pi 5:** a Pi 5 that uses its USB-C for data gets only about 1.5 A from a computer or hub port. In our test it worked on a powered hub port with no under-voltage; a **USB-C power and data splitter** with the 27 W supply gives it full power and is the recommended setup ([The Pi 5 and Overbridge](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#the-pi-5-and-overbridge)).

### Known issues in 0.4.2

- **A Pi 5 on a weak computer or hub port** can be short of power (under-voltage, resets): use a USB-C power and data splitter with the 27 W supply.
- **Switching the USB-C mode is a replug** for the computer: stop the DAW first, and never switch during a transfer or an OS update.
- Everything else in [Known issues in 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#known-issues-in-040) still applies.

## Sidecar 0.4.1

**A fix release for the Pi, with Overbridge passthrough on the Pi 4.** It goes with the **Rytm firmware 0.4.0** you already have: **no new Rytm flash**, only new card files. The A4 mod (0.12) and Sidecar Mini (0.1.0) are unchanged.

| Part | File |
|---|---|
| Rytm firmware | unchanged: the Rytm firmware 0.4.0 for OS 1.74 or OS 1.73 ([Sidecar 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#sidecar-040), [Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)) |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-8bfc7e1-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-8bfc7e1-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.4.1.zip`: 0.4.0's machines and **MODEL E** (`modele.a64.rmp`, GPL-2.0-or-later, with its licence, notices and source); the MD user machine is out, MD is built in |
| Starter content | `sidecar-content-0.4.1.zip`: the same patches as 0.4.0 (also on the card) |
| User manual | `Sidecar-0.4.1-User-Manual.pdf` ([download](https://github.com/trigcondition/sidecar-firmware/releases/download/v0.4.1/Sidecar-0.4.1-User-Manual.pdf)) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.4.1 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.4.1) (the Pi). The Rytm firmware stays on the [sidecar-mods 0.4.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.4.0).

### Upgrading from 0.4.0

1. **The Rytm:** nothing to do if it runs the Rytm firmware 0.4.0 (OS 1.74 or 1.73).
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).
3. **For MODEL E:** upload `modele.a64.rmp` from the user machines zip on the web page's User machines tab. You can delete the MD user machine (`mdk_md.a64.rmp`) from `/Plugins/`: MD is built in.
4. **For Overbridge on a Pi 4:** set the USB-C mode to OVERBRIDGE ([Overbridge through the Sidecar](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar)).

From 0.3.2 or older: follow [Upgrading from 0.3.2](https://trigcondition.github.io/sidecar-expander/release-notes/#upgrading-from-032) (flash the Rytm firmware 0.4.0) with the 0.4.1 card.

### New in 0.4.1

- **Overbridge passthrough on the Pi 4** (opt-in), hardware (Pi 4, macOS, 2026-11-06). The computer on the Pi's USB-C sees the Rytm itself, so Overbridge Engine and the Analog Rytm plugin work through the Sidecar while the Sidecar plays alongside. From pull requests 19 and 20 by [Iced-Cream](https://github.com/Iced-Cream), with our fixes ([Overbridge through the Sidecar](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar)).
- **The USB-C mode switch:** CLASS COMPLIANT (the default, the Sidecar's own audio and MIDI interface) or OVERBRIDGE, on the web page (Sound tab), the Rytm (SIDECAR MENU > USB-C) and the touchscreen (Settings > Sound). It switches live, with no restart, and is kept on the card. The USB-C side copes with the computer's idle suspend and resume, and with the Overbridge app starting while a request is still pending (in the test builds that reset the Pi).
- **Pi 5: Overbridge comes in 0.4.2.** OVERBRIDGE is greyed out on a Pi 5. A Pi 5 that uses its USB-C for data gets only about 1.5 A from a computer or hub port, so it needs a USB-C power and data splitter; Overbridge on the Pi 5 will be released once it has run that way ([The Pi 5 and Overbridge](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#the-pi-5-and-overbridge)).
- **MODEL E** in the user machines zip: a three-oscillator voice with a ladder filter, for basses and leads ([MODEL E](https://trigcondition.github.io/sidecar-expander/using/user-machines/#new-in-041-model-e)). The MD user machine is no longer in the zip: MD is built in since 0.4.0.
- **The user manual** as a PDF, on the release page.

### Fixed in 0.4.1

- **USB dropouts that stopped the voices,** hardware (Pi 4). A single USB transaction error on the Rytm's cable could stop the Sidecar's voices for good, with the CPU at 0 and no underrun. The Sidecar now clears the stalled endpoint (Overbridge IN and OUT, the A4 follower, MIDI OUT) and plays on.
- **The Rytm comes back after its cable is pulled,** hardware (Pi 4, cable pulls while playing). When several endpoints fail together (a pulled cable) the Sidecar waits for the replug instead of resetting each one, and retries the Rytm's USB address.
- **The USB hub re-arm** (pull request 15 by [Iced-Cream](https://github.com/Iced-Cream)), in testing: a USB hub on the Pi keeps reporting devices plugged in or out after a USB error.
- **DSP SAMPLE (and other machines) silent after choosing it in the Rytm's machine list,** hardware (Pi 4). The Rytm resets only the machine's first page, so the second page kept the old machine's values (after LIVE IN, END 0 and LEV 0). The Sidecar now writes the second page's defaults when the list closes (OS 1.74 and 1.73); NO keeps the old sound.
- **The web page's buttons work again in Chrome with a paired browser,** hardware. Chrome sent a header in lower case and every paired change was refused without a word. A lost pairing now brings the pairing dialog back, and a refused change says why.
- **The plugin list keeps updating after long uptime,** in testing (host tests). After about 24.8 days of uptime the list stopped updating after an upload until a restart.
- **After a restart** the Sidecar comes back to the same project and settings (seen on hardware through many restarts).

### Known issues in 0.4.1

- **Overbridge passthrough is Pi 4 only;** the Pi 5 gets it in 0.4.2.
- **A Pi 5 on a computer's USB-C without a splitter** can be short of power (under-voltage, resets): use a USB-C power and data splitter with the 27 W supply.
- **Switching the USB-C mode is a replug** for the computer: stop the DAW first, and never switch during a transfer or an OS update.
- Everything else in [Known issues in 0.4.0](https://trigcondition.github.io/sidecar-expander/release-notes/#known-issues-in-040) still applies.

## Sidecar 0.4.0

**Master FX, a saturator, arp locks, a new user machine, and the Analog Four MKII as a box of its own.** It goes with the **Rytm firmware 0.4.0**: flash it for master FX and the Rytm fixes. Sidecar Mini stays at 0.1.0.

| Part | File |
|---|---|
| Rytm firmware, OS 1.74 | `core-0.1-os1.74.elemod` + `rytm-sidecar-0.4.0-os1.74.elemod` (elekloader, GPL-2.0-or-later), or build `rel0-4-0-os1.74` in the browser patcher, from Elektron's stock `Analog-Rytm_MKII_OS1.74.syx`. One `.syx` with SHA-256 `538ae6fa1a66dfb72141743036c40b4f3845ed73a4ea59f7e3b6aa9e51fab337`. Has run on a real Rytm (Sidecar machines, pages, send FX with ROUTE PRE, the MASTER page, kit save and reload). You can move between 1.73 and 1.74 in both directions with Elektron's stock files ([Which OS](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/#which-os-174-or-173)) |
| Rytm firmware, OS 1.73 | `core-0.1.elemod` + `rytm-sidecar-0.4.0.elemod` (elekloader, GPL-2.0-or-later), or build `rel0-4-0` in the browser patcher, from your stock `Analog-Rytm_MKII_OS1.73.syx`. One `.syx` with SHA-256 `07780e9eb4bce7f71c83da3134ede4782f7ea7af211eb6787c670607707bff18` ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share a built `.syx`: it holds Elektron's firmware |
| Analog Four MKII firmware | the A4 mod 0.12, build SA12: `core-0.3.elemod` + `sidecar-a4-0.12.elemod` with the lock file `a4156.lock.json` (elekloader's command line), or build `a4-sa12` in the browser patcher, from your stock `Analog-Four_MKII_OS1.56.syx` ([Analog Four MKII](https://trigcondition.github.io/sidecar-expander/using/analog-four/)). One `.syx` with SHA-256 `e9eab646102844518ff48e44864f42b2a555aadc2b8fd86b5eaabe2d772a1d71`. Never share the built `.syx` |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-e2de6c5-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-e2de6c5-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.4.0.zip`: 0.3.2's machines and **SOPHIE** (`sophie.a64.rmp`) |
| Starter content | `sidecar-content-0.4.0.zip`: the same patches as 0.3.2 (also on the card) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the [sidecar-firmware 0.4.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.4.0) (the Pi), the [sidecar-mods 0.4.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.4.0) (the Rytm firmware) and the [A4 mod's release a4-v0.12](https://github.com/trigcondition/sidecar-mods/releases/tag/a4-v0.12) (the A4 firmware).

### Upgrading from 0.3.2

1. **Flash the Rytm firmware 0.4.0**, the build for your Rytm's OS ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). On 1.73 you can stay on 1.73. To move to 1.74: flash Elektron's stock 1.74 first, which proves recovery, then the Sidecar's 1.74 build; a 1.73 Rytm can also take the 1.74 build directly. You can go back with the stock file of the OS you want (both directions work with Elektron's files; Elektron offers only 1.74 now, so keep your own copy of 1.73). Back up every project before any OS change. Master FX needs it for the Rytm's pans and routing in through mode, and the Rytm fixes below are in it.
2. **Copy the new card files** over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).
3. **With an NVMe SSD on a Pi 5:** add `nvme=1` to the one line in `cmdline.txt`. From 0.4.0 the Pi only looks for an SSD when asked ([Fixed in 0.4.0](#fixed-in-040)).
4. **For SOPHIE:** upload `sophie.a64.rmp` from the user machines zip on the web page's User machines tab.

From 0.3.1 do the same. From 0.3.0, the Rytm firmware 0.4.0 replaces 0.3.1, so flash it and copy the card. From 0.2.0, follow [Upgrading from 0.2.0](#upgrading-from-020) with the 0.4.0 card and the Rytm firmware 0.4.0.

**With an Analog Four MKII:** flash the A4 firmware and connect it as on [Analog Four MKII](https://trigcondition.github.io/sidecar-expander/using/analog-four/#install). The same 0.4.0 card serves the Rytm and the A4.

### New in 0.4.0

On the Rytm:

- **OS 1.74 support.** The Rytm firmware comes in two builds, for OS 1.74 (what Elektron offers now) and for OS 1.73. Projects should carry over to 1.74 (checked in the code and the emulator, and a kit saved and reloaded on a real Rytm). The 1.74 build has run on a real Rytm ([Which OS](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/#which-os-174-or-173)).
- **Master FX.** A stereo chain after the Rytm's own effects: four slots (any insert type, SAT among them, and CHORUS, COMB, SPACE, RINGS, CLOUD and HALO, two of those at a time), a POST EQ (HPF, LPF, LOW, HIGH) and a level, with a stereo-linked lookahead limiter last, so a loud mix comes out whole. Saved per kit. **SRC RET** (the default) takes the Sidecar's voices and returns. **SRC MIX**, the through mode, also takes every Rytm track you take off ROUTE TO MAIN, after its filter, amp and drive, panned as on the Rytm, with a STEM TRIM (0 to -24 dB, default -6) before the sum. The Rytm's delay and reverb stay outside the chain. Set it on the Rytm's **MASTER** page (on the ring and in the SIDECAR MENU), on the touchscreen (Settings > Send FX > Master) or on the web page's Send FX tab. No p-locks or LFOs on it yet ([Master FX](https://trigcondition.github.io/sidecar-expander/using/master-fx/)).
- **The MIDI machine.** Machine 50 on every track sends the track's notes and locks as MIDI, to the Rytm's DIN out, the computer (USB-C) or USB MIDI devices on the Pi (USB-A). SRC: DST CHAN BANK SBNK PROG PB AT MW; SMPL: VAL1..4 and SEL1..4, four CCs of your choice ([MIDI machine](https://trigcondition.github.io/sidecar-expander/using/midi-machine/)).
- **The arpeggiator.** UP + FLTR opens the ARP page: MODE, SPD, RNG, GATE and SWNG, per sound, in time with the Rytm, on any Sidecar machine and the MIDI machine ([Arpeggiator](https://trigcondition.github.io/sidecar-expander/using/arpeggiator/)).
- **MD's own page.** The built-in MD shows ENGINE, TYPE and all 30 drum types, with each drum's controls named, instead of DIGIDRUM's old page ([MD](https://trigcondition.github.io/sidecar-expander/using/machines/#md)).
- **A preset browser for JUNO and 6-OP FM.** PAT (knob A of SRC) opens the bank list of the project's presets; FUNC + YES on it browses the card's `/JUNO` and `/DX7`, with FACTORY and ROM as folders. The first add fills the list with the built-ins at their PAT numbers, so a saved PAT keeps its preset ([JUNO](https://trigcondition.github.io/sidecar-expander/using/machines/#juno)).
- **DSP SAMPLE's SMP on knob A of SRC,** as on GRANULAR, WAVETABLE and MULTISAMPLE: it opens the same bank list. ENG moves to the SMPL page; saved sounds and locks are unchanged. MIX starts at 0 on a new sound, and the page shows the playhead ([DSP SAMPLE](https://trigcondition.github.io/sidecar-expander/using/machines/#dsp-sample)).
- **PAD OCT** in POLY CONFIG (knob G, -3..3): the CHRO pads reach C2..B5 only; PAD OCT moves them by octaves on that track ([POLY CONFIG](https://trigcondition.github.io/sidecar-expander/using/sequencer/#poly-config)).
- **Longer list knobs:** a list knob holds up to 36 names, 16 before.
- **SAT,** a new insert type: a saturator with three characters, TAPE, CONS and SOFT, with DRV, TONE and MIX, for a voice, a bus or the master chain ([SAT](https://trigcondition.github.io/sidecar-expander/using/insert-fx/#sat-tape-console-soft)).
- **Arp locks.** On a Sidecar seq track, hold a step and press FLTR: **LOCK ARP** locks the arpeggiator's MODE, SPD, RNG, GATE and SWNG (knobs A..E) for that step only. The touchscreen's ARP tool sets them too. They copy, paste and clear with the step ([Arp locks](https://trigcondition.github.io/sidecar-expander/using/arpeggiator/#arp-locks)).
- **List knobs step one entry a detent.** The recorder's source, insert A / B, FX TYPE and the other list knobs were far too quick; now the first turn after a rest steps at once, then one entry a detent. Thanks to the testers who reported it.
- **A JUNO preset picked in the bank list sounds at once.** It used to show at once but could sound only after a track switch.
- **The USER SLOTS page.** U1..U5's machines picked on the box's own screen: UP + YES, then the ring or the SIDECAR MENU ([The USER SLOTS page](https://trigcondition.github.io/sidecar-expander/using/user-machines/#the-user-slots-page)). On the Rytm and the A4.
- **SOPHIE,** a new user machine: metallic FM percussion with four operator models and a kick body, ring delay and a multimode filter. A port of [Sophie](https://github.com/mestela/schwung-sophie) v0.5.1 by Matt Estela (MIT) ([User machines](https://trigcondition.github.io/sidecar-expander/using/user-machines/#new-in-040-sophie)).

On the Pi:

- **OS updates for the Rytm through the Pi's USB-C MIDI port,** *in testing*. A setting, off by default (`usbmidi=os:on` in `cmdline.txt` or on the serial console; the web page's `/cmd` refuses it on purpose), lets Elektron Transfer or elkflash on a computer at the Pi's USB-C port send the Rytm an OS update through the Sidecar, so the Rytm does not need to be unplugged from the Pi. With it off, OS update messages are blocked as before. An interrupted upgrade is aborted rather than finished with a hole ([OS updates through the Sidecar](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#os-updates-through-the-sidecar)). From work by [Iced-Cream](https://github.com/Iced-Cream).
- **Tonverk `.elmulti` instruments in MULTISAMPLE,** beside `.sfz`. The format is not publicly documented, so the conventions we read it by are unverified ([MULTISAMPLE](https://trigcondition.github.io/sidecar-expander/using/poly-machines/#multisample)).
- **Samples load on first play.** Nothing is loaded whole when a project opens, so projects open faster; a sample comes in when a voice selects it or, for MULTISAMPLE, after its first note ([The pool RAM](https://trigcondition.github.io/sidecar-expander/using/pools/#the-pool-ram)).
- **A 1280x720 touchscreen layout,** the default on the Pi 5's Touch Display 2; `res=` in `/.rytm/display.txt` picks another ([Screen sizes](https://trigcondition.github.io/sidecar-expander/using/display/#screen-sizes)).
- **The NEON pass:** the render loops' heaviest parts (the voices, WAVETABLE, CLOUDSEED and the send effects) now use the Pi's vector unit: less CPU per voice, so more headroom for heavy kits. On a Pi 4 at boot, against 0.3.1: DAISYSP 35 % less, WAVETABLE 10 %, JUNO 8 %, PLAITS 6 %, 6-OP FM and GRANULAR 5 %; over a minute's play the render cores 3 to 6 % less, with no underruns.
- **Idle sleep on all four cores:** a cooler Pi; `/status` shows it as "idle" ([Keeping it cool](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#keeping-it-cool)).
- **Computer audio and MIDI over the Pi 5's USB-C,** in testing: on by default, `gadget=0` turns it off. A Pi 5 needs a USB-C power and data splitter or a header-pin supply for it ([USB audio and MIDI](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/#powering-a-pi-5-with-a-computer-attached)).

On a new box:

- **Analog Four MKII support.** The Sidecar's machines on the A4's tracks, through each voice's own analog filters, overdrive, amp and FX, with chords on any track, locks and LFOs on the machine's knobs, and the Sidecar's pages on the A4's screen with UP + YES. A4 mod build SA12 or later on OS 1.56, on a Pi 5 or a Pi 4. Everything, including what has run where and the limits: [Analog Four MKII](https://trigcondition.github.io/sidecar-expander/using/analog-four/). What may come next: [Analog Four roadmap](https://trigcondition.github.io/sidecar-expander/using/analog-four-roadmap/).
- **The box's name on the touchscreen.** With an A4 it says A4 CONNECTED or NO A4 and names its voices T1..T4 (splash, HOME, STATUS, REC, SCOPE, INSERT FX, VOICE, Sound), and the web page's Record tab lists T1..T4.

### Fixed in 0.4.0

The Rytm firmware:

- **The Sidecar's view on the SRC page no longer gets stuck after a BANK tap.** Tapping a BANK key while the Sidecar's view was on the SRC page left the view away until a Rytm restart. It now comes back after the bank menu, and after CLEAR / UNDO CLEAR.
- **A drawing race that could make the animated SRC pages flicker is fixed.** With a DSP SAMPLE or WAVETABLE track playing, the Rytm could draw stock's screen and the Sidecar's page at the same time, so stock's screen could show through between frames of the Sidecar's page. That race is closed. The flicker was rare and has not been reproduced on demand, so this fix is still being watched on a real Rytm.

The Pi:

- **NVMe probe opt-in: `nvme=1`.** On a Pi 5 the search for an NVMe SSD at boot could drop a Rytm that was already attached ([issue 11](https://github.com/trigcondition/sidecar-firmware/issues/11)). The Pi now looks for an SSD only with `nvme=1` in `cmdline.txt`.
- **A box that comes up at full speed is re-enumerated.** Overbridge audio needs USB high speed. A Rytm or A4 found at full speed used to fail ("cannot submit the first URBs") until a replug; now the Pi resets its port and tries again, up to three times. Behind an external hub there is no retry, and the log says to replug.
- **Pi 5 in 3 A mode: a note, not a warning.** With some 27 W adapters the Pi 5 reports 3 A mode. That only limits bus-powered USB devices to 600 mA; the Rytm and the A4 have their own supply. The warning is now for under-voltage only; 3 A mode alone is a note on the Power tile, in `/status` and in the log.
- **The box's name and voice names on the touchscreen,** not always the Rytm's (above).
- **Picking or clearing a sample on DSP SAMPLE no longer gives a dropout** (0.3.2's known issue). DSP SAMPLE's card reads, like the user-machine scan and the JUNO / FM lists, now run on the core that owns the card, not on the control core.
- **The host link is found by the USB product, not the vendor name,** so another Elektron box is never taken for the Rytm.

### Known issues in 0.4.0

- **An A4's screen froze once on a unit** and has not come back in ten tries to repeat it: the A4's sequencer and audio kept running, its UI stopped. If it happens, power-cycle the A4 and [report it](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#reporting) with the Sidecar's log.
- **Pi 5 computer audio over USB-C is in testing.** Please report whether your computer sees Sidecar | Expander and how it sounds.
- **The full-speed retry has not been needed on hardware yet:** every Rytm and A4 connection in our tests came up at high speed. If a box comes up at full speed and stays silent, replug it and send us the log.
- **Touch after a warm restart** may still not come back on some setups (0.3.2's known issue; a power cycle brings it back).
- **On the A4:** the limits on its page, among them the LFO destination lists keeping stock's names ([Limits](https://trigcondition.github.io/sidecar-expander/using/analog-four/#limits)).

## Sidecar 0.3.2

**It adds super basic native support for Digitakt and a starting point for other devices.** A Pi-only release: it goes with the **Rytm firmware 0.3.1**, so no Rytm flash is needed and nothing changes for Rytm users. Sidecar Mini stays at 0.1.0.

| Part | File |
|---|---|
| Rytm firmware | no change: the [Rytm firmware 0.3.1](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.3.1), build `rel0-3-1` in the browser patcher ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)) |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-77fd0ad-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-77fd0ad-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.3.2.zip`: the same machines as 0.3.1 |
| Starter content | `sidecar-content-0.3.2.zip`: the same patches as 0.3.1 (also on the card) |
| Checksums | `SHA256SUMS` on the release page |

Downloads: the [sidecar-firmware 0.3.2 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.3.2) (the Pi).

### Upgrading from 0.3.1

Copy the new card files over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay). The Rytm keeps its firmware 0.3.1.

From 0.3.0, flash the Rytm firmware 0.3.1 first ([Upgrading from 0.3.0](#upgrading-from-030)). From 0.2.0, follow [Upgrading from 0.2.0](#upgrading-from-020) below with the 0.3.2 card and the Rytm firmware 0.3.1.

### New in 0.3.2

- **Digitakt support, experimental.** A Digitakt mk1 with a mod plays Sidecar machines on its 8 tracks, one stereo mix comes back on its main output, and its FILTER and AMP pages control the Sidecar's. **This has run in an emulator only, never on a real Digitakt.** The steps are in [Digitakt (experimental)](https://trigcondition.github.io/sidecar-expander/developers/digitakt/). The mod is in the separate repository [trigcondition/sidecar-digitakt](https://github.com/trigcondition/sidecar-digitakt), with its own steps and risks, and the emulator is public: [analog-emu](https://github.com/trigcondition/analog-emu). Its state stays in `/.digitakt` on the card, apart from a Rytm's `/.rytm`.
- **Pi 5: Touch Display 2.** The 7" is tested; 5" support is added but untested here. It is rotated 270 by default (`dsi_rotate=90` for the other way up), with the 1024x600 UI centred. Thanks to [bandersong](https://github.com/bandersong) for the Touch Display 2 work ([sidecar-firmware PR #4](https://github.com/trigcondition/sidecar-firmware/pull/4)).
- **Device profiles.** A starting point for other devices: what the Sidecar assumes about the box it serves is now in one profile. For developers: [docs/device-profiles.md](https://github.com/trigcondition/sidecar-firmware/blob/v0.3.2/docs/device-profiles.md). This is a place to plug a port into, not official support for other boxes.

### Fixed in 0.3.2

- **Pi 5 with a Rytm: the Pi could stop at the first USB MIDI message to the Rytm.** A stack overflow: the engine's main object took up nearly all of the 128 KB stack, and a USB send ran out of room. That object now lives on the heap. A Pi 5 with a Rytm on 0.3.0 or 0.3.1 was likely affected: the released 0.3.1 Pi 5 image has that object on the stack at the same size, but it was not run with a Rytm to see it stop.
- **What was tested:** on 2026-11-01 this 0.3.2 Pi 5 kernel ran with a real Rytm and a Touch Display 2 7": voices, touch, 0 underruns. The Pi 4 ran the previous 0.3.2 commit for 45 minutes with the Rytm.
- **Card reads off the control core for the sample overview.** These reads held up the control core; they now run on the core that owns the card.

### Known issues in 0.3.2

- **Picking or clearing a sample on DSP SAMPLE can still give a dropout.** The stream's refill took up to 10 ms on the Pi 4 at our check. It is fixed in 0.4.0.
- **Touch after a warm restart** may not come back on some setups (a power cycle brings it back; the web page still works). Untested on the 7".
- **Going back from a later 0.4.0 card:** FM lists read clean, but an edit on 0.3.2 drops 0.4.0's voice data.
- **Digitakt:** the voices never pass through the Digitakt's filters, FX or track levels, a track's mute stops its trigs but not a tail, and the level may be low. See [What works now](https://trigcondition.github.io/sidecar-expander/introduction/what-works-now/#new-in-032).
- Everything in [Known issues in 0.3.1](#known-issues-in-031) still applies.

## Sidecar 0.3.1

**A fix release for 0.3.0.** It goes with the **Rytm firmware 0.3.1**. Sidecar (Pi) only: Sidecar Mini stays at 0.1.0.

| Part | File |
|---|---|
| Rytm firmware | `core-0.1.elemod` + `rytm-sidecar-0.3.1.elemod` (elekloader, OS 1.73, GPL-2.0-or-later), or build `rel0-3-1` in the browser patcher. Both give one `.syx` with SHA-256 `a203db27201aabbdaa285ccb7c40a168075206c0ce91477671fcfae729c3df3c` ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share the built `.syx`: it holds Elektron's firmware |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-82566ee-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-82566ee-1024x600.zip` for **1024x600** HDMI displays, each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.3.1.zip`: the same machines as 0.3.0 |
| Starter content | `sidecar-content-0.3.1.zip`: the same patches as 0.3.0 (also on the card) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the [sidecar-firmware 0.3.1 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.3.1) (the Pi) and the [sidecar-mods 0.3.1 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.3.1) (the Rytm firmware).

### Upgrading from 0.3.0

1. Back up your Rytm projects with Transfer.
2. Build and flash the Rytm firmware 0.3.1 ([Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)).
3. Copy the new card files over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).

From 0.2.0, follow [Upgrading from 0.2.0](#upgrading-from-020) below with the 0.3.1 files.

### Fixed in 0.3.1

- **Dropouts when loading user machines, presets and multisamples.** This card work ran on the control core, which then missed its deadlines. It now runs on the core that owns the card. Switching kits, machines and multisamples no longer drops out.
- **Send FX after a kit switch.** After a pattern on another kit, a track kept the old kit's send FX values until its next trig, and a track with no trigs kept them for good. Each track now follows the new kit at once. This fix is in the Rytm firmware.
- **The black box.** The Pi now writes its whole log to the card, `/.rytm/blackbox.log`, so the last seconds before a crash or a dropped Rytm link are still there afterwards. Please send it when you report a crash ([The black box](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#the-black-box)). Paired clients can read it with `GET /blackbox`.

### Known issues in 0.3.1

- **Uploading plugins or a rescan while playing can still cause short dropouts.** The scan of `/Plugins` still runs on the control core. Do it while the sequencer is stopped.
- Everything in [Known issues in 0.3.0](#known-issues-in-030) still applies.

## Sidecar 0.3.0

**Sidecar 0.3.0 is an early-tester release.** It brings many new base features at once: poly tracks with the Sidecar's own sequencer, new machines, projects kept by the Rytm's slot, pools, bundles, inserts, a sampler, a song recorder, a pairing code for the web page and more. Most of it is tested in the emulator and on the Mac; a part of it has run on a real Rytm with a Pi 4 (see [What works now](https://trigcondition.github.io/sidecar-expander/introduction/what-works-now/#new-in-030)). **Your feedback is what we need most**: what works, what does not, what feels clumsy ([how to report](#how-to-report)).

It needs the **Rytm firmware 0.3.0**, made in the browser patcher (or with elekloader) from your own stock OS 1.73 file. **Your Rytm may run OS 1.74:** the patched file is a whole OS (1.73 plus the Sidecar mods), so sending it replaces 1.74 - no separate downgrade. You only need Elektron's stock OS 1.73 file as the input (from Elektron's download page). Your projects carry over: 1.74 only added Outbox support and did not change the project format. Sidecar (Pi) only: **Sidecar Mini (Teensy 4.1) stays at 0.1.0** with its own Rytm build.

| Part | File |
|---|---|
| Rytm firmware | `core-0.1.elemod` + `rytm-sidecar-0.3.0.elemod` (elekloader, OS 1.73, GPL-2.0-or-later). Build the `.syx` from your stock OS 1.73 file on the elekloader page with the version set to 1.73; the result's SHA-256 is `893ed9a5fc27ab18687c1ea95d7a07f4ff4b23fde235173ce332e54055a733ab` ([Patch and flash the Rytm](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)). Never share the built `.syx`: it holds Elektron's firmware |
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | two SD card zips: `sidecar-pi-sd-a5733aa-800x480.zip` for **800x480** displays (and DSI or no display), `sidecar-pi-sd-a5733aa-1024x600.zip` for **1024x600** HDMI displays such as the GeeekPi 7" (EP-0194), each with its `.sha256`; `BUILD-INFO-pi.txt` names the commit and both kernels. Copy one zip's contents to a FAT32 card; it boots the Pi 4B and the Pi 5 ([Install](https://trigcondition.github.io/sidecar-expander/getting-started/install-pi/)) |
| User machines (Pi) | `sidecar-pi-plugins-0.3.0.zip`: the six starters (ACID, WAVEPAD, METAL, SNARE, PLUCK, GRAIN) and, new, NUSAW, VOX, HUSH1, RAFFO and MD as `.a64.rmp` |
| Starter content | `sidecar-content-0.3.0.zip`: the same patches as 0.2.0 (also on the card) |
| Checksums | `SHA256SUMS` on each release page |

Downloads: the Sidecar (Pi) files on the [sidecar-firmware 0.3.0 release](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.3.0), the Rytm firmware (the two `.elemod` files with `SHA256SUMS`, `LICENSE`, `NOTICE`, `TOOLCHAIN.txt` and elekloader's source) on the [sidecar-mods 0.3.0 release](https://github.com/trigcondition/sidecar-mods/releases/tag/v0.3.0). 0.1.0 and 0.2.0 stay on the [sidecar-expander releases](https://github.com/trigcondition/sidecar-expander/releases).

### Upgrading from 0.2.0

1. Back up your Rytm projects with Transfer.
2. Build and flash the Rytm firmware 0.3.0 ([Patch and flash](https://trigcondition.github.io/sidecar-expander/getting-started/patch-and-flash/)).
3. Copy the new card files over the old ones (your samples, recordings, `/Plugins/` and `/.rytm/` stay).
4. Start both. At the first start the Sidecar moves your projects' files to their Rytm slots by itself; where two projects share a name it asks once, when you open one.
5. Open `http://sidecar.local` and pair your browser with the 8-digit code on the Rytm (SIDECAR MENU > WEB UI) or the touchscreen ([Pairing a browser](https://trigcondition.github.io/sidecar-expander/using/web-ui/#pairing-a-browser)).

### New in 0.3.0

**Sequencer and machines**
- **Poly tracks on every Sidecar machine** ([Poly mode](https://trigcondition.github.io/sidecar-expander/using/sequencer/)): chords, up to 8 pages, trig conditions, p-locks, step preview, copy / paste, per pattern; **POLY CONFIG** in the Rytm's track menu; seeded randomness; the top 8 sequencer pages (direction, speed, scale and key, random notes, ratchets and arps, slides, the FX column).
- **NOTE EDIT:** turn DATA to walk the notes, A..E edit the one in focus, which always stays in view; select, delete, undo. TURN OFF closes the poly page at once; making the track poly again asks **RESTORE n NOTES?**
- **The poly SEQ page's keys:** UP / DOWN are the Rytm's (the CHRO pads' range: 4 semitones a press, C2..B5), **FUNC + DOWN** opens the track menu, **FUNC then YES** is UNDO, YES + PLAY / YES + SCENE quick saves reach the Rytm. The poly SEQ, UP + FX, UP + AMP and UP + LFO pages replace the Rytm's page. The Rytm-screen keyboards name each octave's C.
- **Poly machines** MULTISAMPLE, WAVETABLE, GRANULAR ([Poly machines](https://trigcondition.github.io/sidecar-expander/using/poly-machines/)); very short MULTISAMPLE trigs always sound.
- **MD built in**, in DIGIDRUM's place: DIGIDRUM is gone, and its tracks play MD. From the Rytm, 11 drum types on knob 1 until a later Rytm firmware brings MD's own page with all 30; the MD user machine in a U slot already shows the full page ([MD](https://trigcondition.github.io/sidecar-expander/using/machines/#md)).
- **CHOP**, a new machine: one sample cut into up to 64 slices (GRID, TRANSIENT, LAZY tapping, by hand), played from the trigs, the CHRO pads and poly tracks, with a slice editor on the Rytm and the touchscreen ([CHOP](https://trigcondition.github.io/sidecar-expander/using/chop/)).
- **Four new user machines:** NUSAW (supersaw), VOX (a singing vocal tract), HUSH1 (SH-101-style mono) and RAFFO (four oscillators into a ladder filter), in the plugins zip ([User machines](/sidecar-expander/using/user-machines/)).
- **DSP SAMPLE** picks its sample with SMP (knob D of its SMPL page); FUNC + YES on its SRC page opens the browser.

**Projects, kits and files**
- **Projects belong to the Rytm's slot**, not its name: a one-time move; SAVE AS, SAVE TO and copy / paste take the Sidecar files along; CLEAR and DELETE put them in the **project trash** (restore on the web page and the touchscreen; 64 entries, the oldest dropped) ([Projects and bundles](https://trigcondition.github.io/sidecar-expander/using/projects-bundles/)).
- **Bundles:** export to the card (`/Bundles`), import into a chosen slot ("to slot" on the web page; replace moves the old files to the trash), import from a USB stick, Delete for a bundle or an unfinished `.part`. A bundle holds only the Sidecar's side: put the Rytm project into the slot yourself.
- **Kits follow the Rytm's SAVE KIT / RELOAD KIT** (YES + KIT / NO + KIT, the KIT menu): the Sidecar's LFO and INSERT settings per kit. GRANULAR's picks are kept per project.
- **NO + KIT / PATTERN reload** works on the Sidecar pages too; NO alone still goes back (it acts when you let go).
- **Pools and the sample library**, **storage** (USB drives FAT32 / MBR in a blue port, NVMe on the Pi 5), the **RAM store** (no card access on kit and pattern changes, safe in a power cut).

**Sound, recording, screens**
- **SPACE**, a new send effect: a Space Echo-style tape echo with three heads, REPEAT into tape saturation (dub throws), wow and flutter, a spring reverb and tempo sync ([SPACE](https://trigcondition.github.io/sidecar-expander/using/send-effects/#space-pi)).
- **AMP**, a new insert effect: Neural Amp Modeler amp and pedal captures on a voice. Put your own A2-Lite `.nam` / `.namb` files (for example TONE3000's A2 downloads) in the card's `/NAM/` folder; up to 6 play at once ([AMP](https://trigcondition.github.io/sidecar-expander/using/insert-fx/#amp-amp-captures-nam)).
- **Insert FX, FX buses and the OUT route** (stereo to the Rytm's main mix); the **sampler** and **auto-sampler**; the **song recorder** with UNDO REPLAY.
- **The recorder:** take names with the date, a big buffer, a speed warning before a take that may be too much for the drive, recording to a USB stick ([Recorder](https://trigcondition.github.io/sidecar-expander/using/recorder/)). Samples stay on the SD card for now.
- **The touchscreen** in two themes and two sizes (optional), **UP as the Sidecar key**, the SIDECAR MENU, the KEYS page, the combo map; the touchscreen's SEQ grid behind every page.

**Security and reliability**
- **The pairing code, on by default** ([Pairing a browser](https://trigcondition.github.io/sidecar-expander/using/web-ui/#pairing-a-browser)): pair a browser once with the 8-digit code shown on the Rytm (SIDECAR MENU > WEB UI, the SIDECAR page with UP + T10, a popup when the Rytm connects while nothing is paired) or the touchscreen; **Show it on the Rytm** on the page; the WEB UI menu (WEB UI ON / OFF, CODE, PAIRED DEVICES, NEW CODE, FORGET DEVICES). `/status`, `/health` and the log stay open. Tools such as `sdboot.py` pair once with `SIDECAR_PAIR_CODE`.
- **Temperature:** the Pi lowers its clock to 600 MHz at 78 °C (`socmaxtemp=78`) and raises it again at 75 °C; between 78 and 80 °C a quiet `CLOCK LOWERED` on STATUS, from 80 °C a warning that says "clock lowered". A case fan helps a lot (measured: 72 °C to 56 °C) ([Keeping it cool](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#keeping-it-cool)).
- **Fewer underruns:** no card reads on the control core while samples load or on MD's per-step locks.
- **The crash note:** after an unexpected restart the Pi writes why to `/.rytm/prevboot.txt` on the card, for bug reports ([After an unexpected restart](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#after-an-unexpected-restart)). The Rytm firmware reports a stuck screen (the freeze probe) in the Sidecar's log.
- **Pi 5:** the same card boots the Pi 4B and the Pi 5; the Pi 5's HDMI picture is scaled.

**Not in 0.3.0:** REMOTE KEYS (a development build only); FREEZE (planned). The Rytm MIDI bridge is in, off by default, for development.

### Known issues in 0.3.0

- **The Rytm shows DIGIDRUM's page for MD**, with 11 drum types on knob 1. MD's own page (ENGINE, TYPE, all 30 types) comes with a later Rytm firmware. Meanwhile the MD user machine in a U slot shows the full page.
- **Export to a USB stick is off.** The end of a stick export hung the Pi in a test. Export to the card, then copy the bundle to the stick yourself. Import from a stick works.
- **The Sidecar's audio to the Rytm stayed silent after a Pi restart**, once (the Rytm's audio still reached the Pi). Restart the Rytm. A fix that notices and restarts it is planned.
- **The Rytm's screen froze twice** on an earlier release candidate, after bursts of key and pad presses (REMOTE KEYS, now left out, is the main suspect). The release firmware has a freeze probe: if the screen stops for over 2 seconds, the Sidecar's log says `FREEZE PROBE` and where. Please report it with the log.
- **Pi 5 HDMI:** the picture is scaled to 1920x1080, so it is slightly soft.
- **The pads reach C2..B5** in CHRO mode (UP / DOWN move them 4 semitones a press). For other notes use the NOTE knob, NOTE EDIT, a MIDI keyboard or the touchscreen. PAD OCT is planned.
- **DSP SAMPLE picks its sample differently** from WAVETABLE and MULTISAMPLE: knob D of its SMPL page, not knob A of SRC. A later version may line them up.
- **The pairing code's popup on the Rytm** may stay up after a key press on the Rytm's own screen; it ends by itself after 30 seconds.
- Everything from the 0.2.0 and 0.1.0 known issues that is not fixed still applies: see [Troubleshooting and known issues](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/).

### How to report

Use the **Tester report** form under [Issues](https://github.com/trigcondition/sidecar-expander/issues/new/choose). Name the Rytm firmware (0.3.1) and the Sidecar build (`BUILD-INFO-pi.txt`), and add:

- **the steps:** what you pressed, in order, what you expected and what happened; whether it happens again;
- **`/status`:** save `http://sidecar.local/status` right after the problem (open without pairing);
- **the log:** `http://sidecar.local/log`, saved soon after (it holds the last half minute or so);
- **after a restart by itself:** `/.rytm/prevboot.txt` from the card.
- **after a crash or a dropped Rytm link:** `/.rytm/blackbox.log` from the card ([The black box](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#the-black-box)).

See [Troubleshooting](https://trigcondition.github.io/sidecar-expander/using/troubleshooting/#reporting).

## Sidecar 0.2.0

**Sidecar 0.2.0**: one SD card for the **Raspberry Pi 4B and the Raspberry Pi 5**, the Pi 5's HDMI display, DSI auto-detect, a faster web page over Wi-Fi and a power warning. It needs the same Rytm build as 0.1.0: **rui1027d** (or sfx1021 without the remote pages). A MINOR step (semantic versioning): new boards and features, nothing removed.

**Sidecar Mini (Teensy 4.1) stays at 0.1.0.** 0.2.0 has no Teensy build: Sidecar Mini users keep (or download) `sidecar-teensy41-454d38b2.hex` and `sidecar-mini-plugins-0.1.0.zip` from the [0.1.0 release](https://github.com/trigcondition/sidecar-expander/releases/tag/v0.1.0). The Mini works with the same Rytm build.

| Part | File |
|---|---|
| Sidecar (Raspberry Pi 4B and Pi 5, one card) | `sidecar-pi-sd-f4b85f8.zip`: copy its contents to a FAT32 card; the same card boots both boards. `BUILD-INFO-pi.txt` names the commit and both kernels |
| Starter user machines (Pi) | `sidecar-pi-plugins-0.2.0.zip`: ACID, WAVEPAD, METAL, SNARE, PLUCK, GRAIN as `.a64.rmp` (MIT), the same files as 0.1.0; they load on the Pi 4B and the Pi 5 |
| Starter content | `sidecar-content-0.2.0.zip`: `/JUNO/Factory/` and `/DX7/`, the same patches as 0.1.0 (also on the card) |
| Checksums | `SHA256SUMS` |
| Sidecar Mini (Teensy 4.1) | unchanged: the 0.1.0 release's `sidecar-teensy41-454d38b2.hex` |
| Rytm mods | unchanged: `rui1027d` / `sfx1021`, patched from your own stock OS 1.73 file (PATCHER.md) |

### New in 0.2.0

- **One card for the Pi 4B and the Pi 5** (in testing): `config.txt` has a `[pi4]` and a `[pi5]` section and each board reads only its own boot files (Pi 4: `sdboot.img` and `engine.img` as in 0.1.0; Pi 5: `kernel_2712.img`). The Pi 4 boots with exactly the 0.1.0 settings. The Pi 5 build itself is tested on hardware; the shared card is being tested on both boards now.
- **Raspberry Pi 5** (tested on hardware) (2026-10-19): the Rytm over USB (replug included), the voices and send effects, the remote pages, `sidecar.local` over Ethernet and Wi-Fi. The Pi 5 is a **standalone** Sidecar for now: its USB-C port is power only (no USB audio or MIDI to the computer).
- **Pi 5 HDMI display** (tested on hardware): the 800x480 UI scaled to the Pi 5 firmware's 1920x1080 picture, with USB touch. `hdmi_force_hotplug=1` (on the card) is needed; connect the display to micro-HDMI 0 before power-on. The picture is slightly soft (scaled).
- **DSI displays found by themselves** (in testing): the official 7" display v1 and compatibles, on the Pi 4 through the firmware (as in 0.1.0) and on the Pi 5 driven by the engine (CAM/DISP 0 or 1, no `config.txt` line). With no DSI panel answering, the Sidecar uses HDMI. Not yet run on hardware.
- **The web page over Wi-Fi** (in testing): the page is sent compressed (121 KB to 39 KB), a stalled connection is dropped after 3 s (was 5 s), the page sends at most 2 requests at once and retries a "503 busy". `/status` and the log count the connections.
- **Power warning** (in testing): the Pi reads its supply's state (under-voltage, throttling; on the Pi 5 also the USB-PD current) at boot, on a change and once a minute: in the log, on the web page's **Power** tile with a warning, and in red on the display's bottom line. The warning names the board's official supply: on a Pi 4 "use the official 15 W (5.1 V 3 A) supply" (display `POWER TOO WEAK: use 15 W supply`), on a Pi 5 "use the 27 W (5 V 5 A) adapter directly" (`POWER TOO WEAK: use 27 W adapter`).
- **Wi-Fi firmware for both boards** on the card (`/firmware/`, the same Raspberry Pi files under each board's names, with the Cypress licence). Still no Wi-Fi settings on the card: Wi-Fi is off until you set it up.

### Hardware: Pi 4B or Pi 5

| | Raspberry Pi 4B | Raspberry Pi 5 |
|---|---|---|
| Use | **with a computer**: also the Sidecar's USB-C audio and MIDI interface | **standalone**: no USB audio or MIDI to the computer yet |
| Supply | official 5.1 V 3 A USB-C | official **27 W** USB-C, plugged in directly (not through a hub) |
| HDMI display | 800x480, sharp | the UI scaled to 1920x1080: works, slightly soft |
| DSI display | expected (firmware), being confirmed | in testing |
| Wi-Fi | works | works (tested) |
| Kernel update | card swap (or `sdboot.py` with `sdport` on) | card swap only |

### Known issues in 0.2.0

- **Pi 5: no USB audio or MIDI to the computer.** Its USB-C gadget is left out of this build: even Raspberry Pi OS's own USB gadget did not connect on our Pi 5 powered from a computer. Use a Pi 4B for computer audio.
- **Pi 5: use the official 27 W supply directly.** Fed from a hub port the Pi 5 ran in reduced-power mode, and Wi-Fi and the web page became slow (pages of 5 s, "503 busy"). The power warning says so when it sees it.
- **Pi 5 HDMI**: the firmware always sets 1920x1080, so the 800x480 UI is scaled (slightly soft). The `framebuffer_width`, `framebuffer_height` and `hdmi_*` mode lines under `[pi5]` do nothing on the Pi 5 and are harmless; only `hdmi_force_hotplug=1` matters.
- **Pi 5 DSI** has not been run on hardware yet; Touch Display 2 is not supported on either board.
- **Pi 5 updates** are by card swap only (no network update on the Pi 5 yet). If a Pi 5 shows its boot diagnostics screen, update its bootloader with Raspberry Pi Imager.

Everything from the 0.1.0 known issues still applies: see KNOWN-ISSUES.md.

## Sidecar 0.1.0

**Sidecar 0.1.0**, the first public tester release of Sidecar | Expander. It needs the Rytm build **rui1027d** (or sfx1021 without the remote pages). Version numbers follow semantic versioning from now on: see [Versioning](#versioning).

Tester release of Sidecar | Expander. Sidecar Mini (Teensy 4.1) and the Rytm mods: Monday 2026-10-19. Sidecar (Raspberry Pi 4B) SD card package: Tuesday 2026-10-20.

| Part | Build |
|---|---|
| Rytm mods | `rui1027d` (default: the mods plus the remote pages, the connect screen and the FX return on IN L/R, for Sidecar Mini and Sidecar), `sfx1021` (the mods without the remote pages). Patch your own stock OS 1.73 file: see PATCHER.md |
| Sidecar Mini (Teensy 4.1) | `sidecar-teensy41-<commit>.hex`, the USB-host build of the test line (sidecar-1023); `BUILD-INFO-teensy.txt` names the commit |
| Sidecar (Raspberry Pi 4B) | `sidecar-pi4-sd-<commit>.zip`, the SD card file set of the test line; `BUILD-INFO-pi.txt` names the commit and the kernel |
| Starter content | `sidecar-content-0.1.0.zip`: `/JUNO/Factory/` (128 Juno-106 factory patches) and `/DX7/` (three 32-voice banks) for the card's root, with README and NOTICE (MIT sources: AMY, Mutable Instruments Plaits); also inside the Pi's SD package |
| Starter user machines | ACID, WAVEPAD, METAL, SNARE, PLUCK, GRAIN: `.rmp` for the Teensy, `.a64.rmp` for the Pi (MIT) |

> The first version is based on Analog Rytm MKII OS 1.73. OS 1.74 will be supported after testing. The remote pages were tested on a real Rytm with the Pi and the Teensy on 2026-10-18. On OS 1.74, first flash the stock OS 1.73 `.syx` with Transfer, then patch it. Keep the stock OS file at hand to go back; where things are stored: the send FX settings and the Sidecar machine choices are in the Rytm's kit; the Sidecar's per-project and per-kit files (slot lists, sample pool, JUNO / FM lists, LFOs) are on the Sidecar's card. Back on the stock OS your projects still load: the send FX values are ignored and tracks on Sidecar machines show them as missing.

### New in 0.1.0

Tested on hardware on 2026-10-19: the SRC view (`rui1027d`, also after a USB replug), machine pages only on the SRC page, the Pi's USB audio (no clicks at the stream's start, 5 minutes clean), JUNO presets and PAT.

Tested on hardware: the connect screen, SCOPE, the REC page and playback, HALO, the FX return on IN L/R, the Sidecar Mini's stereo USB audio and the Mini recorder. The rest of this list is being tested now (in testing).

- **LFOs** (in testing): 8 on the Pi, 4 on the Mini, global and routable to a voice's parameters (V1..V8) or the send FX's P2..P5 (FX1 / FX2); saved per kit; waves SINE, TRI, SAW+, SAW-, SQR, S&H, RND and **DESIGN** (16 steps, each HOLD, RAMP or SMTH, with presets); free or synced rates; retrig FREE / TRIG / PLAY. The **LFO page** on the Rytm opens with **TRK + LFO**; both web UIs have an LFO tab. The LFOs never touch the Rytm's own parameters (no MIDI CC).
- **SRC view** (`rui1027d`, tested on hardware, also after a USB replug): with it the machine pages leave the TRK + YES list (SIDECAR, SYSTEM, LFO, REC, SCOPE) and show here; on a track with a Sidecar machine (JUNO, 6-OP FM, PLAITS, DSP SAMPLE and GRAIN), the Rytm's own SRC page shows the Sidecar's machine page with its graphics, drawn from the Rytm's own values. Every key and knob stays the Rytm's (edits, p-locks, kits, saving); the bottom bar names the last knob turned. The machine list, popups, PERF and holding TRK or BANK show the stock screen.
- **Voice pages by track** (tested on hardware on the Pi): pages are named BD, SD, ... instead of V1..V8; meters and SCOPE sources in track order. Twelve tracks can choose a Sidecar machine and eight sound at once; RS/CP, MT/HT, CH/OH and CY/CB share a voice like the Rytm's own pairs.
- **JUNO / FM presets** (tested on hardware on the Pi): PAT steps through the project's list (up to 127, p-lockable), filled with LOAD TO PROJ or Save current; otherwise the factory list.
- **REC page channel picking** (Pi, in testing): the trig keys choose the recorded channels (T1..T8 tracks, T9 MAIN, T10 / T11 IN or FX L / R; blue recorded, orange not). Playback: B pushed plays, B turned picks the channel, C the take, D the level.
- **Remote pages** (in testing): NO on SIDECAR leaves; DSP SAMPLE's MOD is a stepped list again (ONE LOOP SLICE GRAIN STRCH PLUCK WAVE; GRAIN shows POS SIZ DNS); unused knobs of user machines as hatched boxes on the Rytm's own SRC page and SMPL page 2; JUNO / FM preset names appear at once; the machine pages follow the Rytm instantly; the Rytm reports its active kit (for the per-kit LFOs).
- **Sidecar Mini:** stereo USB audio to the computer (tested on hardware) with USB MIDI back (in testing); a slimmer memory layout; the recorder's 32 KB buffer is shared with USB audio, so USB audio pauses while the recorder is armed or records (without PSRAM). The 20 / 12 multichannel mode is not in this release (in development). Recording without PSRAM needs a fast SD card.
- **Sidecar (Pi):** DSI touchscreens (the official 7" display v1 and compatibles such as the OSOYOO 7" DSI V4.0: expected, being confirmed; Touch Display 2 is not supported), the Wi-Fi settings page, the IN L/R source switch, computer audio and MIDI.
- **Wi-Fi without a cable** (Pi, in testing): put `sidecar-wifi.txt` (`ssid=` and `psk=`, optional `band=2g|5g|any`, `open=1`) at the card root; the Pi imports it at the next boot, stores only the derived key, deletes the file, and falls back after 90 s if the network does not come up. Errors go to `sidecar-wifi-error.txt`. 2.4 GHz is the default band. The web page's Wi-Fi settings are the alternative. Never share the card while the file is on it.
- **Reconnect:** on every reconnect the voices are released and the FX tails cleared.
- **The version shows** on the SYSTEM page (`SYSTEM 0.1.0`), the Pi's display and web page, and the Mini's console.

### Versioning

From 0.1.0 on, Sidecar uses semantic versioning (`MAJOR.MINOR.PATCH`), one number for Sidecar and Sidecar Mini:
- **PATCH** (0.1.1): fixes only;
- **MINOR** (0.2.0): new features (and, before 1.0, anything that changes how a setup behaves);
- **1.0.0** comes after the testers' feedback.

The Rytm builds keep their own names (`rui1027d`). Each version's release notes name the Rytm build it needs: flash that one, not just the newest.

### Earlier in the 0.1.0 line

Tested on hardware on 2026-10-18 unless marked "in testing".

- **FX return on IN L/R** (`rui1027d`): the Rytm's delay + reverb return on the Overbridge IN L/R instead of its audio inputs (Sound tab: IN L/R source); the recorder names those files FX_L / FX_R and SCOPE shows the source FX. Never send those channels back into the Rytm through the computer.
- **Sidecar Mini computer audio:** stereo USB audio to the computer.
- **Voice pages follow a machine change at once** (`rui1027d`; in testing).
- **Connect screen** (`rui1027d`): when the Sidecar comes up, the Rytm shows CONNECTED, the voices and effects, and the Pi's address for 3 seconds. Transport and pads keep working under it.
- **SCOPE and meters:** the Rytm's output, a voice or the inputs as a live waveform, with twelve peak meters.
- **REC page** (Pi and Sidecar Mini): arm, record and stop from the Rytm; the take's time in large digits, the free space and the meters.
- **Playback** (Pi): one channel of a take into the Rytm's MAIN, from the REC page (B, C, D) or the web page's Record tab. Picking another take with C while one plays can glitch once; a fix is on the way.
- **Status pages catch every knob;** SCOPE and REC use their own encoders.
- **Sidecar Mini recorder:** the Rytm's Overbridge stream to the Teensy's card, stereo on a stock Teensy with a fast SD card (A1/A2, U3/V30): 24-bit for 70.8 s and 16-bit for 62.4 s with 0 dropped blocks. Stems with PSRAM are in testing.
- **HALO:** a lush modulated plate reverb with FREEZE (DCY at 127) and SHIMMER, on both Sidecars, 8 KB of RAM per slot. Knobs DCY, MOD, TONE, SHIM. On the Mini about 5.7 % CPU per slot.
- **Smaller NoisePlethora packages** and the slot reasons !ROOM, !CRSH, !TIME on the Rytm.
- **Web UIs:** choice buttons as segmented toggles that show the device's own state (pending, confirmed or put back).
- **"Sidecar Mini"** as the Teensy's USB name.
- In testing: the DSP SAMPLE waveform page and machine graphics (FM algorithm, JUNO envelope, GRAIN's cloud); voice pages only for tracks on a Sidecar machine; the PSRAM plugin code space on the Mini; the Pi's Wi-Fi settings page (scan, connect and save, 90 s fallback).

### New in 1021

- **Two names:** the Teensy 4.1 build is **Sidecar Mini**, the cheap way to get started; the Raspberry Pi 4B build is the full **Sidecar**. Projects move from the Mini to the Sidecar (same per-project files; install the Pi version of each user machine). See [Sidecar Mini or Sidecar?](https://trigcondition.github.io/sidecar-expander/introduction/pi-vs-teensy/)

- **SIDECAR everywhere on the Rytm.** The sample browser's folder is now **SIDECAR** (was TEENSY), and the slot menu's popup reads **NO SIDECAR** when no Sidecar answers.
- **Remote pages that leave the Rytm playable** (from `rui1022`; tested on hardware with the Pi): a page catches only the keys and knobs it uses. PLAY, STOP and RECORD always reach the Rytm; the pads, mutes, FILL and tap tempo work as usual; keys that open stock screens stay with the Sidecar. On the status pages the knobs edit the stock parameter underneath. With a Sidecar firmware older than the key masks, every key except PLAY, STOP and RECORD goes to the Sidecar.
- **Remote pages in the Rytm's own font** (Pi and Teensy; tested on hardware). Every letter on the Sidecar's pages is drawn by the Rytm itself, with its own font, at the stock screens' sizes and places. The layout follows the stock pages: dials, labels, title and bottom bar in the same spots.
- **Two status pages:** SIDECAR (the 8 voices and their machines, FX1 / FX2 with TYPE and PRE / POST) and SYSTEM (U1..U5, the recorder, the Rytm's audio stream and underruns, the render cores' load, and the network address, never a network name or key). The Mini has no network line.
- **A faster remote UI.** A knob turn shows at once (the Rytm echoes the value in the bottom bar itself), and the Sidecar's frame follows about 25 ms after a turn (was 75 ms). Fast turns never jump back.
- **Pi: large folder uploads** no longer fail with network errors; one summary line and a Retry failed button. (Tested on hardware.)
- **Pi display:** restyled with the web page; the home page's touch test can be hidden (**Touch works – hide**, a toggle on the About page, `touchtest=` in `/.rytm/display.txt`); brightness 5-100 %, with the darkest setting still readable.
- **Pi Wi-Fi:** joins on the first boot (tested on hardware), and a watchdog rejoins after a dropout.
- **Restyled web page and Teensy console:** black and white with one green accent.
- **Reasons instead of a bare "!".** A machine that cannot play now shows why: for example `!ROOM` when there's no code space left, `!CRSH` after a crash, `!TIME` after a timeout and `!MISS` for a missing package. The web console shows the full reason, such as "no room: needs N B, M B free".
- **Pi: computer audio and MIDI over USB-C.** Plug the Pi's USB-C into a computer: the Rytm's tracks arrive as a multi-channel audio device, with MIDI both ways. Switched on in the web page's Sound tab. (Tested on hardware.)
- **Pi: sample pool and presets.** The Pi now has the Teensy's per-project sample pool, the JUNO and FM lists, and user machine presets, with a **Pool & presets** page on `sidecar.local`. (Tested on hardware.)

### From 1020 (fixes from the 1019 hardware test)

- **The machine list's arrows no longer assign.** Moving through the list could fill every user slot with the same machine (METAL in every slot). The Rytm no longer reports a slot while a preview is open, and a choice clears the old tag.
- The **6-OP FM** patch name no longer shows twice while scrolling.
- A Sidecar with no `/Samples` folder on its card no longer crashes when the Rytm loads a project.
- The Pi's send FX load figure on the console is right again (it read tens of percent for 1-2 %).

### From 1019

- **Stepped list knobs.** Knobs that pick from a list step one item a detent, like the Rytm's FILTER TYPE, with the item's name where the dial was: ENG of PLAITS, DIGIDRUM, DAISYSP and DSP SAMPLE, DAISYSP's INP and OUT, DSP SAMPLE's MOD, the PAT knobs of JUNO and 6-OP FM, user machine lists, and on the SEND FX pages TYPE, ROUTE (PRE / POST) and selectors such as STUTTER's ENG and LEN.
- **Slot fingerprints from the project.** A user slot finds its machine from the project's own sounds, also in a project made on another Sidecar.
- **Send effects CRUSH and RINGMOD**, on the Teensy and the Pi; the Teensy's CHORUS and COMB run block by block (about 4-5 % CPU).
- **Pi recorder:** multitrack recording to the SD card, a Record tab on `sidecar.local`, REC on the display, and per-effect FX1 / FX2 tracks.
- **Pi Wi-Fi** (in testing): joins a WPA2 network from the console. Off in the SD card package.
- The web page limits its connections so the engine never starves; the Teensy web console gained user machine tabs.

### Tested on hardware or in the emulator

Tested on a real Rytm MKII on 2026-10-18 (the test line): the connect screen, SCOPE and meters, the REC page and playback on the Pi, the status pages catching every knob, the key pass-through, the Mini recorder (stereo, fast card), HALO (heard; measured on the Teensy), the smaller NoisePlethora packages with their slot reasons, the web UIs' state buttons, the "Sidecar Mini" USB name, folder upload, the Pi's computer audio and MIDI, the FX return on IN L/R (SCOPE on the Mini), the Mini's stereo USB audio (heard in a DAW); the remote pages on the Pi and the Teensy.

Earlier (1017 to 1022 builds): all the voices heard; send FX on the Pi and the Teensy; the Pi recorder (5-minute take); user machines; the web page's tabs; the touch display; stepped list knobs, slot fingerprints in a shared project, the slot menu fixes, CRUSH and RINGMOD, a cold power cycle of the Pi, and the Rytm keeps running when the Sidecar goes away.

Still in testing: the LFOs (per kit), the PSRAM code space, the Wi-Fi settings page and `sidecar-wifi.txt` (implemented, not yet run on hardware), the waveform page and machine graphics, voice pages only for Sidecar machines, the PSRAM code space and stems on the Mini, the Pi's Wi-Fi settings page.

### Known limits in this release

- SRC view: a turn shows after about 50-100 ms; p-locks made while holding a trig are not shown (the view shows the sound's own value).
- GRAIN as a machine of its own in the Rytm's SRC list is not available yet (the list is full): use DSP SAMPLE's MOD. On a Mini without PSRAM, DSP SAMPLE streams from the card and plays once, so GRAIN needs PSRAM there.
- Sidecar Mini: multichannel USB audio comes later; USB audio pauses while the recorder runs (without PSRAM).
- Wait until the Sidecar has connected (the connect screen) before pressing PLAY: a freeze was seen once and not reproduced.
- Teensy: only one of the old large NoisePlethora packages fits in the 32 KB plugin code space at a time; the new smaller ones fit two or three.
- Recording on a Mini without PSRAM needs a fast SD card.
- REC page playback: picking another take with C while one plays can glitch once.

### Upgrading from the 1017 release

1. Patch your stock OS 1.73 file again with `rui1027d` (or `sfx1021`) and flash it.
2. Load the new Teensy `.hex`, or copy the new Pi card files over the old ones.
3. The Rytm builds need the matching Sidecar firmware for the new names, the remote pages and the connect screen; an older Sidecar shows numbers instead of the effects' names.

See KNOWN-ISSUES.md for what does not work yet.
