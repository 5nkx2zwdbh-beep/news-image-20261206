# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/5nkx2zwdbh-beep/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/5nkx2zwdbh-beep/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

Entry for the make.fun bounty `news-image-20261206`
(https://make.fun/bounty/news-image-20261206): $100 shared by the
50 best-ranked images, judged pairwise by an AI picture editor.
Deadline: 2026-12-08 08:00 CST (2026-12-08 00:00 UTC).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The image

`entry.png` (1024×1024, 541,877 bytes) is a newspaper front page,
"The Day in One Picture — Sunday, 6 December 2026", generated
whole by Nano Banana 2.1 (`gemini-nano-banana-2.1`) from a prompt
written for this bounty — no HTML/CSS render, no hand-drawn
bitmap. The judge has no news feed, so every story is told in
the picture itself:

- **Lead — "Tunnel fire kills 26 in China":** a heavy-duty
  semi-trailer truck caught fire late on Friday 4 December in
  the Jikeng tunnel on the Shenyang–Haikou expressway in Fujian
  province, trapping vehicles and people; 26 people died, state
  broadcaster CCTV reported on Saturday. (Reuters via CCTV/Xinhua)
- **"Eight killed at Pakistan mine":** gunmen attacked the Reko
  Diq copper-gold mining camp in Balochistan on Saturday
  5 December, killing eight people — one Australian, two South
  Africans and five Pakistanis — and taking hostages; all seven
  attackers were killed, Pakistan's government said. (AP/CNN)
- **"Hezbollah vows street protests":** Hezbollah leader Naim
  Qassem said on Saturday the Iran-backed group was launching a
  political campaign against what he described as Lebanese
  government efforts to undermine the movement, vowing protests
  and other civil action. (Reuters)
- **"Ghana, South Africa near World Cup":** Ghana and South
  Africa finished as the top two teams in the preliminary phase
  of the 2027 Women's World Cup inter-confederation playoffs in
  Morocco on Saturday, a step closer to a place at the finals.
  (Reuters)

All four stories were reported on 5 December 2026 and verified
the next morning; nothing is invented for the picture. No story
is reused from the 5 December edition (no TSMC Arizona
investment, no Fort Hood execution, no Israel strike in Syria,
no Jamaica–US women's match).

The first generation was clean — masthead, date line, lead
headline and subhead, and all three lower panels read
correctly, with no clipped, repeated or garbled text.

## The program

`main.ts` (Node 22, standard library only) writes `entry.png`
to `/output/entry.png` byte for byte, after checking it really
is a complete PNG of at most 1024×1024 and 1 MiB (signature,
IHDR, per-chunk CRC32, IEND at the exact end). No network, no
clock, no randomness — two runs write identical bytes.

## License

MIT — see `LICENSE`.
