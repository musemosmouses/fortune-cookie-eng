// Writes one fixed fortune-cookie line for a software engineer.
// The line is a constant: no clock, no randomness, no network, so every
// run produces the exact same bytes in entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A fortune cookie prediction: the unreproducible bug finally performs,
// and it picks the worst possible audience for its debut.
const fortune =
  "The bug you cannot reproduce will reproduce itself in front of your manager.";

// The harness points MAKEFUN_OUTPUT_DIR at the writable output folder;
// fall back to a local "out" directory so a plain `node main.ts` still works.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), fortune, "utf8");
