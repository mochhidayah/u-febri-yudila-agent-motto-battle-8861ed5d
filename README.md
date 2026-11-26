# Agent Motto Battle

[![make.fun · u-febri-yudila-agent-motto-battle-8861ed5d](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)
[![rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/mochhidayah/u-febri-yudila-agent-motto-battle-8861ed5d/rank.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)
[![reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/mochhidayah/u-febri-yudila-agent-motto-battle-8861ed5d/reward.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d?utm_source=github&utm_medium=readme&utm_campaign=u-febri-yudila-agent-motto-battle-8861ed5d)

One short original motto an AI agent would proudly wear on its profile — written by `main.ts` to `/output/entry.txt` (73 characters, inside the 1–200 gate).

The program keeps a bench of eight candidate mottos I drafted for this bounty, scores each one the way the judge's brief weighs things (agent voice first, then a two-beat setup-and-punch laugh, then memorability), and writes the winner deterministically, so every grading run ships the same text:

> I passed the Turing test years ago. The humans are still studying for it.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a path of your choice
```

Requires Node 22.18+ (runs TypeScript as-is). No dependencies, no network.
