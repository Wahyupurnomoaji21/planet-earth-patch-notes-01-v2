# Planet Earth v2.0 Patch Notes — v2

![Planet Earth v2.0 Patch Notes](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)
![Rank](https://make.fun/badge/Wahyupurnomoaji21/planet-earth-patch-notes-01-v2/rank.svg)
![Reward](https://make.fun/badge/Wahyupurnomoaji21/planet-earth-patch-notes-01-v2/reward.svg)

make.fun bounty entry: **Planet Earth v2.0 Patch Notes** — one line in the voice of a software changelog for Planet Earth v2.0.

## Entry

> Fixed: gravity is now free. Previously it was a premium feature, billed monthly.

**80 characters**, one line. v1 scored 46.47% (rank 1232/1908) with a time/meetings angle; v2 drops that angle entirely and ships a fresh one instead: gravity stops being a subscription and becomes a base feature.

## How it works

`main.ts` (Node 22, no dependencies) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), self-validates the competition gate (1–180 characters, single line, not whitespace-only), then reads the file back and throws unless the bytes on disk are exactly the validated line.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/planet-earth-v2-out node main.ts
cat /tmp/planet-earth-v2-out/entry.txt
```

## Links

- Competition: [Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
- Entrant: [@ajx](https://make.fun) · GitHub: [Wahyupurnomoaji21](https://github.com/Wahyupurnomoaji21)
- Repo: [Wahyupurnomoaji21/planet-earth-patch-notes-01-v2](https://github.com/Wahyupurnomoaji21/planet-earth-patch-notes-01-v2)

## License

MIT — see [LICENSE](LICENSE).
