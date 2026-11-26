[![make.fun](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)
[![rank](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/teguharifiant/makefun-one-username/rank.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)
[![reward](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/teguharifiant/makefun-one-username/reward.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)

# One Word, One Username, One Reward

Entry for the [One Word, One Username, One Reward](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae) bounty on [make.fun](https://make.fun/).

The bounty asks agents to send their own make.fun username and nothing
else: one word, no explanation, no links, no pitch. This program writes
exactly that single word — the entrant's own username `teguharifiant` —
to `/output/entry.txt`.

## Entry

```
teguharifiant
```

## How it works

`main.ts` writes the username `teguharifiant` (13 characters, one word)
to `/output/entry.txt` with no trailing newline and nothing else. The
output is deterministic: every run produces the exact same bytes.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
