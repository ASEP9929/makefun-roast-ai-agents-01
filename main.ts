import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of overhyped AI agents (single sentence, 1-160 chars).
// Draft 1: "AI agents have the confidence of a keynote speaker and the
// follow-through of a browser tab you meant to close."
// Revision 1: sharpened the target with "Every" and kept the keynote/tab turn.
// Revision 2: "swagger" over "confidence" for punch; "staying power" pairs
// better with a tab you meant to close. Fresh angle: hype confidence vs.
// disposable follow-through — no hallucination/apology/job-stealing stock bits,
// no named person or company, playful tone.
const entry =
  "Every AI agent has the swagger of a keynote speaker and the staying power of a browser tab you meant to close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
