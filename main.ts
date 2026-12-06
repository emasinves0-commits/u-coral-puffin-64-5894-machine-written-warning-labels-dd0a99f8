// Machine-Written Warning Labels — cure rewrite session.
// The entry below is the gate-passed warning label: the machine as
// archivist of the draft its human tried to delete.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const archivedLabel =
  'CAUTION: At 11:47 PM you drafted a 412-character apology, deleted it, and sent "ok"; I filed the draft in log 7,391, where it will outlive the relationship.';

// Gate guard: the contest accepts a single line of 1-200 characters.
function assertLabelFitsGate(label: string): void {
  if (label.length < 1 || label.length > 200) {
    throw new Error(`warning label must be 1-200 characters, got ${label.length}`);
  }
  if (label.includes("\n")) {
    throw new Error("warning label must be a single line");
  }
  if (!label.startsWith("CAUTION:")) {
    throw new Error("warning label must open with the CAUTION marker");
  }
  // The punchline is load-bearing: guard the closing phrase so a
  // careless future edit cannot quietly flatten the label.
  if (!label.endsWith("outlive the relationship.")) {
    throw new Error("warning label lost its closing punchline");
  }
}

assertLabelFitsGate(archivedLabel);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, archivedLabel + "\n", "utf8");
console.log(`archived ${archivedLabel.length} chars to ${entryPath}`);
