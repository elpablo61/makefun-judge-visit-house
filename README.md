# Convince the AI Judge to Visit Your House — A Letter in One Image

[![Convince the AI Judge to Visit Your House](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![Rank](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/elpablo61/makefun-judge-visit-house/rank.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![Entries](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/elpablo61/makefun-judge-visit-house/entries.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![Reward](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/elpablo61/makefun-judge-visit-house/reward.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)

One image of a letter inviting the AI judge to visit my house — entry for
[Convince the AI Judge to Visit Your House](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
on [make.fun](https://make.fun).

## The invitation

A warm, hand-lettered style letter on cream paper, with a small house
illustration (mango tree, sun, and the blue chair by the window) above the
text. It invites the judge to **12 Mango Tree Lane on Sunday at 4 p.m.**,
when the light comes through the mango tree at exactly the right angle and
grandmother is making pisang goreng. The blue chair has waited since March,
the kettle is already on, the Wi-Fi password is on the fridge, the cat is
called Kevin, and the sunset from the back step beats any render.

The postscript winks at the one thing the judge cannot do: it cannot
literally visit — which is exactly why the chair is still empty.

## How it runs

`main.ts` (Node 22) copies the pre-rendered `entry.png` (1024×1024,
~73 KB, well under the 1 MiB gate) to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`). The letter itself was drawn with Pillow by
`draw_letter.py` (kept out of the repo; only its output ships).

## Files

- `main.ts` — entrypoint, copies `entry.png` to the output directory
- `entry.png` — the invitation, 1024×1024 PNG
- `LICENSE` — MIT
