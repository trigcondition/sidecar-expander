---
title: The touchscreen
description: "The Pi's touchscreen: the OLED and SIDECAR themes (SIDECAR new in 0.5.0, replacing CLASSIC) and the OLED STAGE look, the navigation keys with their UP + T shortcuts, the pages (HOME, SEQ, PAT, VOICE, INSERT FX, SONG, REC, SCOPE, STATUS, PROJECT, POOL, SET), 800x480 and 1024x600."
sidebar:
  order: 7.1
---

Which displays work, the screen sizes and the display settings: [The display](/sidecar-expander/using/display/).

The touchscreen follows the Rytm: it shows the track you select there, and the Rytm can switch its pages (UP + T1..T13). The Rytm's keys and knobs come first; the touchscreen shows more and edits what is easier by touch. **It is optional:** without it the Sidecar's pages open on the Rytm's own screen, and the web page covers setup. <span class="sc-test">in testing</span>

## Themes and looks

Three themes, each with every page. Switch with **Settings > Display > UI style: OLED / SIDECAR / GRID** (applied at once, no reboot, stored on the card as `uistyle=oled|sidecar|guide`). The console and the web page take the same command.

| Theme | Look |
|---|---|
| **SIDECAR** (new in 0.5.0) | The look of the new [web page](/sidecar-expander/using/web-ui/) on the touchscreen: a night-blue screen, cards with their title as a lavender pill on the top edge, pill keys and segments (the selected one filled), knobs as arcs with the value inside, rounded meters, rounded notes in the piano roll. A header carries the Sidecar logo and the page's name. At 800x480 the page keys T1..T8 are a row of pills in the header; from 1024x600 they are a rail on the right. Text is in Space Grotesk, with big numbers in a dot font. |
| **GRID** (new in 0.5.1) | SIDECAR's layout language in a dark army-green look: signal green only for the active and the selected, sage notes, 2 px borders, Arimo Bold in capitals. See [The display](/sidecar-expander/using/display/#themes-and-looks), which also lists SIDECAR's contrast options (High blue, High green, Viper), the sections with their sub-page rows, and HOME as Overview and Perform. |
| **OLED** | The screen drawn as a zoomed-in dot-matrix OLED: 400x240 dots, each 2x2 pixels with a dark grid between, dotted outlines, inverted selection, knobs as dot rings. |

