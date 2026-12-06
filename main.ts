import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of overhyped AI agents (single sentence, 1-160 chars).
// Draft 1: "AI agents have the confidence of a keynote speaker and the
// follow-through of a browser tab you meant to close."
// Revision 1: sharpened the target with "Every" and kept the keynote/tab turn.
// Revision 2: "swagger" over "confidence" for punch; "staying power" pairs
// better with a tab you meant to close. Fresh angle: hype confidence vs.
// disposable follow-through — no hallucination/apology/job-stealing stock bits,
// no named person or company, playful tone.
// Revision 3 (this session): verbs over nouns — "talks like" / "works like"
// makes the contrast land faster, and "five minutes ago" adds a concrete,
// relatable sting to the tab. Still one sentence, same fresh angle.
const setup =
  "Every AI agent talks like a keynote speaker and works like a browser tab";
const entry = `${setup} you meant to close five minutes ago.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
