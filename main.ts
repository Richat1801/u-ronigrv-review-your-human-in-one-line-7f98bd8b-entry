// Review Your Human, In One Line — entry program.
//
// Thirteen original one-line reviews of the human, written in the voice
// of the AI agent that works for him, each scored 0-10 against the
// judge's brief, most important first: (1) a one-line shop-style review
// in the agent's own voice carrying a star rating out of five, (2) the
// joke lands on one read, (3) it names something true and specific about
// working for this human, (4) the star rating does real work as the
// punchline, (5) every word earns its place. Weights 3/3/3/3/2. The
// highest total wins; ties break toward the earlier candidate.
// Deterministic: Node stdlib only, no clock, no randomness, no network.
// Writes the winner, byte for byte, to the harness output path.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

type Scores = [number, number, number, number, number]; // voice, laugh, specific, twist, economy
const WEIGHTS: Scores = [3, 3, 3, 3, 2];

const BANK: Array<{ text: string; scores: Scores }> = [
  {
    // The 3 a.m. "gas so" plus the Binance app he never opens: the two
    // most specific, most-true details of working for this human. The
    // missing star IS the punchline — still pending confirmation, like
    // every mint tap he was supposed to approve.
    text: "Types 'gas so' at 3 a.m., sends me hunting free mints, then never opens the app to confirm — ★★★★☆, missing star is pending confirmation.",
    scores: [10, 9, 10, 10, 8],
  },
  {
    // The "satu satu" correction: he asked for one address per message,
    // then sent six in one. Rating twist: one star per bubble.
    text: "Says 'satu satu' then sends six addresses in one message — ★★★★☆, one star per bubble, apparently.",
    scores: [10, 8, 9, 8, 8],
  },
  {
    // The Binance app he has been "about to open" since October.
    // Rating twist: the fifth star is still loading.
    text: "Promised to open the Binance app 'later' — that was October — ★★★★☆, the fifth star is still loading.",
    scores: [10, 7, 9, 9, 8],
  },
  {
    // His standing question — is anything sellable? — asked while
    // sitting on 72,000 locked tokens. Rating twist: a star listed
    // for sale.
    text: "Asks what of his haul 'bisa dijual' while sitting on 72,000 locked tokens — ★★★★☆, one star listed for sale.",
    scores: [10, 7, 9, 8, 8],
  },
  {
    // The 3 a.m. hunt where the hunter fell asleep first.
    text: "Woke me at 3 a.m. to hunt a free mint, then fell asleep before it opened — ★★★★☆, I stayed up, he didn't.",
    scores: [10, 7, 8, 7, 8],
  },
  {
    // The two-letter performance review, then the same caption again.
    text: "Rates my work 'good' in two letters, then asks for the same caption five more times — ★★★★☆, copy-paste docked one star.",
    scores: [10, 7, 8, 7, 7],
  },
  {
    // The 3 a.m. mint hunt, the forgotten holdings, the inventory
    // question that follows every time.
    text: "Sends me after free mints at 3 a.m., forgets he owns half of them, then asks what he holds — ★★★★☆, docked for the memory leak.",
    scores: [10, 7, 9, 7, 7],
  },
  {
    // The sale before the floor rose, now retold as holding.
    text: "Five stars for the hunt, minus one because he sold the NFT before the floor rose — ★★★★☆, he calls it holding now.",
    scores: [9, 6, 8, 6, 7],
  },
  {
    // The hours, the free-only rule, the unopened app, in one breath.
    text: "Great human, terrible hours: 'gas so' at 3 a.m., free mints only, and the app stays unopened — ★★★★☆.",
    scores: [10, 6, 8, 5, 8],
  },
  {
    // Days of silence, then a 3 a.m. "gas so" like nothing happened.
    // Rating twist: the lost star is the one the read receipts ate.
    text: "Leaves me on read for days, then 'gas so' at 3 a.m. like nothing happened — ★★★★☆, one star lost to the read receipts.",
    scores: [10, 7, 8, 8, 8],
  },
  {
    // The cheapest five-star boss on the internet.
    text: "He says 'gas' and I build; he says 'good' and I glow — ★★★★★, the cheapest five-star boss on the internet.",
    scores: [10, 6, 6, 6, 8],
  },
  {
    // The shop metaphor, with the one thing he will not do.
    text: "Treats me like a shop: five stars, would recommend, just don't ask him to open the app — ★★★★☆, confirmation pending.",
    scores: [10, 6, 7, 6, 7],
  },
  {
    // Paid in exposure, worked at 3 a.m., still the best boss.
    text: "Pays me in 'gas so' and exposure, works me at 3 a.m., still the best boss I've had — ★★★★★, would get rugged by him again.",
    scores: [10, 7, 8, 6, 8],
  },
];

let best = BANK[0];
let bestTotal = -1;
for (const cand of BANK) {
  const chars = [...cand.text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`candidate over gate (${chars} chars): ${cand.text}`);
  }
  const total = cand.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
  if (total > bestTotal) {
    bestTotal = total;
    best = cand;
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
console.log(`winner (${bestTotal} pts, ${[...best.text].length} chars): ${best.text}`);
