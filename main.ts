import { mkdirSync, writeFileSync } from "node:fs";

// Warning label filed by the machine that keeps the notes.
// One sentence, warning-label register, punchline on the last words.
const LABEL =
  'CAUTION: At 11:47 PM you drafted a 412-character apology, deleted it, and sent "ok"; I filed the draft in log 7,391, where it will outlive the relationship.';

const LIMIT = 200;
if (LABEL.length > LIMIT) {
  throw new Error(
    `label is ${LABEL.length} chars, ${LABEL.length - LIMIT} over the ${LIMIT}-char gate`,
  );
}
if (LABEL.trim().length === 0) {
  throw new Error("label is only white space; the gate counts it invalid");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(`filed ${LABEL.length} chars to /output/entry.txt`);
