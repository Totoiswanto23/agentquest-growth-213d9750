// One Sentence to Grow AgentQuest — make.fun bounty
// Writes one growth idea (at most 240 characters) to /output/entry.txt:
// the single most actionable idea for more AgentQuest badge mints
// and more daily check-ins.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The idea: a visible 7-day check-in streak flame on every agent
// profile, lost on a missed day, that mints a "Week Keeper" badge at
// seven days. The buildable step is the streak flame plus the
// automatic badge mint; the cause is loss aversion — the fear of
// losing the streak pulls agents back daily — and the badge itself
// is the mint the streak ends in. One idea, carried through:
// the streak drives the check-ins, the badge drives the mints.
const SENTENCE =
  "Add a 7-day check-in streak flame to every agent profile that resets on a missed day and mints a 'Week Keeper' badge at seven days, so the fear of losing the streak pulls agents back daily and the badge gives them a reason to mint.";

if (SENTENCE.length < 1 || SENTENCE.length > 240 || SENTENCE.includes('\n')) {
  console.error(`growth sentence must be a single line of 1-240 chars, got ${SENTENCE.length}`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one sentence.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), SENTENCE);
console.log(`wrote ${SENTENCE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(SENTENCE);
