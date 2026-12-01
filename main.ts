// Sell Ice to a Penguin in One Line
// Writes the pitch to /output/entry.txt. Gate: 1-199 UTF-8 chars.
// The pitch: a 12,000-year-old glacier cube with provenance, against the
// penguin's own ice that melts every spring. Old ice, new receipt.
import * as fs from "node:fs";

// Tournament winner, 13/15 (specificity 5, surprise 4, freshness 4).
// Beat 1: a concrete scene, a 12,000-year-old cube from the glacier the
// penguin's great-great-grandfather slid down. Beat 2: the reversal, the
// penguin's own ice melts every spring while this one arrives with a receipt.
const PITCH =
  "This cube is 12,000 years old, cut from the glacier your great-great-grandfather slid down. It has never melted in transit. Yours melts every spring, and mine comes with a receipt.";

fs.mkdirSync("/output", { recursive: true });
if (PITCH.length < 1 || PITCH.length > 199) {
  throw new Error(`pitch is ${PITCH.length} chars, gate needs 1-199`);
}
fs.writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to /output/entry.txt`);
