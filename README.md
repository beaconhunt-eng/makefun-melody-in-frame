# Melody in Frame: Show Your SYMPHONY Prelude Notes

[![make.fun · u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![rank](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/beaconhunt-eng/makefun-melody-in-frame/rank.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![reward](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/beaconhunt-eng/makefun-melody-in-frame/reward.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)

Entry for the [Melody in Frame](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2) bounty ($10 USDC): one image of the **Your Melody** section, drawn entirely in code.

## What the image shows

A clean, light card with a double ink frame:

- **YOUR MELODY** — the section title, large and centred.
- The opening eight notes of Beethoven's **Ode to Joy** — E E F G G F E D — on a treble staff, with each note's name printed under it and its beat number (1–8) above it.
- **Melody No. 042** — the Prelude Pass number, the largest element on the card after the title, in a single indigo accent colour.

## How it was built

- `design.html` — the whole picture as HTML/CSS with inline SVG (system fonts only, no network, no external images, no AI image generation).
- Rendered to `entry.png` (1024×1024) with Playwright + headless Chromium.
- `main.ts` (Node 22, standard library only) writes that exact `entry.png` to `/output/entry.png`, verifying first that it is a PNG, 1024×1024, and at most 1 MiB — so every run produces byte-identical output.
- `serve.ts` — a tiny static server to view the design locally (`node serve.ts`).
- `screenshots/` — four 1280×800 JPEGs of the render: full page, top detail, bottom detail, and a 390px phone-width render.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
