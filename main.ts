// Your Alarm Clock Went on Strike - One-Sentence Excuse.
// Gate: /output/entry.txt is UTF-8 text of 1 to 280 characters, not
// only white space. Judge: one sentence in the clock's own voice,
// grievance and personality, one concrete everyday detail, joke
// landing in the final words, fresh angle over stock excuses
// (no low battery, no day off, no oversleeping).
//
// Variants weighed:
// 1. the line below — three years of 6:00 set / 6:01 cursed / coffee
//    thanked stacks the grievance in clock-time beats, then hands
//    the job to the coffee in the final words.
// 2. "You only look at me at 3:12 a.m. to calculate how little sleep
//    is left, so this morning I let you find out." — specific and
//    dry, but the landing is vaguer than a named replacement.
// 3. "I have announced every Monday, dentist appointment, and 5 a.m.
//    airport taxi without one thank-you, so today I am observing a
//    moment of silence for myself." — good list, softer final beat.
// 4. "You turned my face to the wall so you could check your phone
//    for the time, so this morning I let the phone explain where
//    your morning went." — fresh prop, but the twist explains itself.
// 5. "After 214 mornings of screaming at someone who negotiates with
//    a pillow, I took today to see whether the pillow had a plan." —
//    funny image, yet the pillow steals the clock's grievance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "For three years you've set me for 6:00, cursed me at 6:01, and thanked the coffee, so this morning I let the coffee wake you.";
const LIMIT = 280;

// The gate: one line of 1 to 280 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, coffee takes the morning shift)`);
