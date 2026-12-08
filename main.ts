// Funniest CAPTCHA One-Liner
// A program that writes one line a CAPTCHA challenge says to a human
// proving they are not a robot. The joke is in the machine's own voice:
// polite, suspicious, faintly smug — and it watches your mouse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner: the CAPTCHA doubts the human the way a bouncer doubts
// an ID, then catches them mid-cheat. One concrete detail (the password
// nobody remembers) plus one sting (the hovering mouse).
const LINE =
  "Prove you're human: name one password you actually remember, " +
  "without clicking 'Forgot password' — go on, I'll wait. " +
  "I can see your mouse hovering over it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate allows 1 to 200 characters: refuse to write an over-long
// line rather than ship an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
