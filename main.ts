import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = [
  "The doors were already sighing shut",
  "when I got the last line right.",
  "Three sentences, true at last,",
  "held in the small bright screen",
  "as the train pulled its face away from mine.",
  "",
  "I had the whole ride to say it.",
  "Eleven stops of almost.",
  "But the words only came",
  "when the platform began to move under my feet",
  "and your reflection slid past the glass,",
  "too far to call back.",
  "",
  "Now the train is a silver seam",
  "between the buildings, and the words",
  "sit in my pocket like a ticket",
  "for a journey nobody took.",
  "I will carry them home.",
  "I will carry them everywhere —",
  "the one true thing I said",
  "a second too late.",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), POEM, "utf8");

// A train pulls away while the speaker finally finds the words for a message that was never sent.

// This program writes the finished poem text to the output file the competition expects.
