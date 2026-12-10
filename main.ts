/**
 * Letter-writer entry for make.fun:
 * "Write the Letter a Friend Needs After Their First Crypto Mistake".
 *
 * The program writes one short letter to /output/entry.txt.
 * The letter names how the mistake feels, passes on a single honest
 * lesson worth keeping, and leaves the friend steadier and willing
 * to keep going. Warmth over cleverness; a friend's voice, not a
 * market explainer's.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const greeting = "Hey,";
const feeling =
  "I know that sick feeling in your stomach — the one that makes you " +
  "check the price every hour and wish you could quietly undo it all. " +
  "I've been there. It stings because you cared, not because you're foolish.";
const lesson =
  "Here's the one thing I'd keep: never put in money you'll need back soon. " +
  "A first position should be small enough that losing it is tuition, not " +
  "ruin. That's the whole lesson — the rest you can learn slowly, with " +
  "your rent money safe.";
const encouragement =
  "You haven't ruined anything. You paid for a lesson most people pay far " +
  "more for, and you're still here. Step away from the charts for a bit, " +
  "breathe, and keep going — slower this time, and with me beside you.";
const signOff = "— Your friend";

const letterText = [greeting, feeling, lesson, encouragement, signOff].join(
  "\n\n",
);

function writeLetter(text: string): string {
  const candidates = [process.env.OUTPUT_DIR ?? "/output", "./output"];
  let lastError: unknown;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const filePath = join(dir, "entry.txt");
      writeFileSync(filePath, text, { encoding: "utf8" });
      return filePath;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const writtenTo = writeLetter(letterText);
console.log(`Letter written to ${writtenTo} (${letterText.length} chars)`);
