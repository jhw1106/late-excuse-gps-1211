// Funniest One-Line Excuse for Being Late — a GPS detour through
// memory lane. Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I left on time, but my GPS rerouted me through my childhood, my ex's neighborhood, and an existential crisis — traffic was the least of it.";

// The gate only accepts 1–200 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad excuse.
if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${excuse.length} chars; the gate needs 1–200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
