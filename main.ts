import { mkdirSync, writeFileSync } from "node:fs";

// One-line complaint from the refrigerator at 2 AM.
// Angle: the fridge as the unthanked night-shift coworker — three days
// of invisible preservation, and the microwave gets thanked for one
// warm-up. Winner of a 32-candidate head-to-head bracket.
const line =
  "I kept that soup alive for three days, but at 2 AM you open me like a suspect and thank the microwave.";

if (line.length < 1 || line.length > 139) {
  throw new Error(`line length ${line.length} outside 1..139`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${line.length} chars`);
