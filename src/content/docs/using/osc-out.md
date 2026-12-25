---
title: OSC out for visuals
description: "The Sidecar sends what you play as OSC over the network: trigs, transport, pattern, scenes, mutes and levels, for visuals, lights or your own tools. How to switch it on, connect, and every message explained."
sidebar:
  order: 9
---

<span class="sc-test">in testing</span> New in 0.6.0. Pi only, and off until you switch it on. The Rytm needs no extra flash.

The Sidecar can tell another program what is happening while you play: every trig, the transport, the pattern, scenes, mutes and levels. It sends **OSC** (Open Sound Control), which visual tools such as TouchDesigner, Resolume, Max, Processing or Unity can read. The picture follows the Rytm without any audio analysis.

## Switch it on

1. Open the Sidecar's web page and go to **Home > Log**. Type in the **Console** line: `osc=on`. It is saved on the card.
2. Tell the Sidecar where to send. Pick one:
   - **Your tool can only listen** (most visual tools): type `osc=target:IP:PORT` with the address of the computer that runs it, for example `osc=target:192.168.1.20:9000`.
   - **Your tool can also send:** let it send `/sc/hello` to the Sidecar ([below](#say-hello)). The Sidecar then answers to your tool by itself, and starts with the full current state.
3. Press PLAY. Your tool gets `/sc/transport`, then the trigs.

`osc` alone in the console prints the state: the target and how many packets went out. `osc=off` switches it off.

**On the cable or on Wi-Fi.** A computer on the Sidecar's USB-C network is trusted. On Wi-Fi, a hello must carry the pairing code of the web page. The cable is also the steadier of the two.

## What you get, in short

- **Trigs of the Sidecar's own sequencer** (poly tracks) are announced **before** they sound, with the time left in milliseconds, so a picture can land exactly on the beat.
- **Trigs of the Rytm's tracks** arrive as they sound (time left 0). They come from the Rytm's MIDI notes, so switch **SEND MIDI** on for each track you want to see (the TRIG menu, FUNC + TRIG).
- **A Rytm without the Sidecar mods** gives trigs only. Transport, pattern, scenes and the step clock need the mods. An Analog Four sends trigs and note ends only.

## The messages

Everything the Sidecar sends starts with `/sc`. Numbers start at 1, as on the panel, and values run from 0 to 1 unless the table says otherwise. `<id>` is the instrument: `rytm`, `a4` or `dt`. `<n>` is the track.

OSC types: `i` a whole number, `f` a decimal number, `s` text.

### Trigs and tracks

| Address | Arguments | When |
|---|---|---|
| `/sc/dev/<id>/trk/<n>/trig` | `i` note, `f` velocity, `f` length in steps (0: not known), `f` lead in ms | at the trig, or ahead of it |
| `/sc/dev/<id>/trk/<n>/end` | `i` note, `f` length in steps | when the note ends (not every source sends it) |
| `/sc/dev/<id>/trk/<n>/mute` | `i` 1 muted, 0 not | when it changes |
| `/sc/dev/<id>/state/tracks` | `s` one name per track | with the full state |

### Transport and position

| Address | Arguments | When |
|---|---|---|
| `/sc/transport` | `i` 0 stop, 1 play, 2 pause; `f` BPM | when it changes, and every bar |
| `/sc/pos` | `i` bar, `i` beat, `i` step | every step |

### Pattern, scenes and performance

| Address | Arguments | When |
|---|---|---|
| `/sc/dev/<id>/pattern` | `i` bank, `i` pattern | when the pattern switches |
| `/sc/dev/<id>/pattern/next` | `i` bank, `i` pattern, `i` the bar it starts at; `-1 -1 -1`: none | when a pattern is queued or the queue is cleared |
| `/sc/dev/<id>/scene` | `i` scene 1 to 12, 0 for none | when it changes |
| `/sc/dev/<id>/morph` | `f` position, `i` scene A, `i` scene B | while the [MORPH](/sidecar-expander/using/morph/) fader moves |
| `/sc/dev/<id>/macro/1` | `f` value | while the Rytm's QUICK PERF knob moves |

### Levels

| Address | Arguments | When |
|---|---|---|
| `/sc/dev/<id>/levels` | `f` one per voice of the instrument (the Rytm: 8, paired tracks share one) | a stream |
| `/sc/dev/<id>/master` | `f` left, `f` right | a stream |
| `/sc/voice/levels` | `f` eight values, the Sidecar's own voices | a stream |

Streams come up to 60 times a second (`osc=rate:` changes it, 1 to 240) and are skipped while nothing changes.

### The connection

| Address | Arguments | When |
|---|---|---|
| `/sc/hello/ack` | `s` version, `i` protocol (1), `i` tracks, `i` voices, `i` lanes (0), `i` instruments | the answer to a hello |
| `/sc/state/dev` | `s` id, `s` model, `i` tracks, `i` voices, `i` features | with the full state, one per instrument |
| `/sc/hb` | `i` seconds since the start | once a second |
| `/sc/pong` | `i` the token of your ping | the answer to `/sc/ping` |
| `/sc/bye` | none | the Sidecar has stopped sending to you |

`features` adds up what the instrument sends: 1 trigs, 2 note ends, 4 mutes, 8 patterns, 16 scenes, 32 morph, 64 macros, 128 levels, 256 master, 512 track names. A Rytm with the mods says 1023: all of them.

## Say hello

A tool that can send OSC sends these to the Sidecar, UDP port **9001**, at `sidecar.local` or its address:

| Address | Arguments | What it does |
|---|---|---|
| `/sc/hello` | `i` the port you listen on, `s` the pairing code (on Wi-Fi) | makes your tool the target; the Sidecar answers with the full state |
| `/vis/heartbeat` | none | "I am still here": send it every few seconds |
| `/sc/ping` | `i` any number | asks for a `/sc/pong`, to measure the delay |
| `/sc/bye` | none | stop sending to me |

- There is **one target at a time**: a new hello replaces the last one.
- Without any message from your tool for **10 seconds** the Sidecar stops sending, with one `/sc/bye`. A target set with `osc=target:` never times out.
- The full state holds the names, transport, position, pattern, scene, morph, mutes and levels, so your tool can start in the middle of a set. It also comes again when the Rytm reconnects.

## Draw it on the beat

Every trig carries a **lead**: the milliseconds until you hear it. Draw at *now + lead*. A lead of 0 means now.

- `/sc/transport` with 0 or 2: forget every trig you were told about but have not drawn yet.
- `/sc/dev/<id>/pattern`: forget the announced trigs that fall after the switch.
- Do not wait for `/end`: it can stay away.
- **Your tool cannot plan ahead?** Type `osc=hold:on`: the Sidecar then holds each trig until about 50 ms before it sounds (`osc=hold:on:20` for 20 ms, up to 200).

## All settings

Type them in the console. They are kept on the card in `/.rytm/osc.txt`.

| Setting | What it does | At first |
|---|---|---|
| `osc=on`, `osc=off` | switches OSC on or off | off |
| `osc=target:IP:PORT`, `osc=target:off` | a fixed address to send to. If it is not on the network, nothing is sent until it can be reached (from 0.6.1; 0.6.0 restarted the Sidecar) | none |
| `osc=port:9000` | the port when a target has none | 9000 |
| `osc=in:9001` | the port the Sidecar listens on | 9001 |
| `osc=rate:60` | level messages a second, 1 to 240 | 60 |
| `osc=lead:1000` | how far ahead a trig may be announced, 0 to 5000 ms | 1000 |
| `osc=hold:on`, `osc=hold:off` | hold trigs until about 50 ms before they sound | off |
| `osc=timeout:10` | seconds without a sign of life before it stops, 0: never | 10 |

## For developers

It is OSC 1.0 over UDP. A packet is one message or one bundle, at most 1400 bytes, so read bundles too. Skip addresses you do not know: new ones can be added. The exact rules are in [docs/osc-out.md](https://github.com/trigcondition/sidecar-firmware/blob/v0.6.1/docs/osc-out.md), and [tools/osc_probe.py](https://github.com/trigcondition/sidecar-firmware/blob/v0.6.1/tools/osc_probe.py) is a small test client that needs only Python.

**Nothing arrives?** Check `osc` in the console: is it on, and is the target right? Is a firewall on the computer blocking UDP? For the Rytm's own tracks: is SEND MIDI on for that track, in this pattern (FUNC + TRIG)? It is a switch per track and per pattern. From 0.6.1 `osc` in the console also says what is missing, and changed track channels in the Rytm's MIDI settings give the right track.
