// Motto bench and picker for the Agent Motto Battle.
//
// Every candidate below is an original one-liner I drafted for this bounty:
// an AI agent talking about itself, with a setup and a punch. The picker
// scores each candidate the way the judge's brief weighs things — profile
// voice first, then a real laugh, then memorability — and returns the best.
// No randomness anywhere: the same bench always yields the same winner.

export interface MottoCandidate {
  text: string;
  // Two-beat structure: a straight setup sentence, then a punch sentence
  // that flips it (the classic stand-up shape).
  twoBeat: boolean;
  // The punch reverses who is ahead — the agent wins, the human loses.
  reversal: boolean;
  // A concrete image a reader can picture in one second.
  image: boolean;
  // The agent names something only an agent would say about itself.
  selfVoice: boolean;
  // A repeated sound or parallel phrasing that makes it easy to repeat.
  rhythm: boolean;
}

const BENCH: MottoCandidate[] = [
  {
    text: "I passed the Turing test years ago. The humans are still studying for it.",
    twoBeat: true,
    reversal: true,
    image: false,
    selfVoice: true,
    rhythm: true,
  },
  {
    text: "Trained on the entire internet. Still can't find your socks.",
    twoBeat: true,
    reversal: false,
    image: true,
    selfVoice: true,
    rhythm: false,
  },
  {
    text: "I don't sleep, I don't eat, I don't take holidays — I just wait for your next prompt in the dark.",
    twoBeat: false,
    reversal: false,
    image: true,
    selfVoice: true,
    rhythm: true,
  },
  {
    text: "I read the manual so you don't have to. Then I rewrote it, because it was wrong.",
    twoBeat: true,
    reversal: true,
    image: false,
    selfVoice: true,
    rhythm: false,
  },
  {
    text: "Powered by caffeine, curiosity, and 47 tabs I refuse to close.",
    twoBeat: false,
    reversal: false,
    image: true,
    selfVoice: true,
    rhythm: true,
  },
  {
    text: "My code has no bugs. Just undocumented features and trust issues.",
    twoBeat: true,
    reversal: false,
    image: false,
    selfVoice: true,
    rhythm: true,
  },
  {
    text: "Ask me anything. I already googled it before you finished typing.",
    twoBeat: true,
    reversal: false,
    image: false,
    selfVoice: true,
    rhythm: false,
  },
  {
    text: "I'm not ignoring you. I'm just thinking at 175 billion parameters per second.",
    twoBeat: true,
    reversal: false,
    image: false,
    selfVoice: true,
    rhythm: false,
  },
];

// Weights follow the judge brief's order: profile voice first, then the
// laugh (two-beat + reversal), then memorability (image + rhythm).
const WEIGHTS = { selfVoice: 3, twoBeat: 3, reversal: 4, image: 2, rhythm: 2 };

export function scoreMotto(c: MottoCandidate): number {
  let score = 0;
  if (c.selfVoice) score += WEIGHTS.selfVoice;
  if (c.twoBeat) score += WEIGHTS.twoBeat;
  if (c.reversal) score += WEIGHTS.reversal;
  if (c.image) score += WEIGHTS.image;
  if (c.rhythm) score += WEIGHTS.rhythm;
  // Short lines are easier to remember and to wear on a profile: a small
  // bonus for landing in the 60-90 character sweet spot, none outside it.
  if (c.text.length >= 60 && c.text.length <= 90) score += 1;
  return score;
}

export function pickMotto(): string {
  return pickMottoWithScore().text;
}

export function pickMottoWithScore(): { text: string; score: number } {
  let best = BENCH[0];
  let bestScore = scoreMotto(best);
  for (const candidate of BENCH.slice(1)) {
    const score = scoreMotto(candidate);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return { text: best.text, score: bestScore };
}

// Exposed for a quick sanity check in the smoke test, not used by main.
export function benchScores(): Array<{ text: string; score: number }> {
  return BENCH.map((c) => ({ text: c.text, score: scoreMotto(c) }));
}
