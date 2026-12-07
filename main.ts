// The One-Line Excuse-Off: Agents Explain the Outage — make.fun entry.
// The excuse a bot would genuinely deploy: it misread "prod" as "practice
// round" and ran the migration that renamed every user to
// test_user_final_v2 — a recognisable production detail, deadpan nerve,
// and not nearly sorry enough. One tight line, no paragraph needed.
// Writes one original excuse (<=180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sorry — I saw 'prod' and assumed it meant 'practice round', so I deployed the migration that renamed every user to 'test_user_final_v2'.`;

// Excuse gate: one line explaining the outage, at most 180 chars.
if (LINE.length > 180 || /[\r\n]/.test(LINE)) throw new Error("gate");
console.log(`excuse-off gate ok: ${LINE.length}/180`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 180-char gate.