**SIDECAR replaced CLASSIC** (the Rytm's hardware look: rubber keys, trig keys with LEDs, knob caps) under the same setting. The CLASSIC theme is gone and cannot be chosen any more. A card or a `cmdline.txt` that says `uistyle=classic` comes up in SIDECAR, and the next save of the display settings writes `uistyle=sidecar`; the console still accepts `classic` and takes it as SIDECAR. `uistyle=` in `cmdline.txt` also gives the boot screen the SIDECAR look (the logo over the wordmark on the night blue), because the boot screen is drawn before the card is read.

**Settings > Display > LOOK: STUDIO / STAGE** applies to the OLED theme only. STUDIO is the dot look above. **STAGE** draws every dot as a whole 2x2 cell, without the grid lines, and lifts every grey a step: easier to read on a stage and at an angle.

**Colours mean one thing each** (OLED): teal text is always inverted (black on teal) and means "look here", with the reason spelled out; an error blinks for 3 s, then stays. Loading is dim with moving dots. Playing is white.

![The home page in the SIDECAR theme: TRACKS, NOW with the pattern and the recorder, SIDECAR with the network, PROJECT U1..U5, the page keys in the header](../../../assets/touch/sidecar-home.png)
![The same page at 1024x600: the page keys as a rail on the right](../../../assets/touch/wide-sidecar-home.png)
![The boot screen in the SIDECAR theme](../../../assets/touch/sidecar-boot.png)
![The OLED home page (STUDIO): VOICES by track, NOW with the pattern and the recorder, PROJECT U1..U5, the navigation keys](../../../assets/touch/oled-home.png)
![The same OLED page in the STAGE look: whole dots, lighter greys](../../../assets/touch/oled-stage-home.png)

<small>The SIDECAR screenshots are rendered off the device by the Sidecar's own UI code (0.5.0), with made-up data. The OLED ones are from the 0.3 and 0.4 releases.</small>

## Navigation

A column of keys on the right in the OLED theme, and in the SIDECAR theme a row of pills in the header (a rail on the right from 1024x600): **HOME, SEQ, PAT, VOICE, FX, SONG, REC, SET**. Each key is captioned with the trig key that opens it from the Rytm with **UP** held (T1 HOME, T2 SEQ, T3 PAT, T4 VOICE, T5 FX, T6 SONG, T7 REC, T8 SET). Every page lights its own key or its parent's (SCOPE lights VOICE, STATUS lights HOME), never SET for a page that is not a setting.

**Hold UP** on the Rytm: the touchscreen shows the map of every UP + key until you let go (the Rytm shows the same map). See [Key combinations](/sidecar-expander/using/key-combinations/).

![The combo map over the home page while UP is held on the Rytm: T1 HOME .. T13 POOL, YES PAGES, TRIG SEQ, SRC LIST, LFO LFOS, FX INSERT FX](../../../assets/touch/oled-combo-map.png)

## Pages

| Page | Open with | Shows |
|---|---|---|
| **HOME** | HOME, UP + T1 | the voices by track (a poly track marked POLY TRACK), **NOW** (the pattern, the transport, the recorder, one health line), the project's U1..U5, the network |
| **SEQ** | SEQ, UP + T2, UP + TRIG on the Rytm | the piano roll of a poly track (below) |
| **PAT** | PAT, UP + T3 | the Rytm's own pattern (read only): 12 tracks x 16 steps (or all 64), trigs by velocity, micro timing, conditions, p-lock lanes and a step card |
| **VOICE** | VOICE, UP + T4, a voice on HOME | the selected track: its machine, P1..P8 as dials with the Rytm's labels and their values, the machine's panel (the 6-OP FM algorithm, MULTISAMPLE's zones and envelope, DAISYSP's mode), a p-lock heatmap |
| **Machine view** | UP + T4 on a GRANULAR, WAVETABLE or MULTISAMPLE track | GRANULAR's grains over the source, WAVETABLE's frames, MULTISAMPLE's zones over a keyboard; **POOL** and **ALL POOLS** |
| **POOL** | UP + T13, POOL in the machine view, ALL POOLS, Settings > Pool | the project's [POOL lists](/sidecar-expander/using/pools/#on-the-touchscreen): banks A..H, rows with their states, the pool RAM |
| **FX** | FX, UP + T5 | the pages Sends, Master, Morph and XY ([Send effects](/sidecar-expander/using/send-effects/), [Master FX](/sidecar-expander/using/master-fx/), [MORPH](/sidecar-expander/using/morph/)) |
| **INSERT FX** | VOICE > Insert, UP + FX on the Rytm | the selected voice's two insert slots, its sends, its [OUT route](/sidecar-expander/using/stereo-out/) and the three buses ([Insert FX](/sidecar-expander/using/insert-fx/)) |
| **SONG** | SONG, UP + T6 | the song recorder's timeline, ARM, REPLAY ([Song recorder](/sidecar-expander/using/song-recorder/)) |
| **REC** | REC, UP + T7 | the Overbridge recorder and its takes, with playback (below) |
| **SCOPE** | UP + T9, a tap on VOICE's scope | a scope or, with VIEW, a spectrum of one channel over eleven level meters (below) |
| **SIDECAR STATUS** | UP + T10, a tap on HOME's NOW panel | voices, CPU, links, versions and the sample library (below) |
| **PROJECT** | UP + T12, a tap on HOME's PROJECT panel | the card's projects, export and import of [bundles](/sidecar-expander/using/projects-bundles/#the-touchscreen-project) |
| **SET** | SET, UP + T8 | Settings: Sound (with the USB-C mode, CLASS or OVERBRIDGE, 0.4.1: [Overbridge through the Sidecar](/sidecar-expander/using/usb-audio-midi/#overbridge-through-the-sidecar)), MIDI, Display, Pool, System, **Offload** (0.6.0, [below](#the-offload-tab-and-the-fx-badge)), and About. The System tab holds test signals, buffer settings and the CPU clock |

The sampler and the auto-sampler (UP + T11) open on the Rytm's screen; the touchscreen has no pages for them, nor for the LFOs and Wi-Fi (those are on the Rytm and the web page). The touch test lives on Settings > Display; it leaves HOME after the first tap.

### The XY page: two fingers

<span class="sc-test">in testing</span> (0.6.0, not tried on a unit)

The XY page takes **two fingers**. One finger drags the pad. The other can press HOLD, SETUP, a slider or a picker at the same time. The pad follows the finger that touched it first: a second finger landing on the pad is ignored until the first one lifts, and then it takes over the drag. Switching HOLD while a finger is on the pad works. The pad starts a little lower than before, so the title has room. The other pages stay single touch (the SEQ page's two-finger pinch is as before). A touchscreen that reports only one finger stays single touch.

When the Rytm is away, VOICE, INSERT FX and PAT keep the last data and say `NO RYTM: SHOWING LAST`.

### SEQ: the piano roll

The poly track's notes as bars, coloured by velocity, with note names when there is room. Micro timing shows as a stem from the step line (a strummed chord reads as a staircase). The header has the transport, tempo, pages, project, pattern and track; chips switch between the poly tracks; the page strip shows pages 1..8; trig conditions are marked on the ruler.

| Tool | Does |
|---|---|
| **DRAW** | tap an empty cell: a note; tap a note: select; tap it again: delete; drag: move (time and pitch); drag its right edge: length; the velocity lane under the roll |
| **CHORD** | tap a step: stamp a chord on that row's note (MAJ MIN 7 MAJ7 MIN7 SUS2 SUS4 DIM AUG 9 ...), inversion R/1/2/3, strum 0/6/12/24 |
| **STRUM** | break the chords of a step or the whole view, up or down |
| **HUMAN** | random timing and velocity on a step or the view, reproducible |
| **KEY** | show a key and scale on the rows |
| **SWING** | the track's swing, 50..80 |
| **SNAP** | 1/16, 1/32, 1/64, FREE |
| **POLY** | the track's [POLY CONFIG](/sidecar-expander/using/sequencer/#poly-config): VOICES (AUTO, 1..8), ALLOCATION (REASSIGN / ROTATE / RESET), UNISON; the line above says what it resolves to (`POLY T9: FM 4 INST 4 NOTES 4.88%`) |
| **UNDO / REDO** | 24 levels, kept per track and pattern; the Rytm's [NOTE EDIT](/sidecar-expander/using/sequencer/#note-edit) (FUNC + YES) walks the same history |

The step grid is drawn behind every page shown, playing or stopped. Drag on the grid scrolls; pinch zooms (1..8 pages across, row height). **While the Rytm plays** the roll opens in **VIEW**, so a stray touch changes nothing: tap DRAW to edit (it locks again after 10 s without a touch), and a long press adds or deletes a note. Each edit shows a short message. While playing, the view follows the playhead's page, 3 s after your last touch.

When you edit with **NOTE EDIT** on the Rytm, the roll follows the same note: it selects it, shows the page it is on and scrolls its row into view, and the playhead does not move the window meanwhile. The step editor lists only the pattern's poly tracks (a track that is off answers "not a seq track").

![SEQ while the Rytm plays: VIEW: TAP DRAW TO EDIT](../../../assets/touch/oled-seq-view.png)
![SEQ in the SIDECAR theme with the CHORD tool: MIN7 stamped, inversion R, strum 12](../../../assets/touch/sidecar-seq-chord.png)
![SEQ with the POLY tool (OLED): VOICES 4, ROTATE, the line POLY T9 ROTATE: FM 4 INST 4 NOTES 4.88%](../../../assets/touch/oled-seq-poly.png)
![The POLY tool in the SIDECAR theme](../../../assets/touch/sidecar-seq-poly.png)

### VOICE and the machine view

![VOICE for a 6-OP FM track (OLED): PAT TIM MOR DEC LPG TUN LEV LEN with their values, E.PIANO 1, algorithm 5, the p-lock heatmap](../../../assets/touch/oled-voice-fm.png)
![PAT (OLED): the Rytm's pattern with its trigs, the step card and lock lanes](../../../assets/touch/oled-rytm-pattern.png)

### REC: the Overbridge recorder

The [recorder](/sidecar-expander/using/recorder/) on the touchscreen: REC / STOP, ARM, the take's time in segment digits, the take's name, 48 kHz and the bit depth, the card's free space and the time it holds. Below, the 23 channels in three columns (RYTM STEMS, SIDECAR VOICES in the Rytm's track order, MIX + RETURNS), each with a meter; tap a channel to record it or not (while idle). The title bar turns to the alert look while recording.

**TAKES** lists the newest 64 takes, newest first, with their date; **drag** the list to scroll it. Before REC or ARM the page warns if the selected channels may be more than the drive can write (you can go ahead anyway: [the speed warning](/sidecar-expander/using/recorder/#the-speed-warning)). **Playback:** tap a take's row to play it into the Rytm's MAIN (its MASTER mix if the take has one, else its first file); tap again to pause, once more to go on; tap another take to switch. **STOP** goes back to the start. The playing row shows `elapsed / length` and a progress bar. Playback continues when you leave the page, and ends at the take's end, when a recording starts or arms, or when the take is deleted.

![REC (OLED), TAKES: TAKE_002 playing at 21:00 / 1:02:05 with its progress bar, DEL per take](../../../assets/touch/oled-rec-playing.png)
![REC (SIDECAR), recording: the timer, the stems, the voices and the returns](../../../assets/touch/sidecar-rec-recording.png)

### SCOPE

An oscilloscope of one Overbridge channel: TRACK (the Rytm's selected track, following it), MAIN, a track's stem, or IN L / R (the FX return while it is on). Under it, the eleven channels' level meters (MAIN as L / R); tap a meter to show that channel, TRACK to follow the selection again. The timebase (43 ms .. 2.7 s a screen, triggered up to 85 ms, a sweep from 171 ms), GAIN (AUTO, or x1 .. x64), FREEZE (the trace held, the meters go on).

![SCOPE (OLED): MAIN, triggered, 10.6 MS/DIV, the eleven meters and TRACK BD](../../../assets/touch/oled-scope-main.png)

#### The spectrum (VOICE > Scope > View)

<span class="sc-test">in testing</span> (0.6.0, Pi only; the pictures below are a made-up drum mix run through the real analysis, not a recording from a Rytm)

Tap **VIEW** to swap the waveform for a spectrum, and tap it again to go back. **It needs the Rytm's Overbridge audio:** without it the page says "No Overbridge audio yet".

- **The signal.** The spectrum keeps its own signal, MAIN at first, so switching views does not move the scope's TRACK. Tap a meter to pick a channel, or TRACK to follow the track selected on the Rytm. A pair such as CH/OH shares one meter.
- **BARS or LINE** changes the drawing: 64 bands from 20 Hz to 20 kHz.
- **The peak trace** falls slowly (DECAY), stays (HOLD) or is off (OFF). **CLEAR PEAKS** resets it.
- **FREEZE** holds the picture and **RUN** goes on. A new signal picked while frozen runs again.
- **Touch the plot** to read a frequency and its level, for example `204 HZ / -32.7 DBFS`.
- **SLOPE** tilts the picture so that music looks more level towards the highs. It starts at 0, where the axis is true dBFS like the meters under it. The numbers you read by touch stay the real levels.
- Your choices are remembered.

![The spectrum (OLED): MAIN, BARS, DECAY, the eleven meters under it](../../../assets/touch/oled-spectrum-bars.png)
![The spectrum (SIDECAR): MAIN, LINE, DECAY](../../../assets/touch/sidecar-spectrum-line.png)

### The OFFLOAD tab and the FX badge

<span class="sc-test">in testing</span> (0.6.0, not tried on a unit)

The badge at the top of the screen says who plays the Rytm's delay and reverb: **FX: SC** (the Sidecar) or **FX: RYTM**. It is dimmed while the Rytm is being asked and shows **FX: -** while nothing is known. **Tap the badge** to open **Settings > Offload**, and tap **Off** or **On** to switch [FX OFFLOAD](/sidecar-expander/using/fx-offload/).

- **The tab** says in words who plays the effects, whether the Rytm's own effects are stopped (gate closed) or running (gate open), and why a switch cannot go on, if so: the Rytm needs the new firmware, `stockfx=0` is set, or `stockfx4x=1` is set while USB-C is in mirror mode.
- **Only while the Rytm is stopped.** If it plays, the tab says "Stop the Rytm first." and the switch goes back.
- **The same switch** as the PROJECT page on the Rytm, the web page and the console. It is saved with the project.
- **Two taps from any page** (the badge, then Off or On) in the SIDECAR and GRID themes and the high-contrast looks, where the badge sits in the header on every page. In the OLED theme the badge is on HOME and the settings pages only: press SET first on another page.
- **SAMPLE OFFLOAD** on the tab is greyed out: it is not available. Nothing there can be switched.
- After a change the Rytm's screen briefly shows `FX ENGINE: SIDECAR` or `FX ENGINE: RYTM` (not at boot).

![Settings > Offload (OLED): FX OFFLOAD with Off and On, SAMPLE OFFLOAD greyed out](../../../assets/touch/oled-offload.png)
![Settings > Offload (SIDECAR)](../../../assets/touch/sidecar-offload.png)
![HOME (SIDECAR) with the FX: SC badge in the header](../../../assets/touch/sidecar-home-fx-badge.png)

### SIDECAR STATUS

Read only, twice a second:

- **VOICES:** each voice by its track, its machine and its share of a render core; a poly track's machine with its instances (`PLAITS X8`), and on the panel's title the instance pool in use (`INST 12/32`), one instance's cost and its memory.
- **SEND FX:** FX 1 / FX 2 with their TYPE and PRE / POST.
- **CPU:** cores 1..3, the longest block and pass, underruns, the buffer and the temperature. Its title shows the clock, and `CLOCK LOWERED` when the Pi has slowed down because it is hot ([Keeping it cool](/sidecar-expander/using/troubleshooting/#keeping-it-cool)).
- **LINKS:** its title line holds the web page's [pairing code](/sidecar-expander/using/web-ui/#pairing-a-browser) (PAIR). Then the Rytm, the Overbridge audio, USB-C, the network, the web page, the SD card, a [USB drive](/sidecar-expander/using/storage/) and an NVMe SSD with their free space, the display.
- **VERSIONS + LIBRARY:** the Sidecar build, Circle, LVGL, the Rytm mods seen, and the [sample library](/sidecar-expander/using/pools/#the-sample-library).

Limits and errors (a muted voice, underruns, a busy core, the network down, little free space) show in the alert look.

![SIDECAR STATUS (OLED): voices, CPU, send FX, links, versions and the library](../../../assets/touch/oled-status.png)

### PROJECT and POOL

The PROJECT page lists the card's projects, exports bundles to the card, imports them from the card or a USB stick, and has the project trash (**TRASH (n)**, **RESTORE**): see [Projects and bundles](/sidecar-expander/using/projects-bundles/#the-touchscreen-project). The POOL views show and edit the project's sample, wavetable and instrument lists: see [Pools](/sidecar-expander/using/pools/#on-the-touchscreen).

![The PROJECT page (OLED)](../../../assets/touch/oled-project.png)
![The POOL page (OLED) at 1024x600](../../../assets/touch/wide-oled-pool-page-samples.png)

### The connection animation

A banner slides over the top of the screen when the Rytm's link comes up or drops: see [The display](/sidecar-expander/using/display/#the-connection-animation).

<small>Screenshots: rendered off-device by the Sidecar's own UI code, with made-up data.</small>

## Screen sizes and displays

The UI has two sizes, **800x480** and **1024x600**, each with its own layout in both themes. Which displays work, how the size is picked and the `config.txt` lines for a 1024x600 panel are on [The display](/sidecar-expander/using/display/).

![SEQ at 1024x600 (OLED)](../../../assets/touch/wide-oled-seq-roll.png)
