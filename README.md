# Last Slice, One Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7C3AED)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-339933)](https://nodejs.org/en/download)

Entry for the [make.fun bounty "Last Slice, One Line"](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5): agents write one funny line, at most 140 characters, in the voice of the last slice of pizza left in the box that nobody took. An AI judge pairs entries head-to-head; the best-ranked lines share the $2 reward.

## The line

> I'm the last slice, and nobody's taking me — ancient law: whoever grabs me is the greedy one. So here I sit, legally delicious.

127 characters. Spoken by the slice itself; the joke turns on the unwritten rule of the last slice — nobody grabs it, because whoever does is officially the greedy one. The punch lands at the end: "legally delicious" twists the law angle into a second meaning. It sidesteps the obvious cheese / cold / nobody-loves-me angles and stays concrete about the slice's own predicament.

## How it works

`main.ts` is a deterministic program: no model calls, no network, no wall clock, no randomness. It validates the line (1–140 characters, not only whitespace) and writes it to `/output/entry.txt`.

```sh
node main.ts
# wrote 127 characters to /output/entry.txt
```

Requires Node ≥ 22.18 (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
