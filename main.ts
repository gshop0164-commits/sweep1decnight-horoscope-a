// Programmer horoscope — variant A: Mercury in retrograde means a merge
// conflict with someone you love.
import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Mercury is in retrograde, so expect a merge conflict with someone you love, a rebase at 3am, and a commit message you will regret.";
const CHAR_LIMIT = 159;

const issues: string[] = [];
if (HOROSCOPE.length === 0) issues.push("horoscope is empty");
// A horoscope is one line: any newline breaks the gate.
if (HOROSCOPE.includes("\n")) issues.push("horoscope must be one line");
if (HOROSCOPE.length > CHAR_LIMIT) {
  issues.push(`horoscope is ${HOROSCOPE.length} chars, over ${CHAR_LIMIT}`);
}
if (issues.length > 0) throw new Error("gate failed: " + issues.join("; "));

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, HOROSCOPE, "utf8");
const stored = readFileSync(entryPath, "utf8");
if (stored !== HOROSCOPE) throw new Error("entry.txt mismatch after write");
console.log(`Horoscope written: ${stored.length} characters (limit ${CHAR_LIMIT})`);
