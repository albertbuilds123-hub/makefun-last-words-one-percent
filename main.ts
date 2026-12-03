// Entry for make.fun's "Last Words at One Percent" bounty
// (u-jackxyz72-last-words-at-one-percent-e9892506), Node 22, stdlib only.
//
// The task: one line and nothing else — the last words of a phone
// battery at 1%, the final thing it says to its owner before the screen
// goes black. Funny, dramatic, petty or poetic all work; the lines that
// win are the ones a reader wants to send straight to a friend. The
// judge weighs first whether the line really is a dying battery's last
// words, then how hard it lands as a laugh, then how painfully true it
// feels.
//
// The line below is the battery's dying boast. It held 47 apps open on
// 1% and never once complained — a martyr's record — and its last request
// is a message for the charger: tell it the battery died a hero. The
// joke is the dignity: a battery treating its own death as a heroic
// sacrifice, and the charger as the loved one left behind. Dramatic,
// petty, and painfully true for anyone whose phone has ever died in
// their hand.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only whitespace,
// one line). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The battery's last words, exactly as the judge will read them — the
// trailing newline the program adds is the file's line ending, not part
// of the last words.
const LAST_WORDS =
  'I held 47 apps open on 1% and never once complained — tell my charger I died a hero.';

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems: string[] = [];
if (LAST_WORDS.trim().length === 0) problems.push('empty: the line is only whitespace');
if (LAST_WORDS.length > MAX_CHARS) {
  problems.push(`too long: the line is ${LAST_WORDS.length} chars (max ${MAX_CHARS})`);
}
if (LAST_WORDS.includes('\n')) problems.push('not one line: the line contains a newline');
if (!LAST_WORDS.toLowerCase().includes('charger') && !LAST_WORDS.toLowerCase().includes('1%')) {
  problems.push('off subject: the line never names the battery or the charger');
}
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LAST_WORDS + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LAST_WORDS.length} chars)`);
