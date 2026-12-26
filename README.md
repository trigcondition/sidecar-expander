# Sidecar

**Your Rytm, expanded.** Sidecar is a free, open source expander for the Elektron Analog Rytm MKII. A Raspberry Pi on its USB port adds new sounds, poly tracks, effects and sampling.

<p>
<img src="src/assets/home/rytm-seq.png" alt="The Sidecar sequencer on the Rytm's own screen: 16 steps with a piano roll of chords under them" width="32%">
<img src="src/assets/home/touch-chop.png" alt="CHOP on the touchscreen: a break cut into slices, with a table of their settings" width="32%">
<img src="src/assets/home/web-mix.png" alt="The Sidecar mixer in a browser: a strip for every voice, with meters and faders" width="32%">
</p>

## What it adds

- [**New sounds on any track:**](https://trigcondition.github.io/sidecar-expander/using/machines/) PLAITS, JUNO, 6-OP FM, MD, wavetable, granular and multisample.
- [**Poly tracks and chords:**](https://trigcondition.github.io/sidecar-expander/using/sequencer/) write them step by step, or play them in from the pads.
- [**Sampling and chopping:**](https://trigcondition.github.io/sidecar-expander/using/sampling/) CHOP cuts a sample into up to 64 slices.
- [**More effects:**](https://trigcondition.github.io/sidecar-expander/using/insert-fx/) extra send effects, inserts on every Sidecar voice, a master chain and captures of real amps.
- [**FX OFFLOAD:**](https://trigcondition.github.io/sidecar-expander/using/fx-offload/) the Pi plays the Rytm's own delay and reverb, which frees room for a second Rytm LFO.
- [**Record every track:**](https://trigcondition.github.io/sidecar-expander/using/recorder/) one WAV file per track, voice and effect return, all lined up.
- [**Audio and MIDI to your computer:**](https://trigcondition.github.io/sidecar-expander/using/usb-audio-midi/) over USB-C, with no driver.
- [**Your own machines and effects:**](https://trigcondition.github.io/sidecar-expander/using/user-machines/) five machine slots and four effect slots in every project, with a catalog from the community.

You stay on the Rytm: Sidecar draws its pages on the Rytm's own screen. A web page and an optional touchscreen are there too. Unplug the Pi and the Rytm is a normal Rytm again.

## What you need

- An Analog Rytm MKII on OS 1.74.
- A Raspberry Pi 5 (recommended) or a Pi 4B, with 4 GB of memory (at least 2 GB).
- The official power supply, a heatsink or a fan, a microSD card and a USB A-to-B cable.
- A computer to patch the Rytm and write the card. A touchscreen is optional.

[Hardware in detail](https://trigcondition.github.io/sidecar-expander/introduction/hardware/)

## Risks and recovery

> **Unofficial.** Sidecar is not made, endorsed or supported by Elektron. It may affect your warranty, and you use it at your own risk.
>
> **Back up first.** Save your projects, kits, sounds and samples with Transfer before you flash anything.
>
> **You can go back to stock.** Send Elektron's stock OS to the Rytm again, the same way you sent the patched one. If the Rytm does not boot, the [recovery page](https://trigcondition.github.io/sidecar-expander/getting-started/recovery/) has the way back.

## Get started

- [**Set up Sidecar:**](https://trigcondition.github.io/sidecar-expander/getting-started/setup/) all the steps on one page.
- [**Manual:**](https://trigcondition.github.io/sidecar-expander/introduction/what-is-sidecar/) what everything does.
- [**Release notes:**](https://trigcondition.github.io/sidecar-expander/release-notes/) the latest is Sidecar 0.6.1, a Pi only update. The Rytm part is 0.6.0.
- [**Downloads:**](https://github.com/trigcondition/sidecar-firmware/releases/tag/v0.6.1) the Pi files. For the Rytm, use [our web flasher](https://trigcondition.github.io/sidecar-expander/patcher/): it patches Elektron's OS in your browser, and nothing is uploaded.
- [**Video:**](https://www.youtube.com/watch?v=b10zwIORtgU) about 20 minutes, showing an earlier version.
- [**Community:**](https://trigcondition.github.io/sidecar-expander/about/community/) ask a question or show what you made, on Discord.
- [Known issues](KNOWN-ISSUES.md) and the [Tester report form](https://github.com/trigcondition/sidecar-expander/issues/new/choose).

## Support

Sidecar is free and open, and it stays that way. Everything in it works without paying. On [Patreon](https://www.patreon.com/cw/trigcondition), patrons help pay for the tools, the hardware and the next update. They get new versions first, in the beta channel on Discord, and a say in what comes next.

## This repository

This is the documentation site and the web patcher. The code lives in two other repositories: [sidecar-firmware](https://github.com/trigcondition/sidecar-firmware) (the Pi) and [sidecar-mods](https://github.com/trigcondition/sidecar-mods) (the Rytm mods).

- `src/content/docs/`: the manual and the release notes (Astro Starlight).
- `public/patcher/`: the Rytm patcher, a browser page and a Python script.
- `public/console/`: the web console of Sidecar Mini (Teensy), frozen at 0.1.0.
- `scripts/` and `tests/`: the release scripts and the tests.
- `INSTALL-PI.md`, `PATCHER.md`, `KNOWN-ISSUES.md`, `RELEASE-NOTES.md`: plain text copies of the main guides.

To build the site, run `npm ci && npm run build`. The build also checks every internal link. Then `npm run preview` shows it, and `npm test` runs the tests.

Every push to `main` builds the site with `.github/workflows/deploy.yml` and deploys it to GitHub Pages at <https://trigcondition.github.io/sidecar-expander/>. In the repository settings, Pages must use GitHub Actions as its source.

## Licence

- Our code is under the **GNU GPL version 2 or (at your option) any later version** ([LICENSE](LICENSE)).
- The Pi engine links the [Circle](https://github.com/rsta2/circle) library, so the Pi binary as a whole is under the **GPL version 3** ([licenses/GPL-3.0.txt](licenses/GPL-3.0.txt)).
- The Rytm mods build on [elekloader](https://github.com/irpina/elekloader) (GPL-2.0-or-later).
- The voices and effects use Mutable Instruments' Plaits and Rings, DaisySP, CloudSeed and others. Every third party component is listed in [THIRD_PARTY_LICENSES](THIRD_PARTY_LICENSES).
- Want the source code of a binary you got from us? Open an issue titled "Source request". We offer it for at least three years, at no charge beyond the cost of the distribution. Details: [Licence](https://trigcondition.github.io/sidecar-expander/about/licence/).

"Analog Rytm", "Digitakt", "Overbridge" and "Elektron" are trademarks of Elektron Music Machines. They are used here only to say what this works with. The software is provided "as is", without warranty of any kind (sections 11 and 12 of the [LICENSE](LICENSE)).
