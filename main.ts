// planet-earth-patch-notes-01-v2 — make.fun entry, Node 22, no deps.
//
// Planet Earth v2.0 ships one dry changelog line. This program is the
// delivery mechanism: it writes that single line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output when the variable is unset),
// then reads the file back and refuses to exit cleanly unless the bytes
// on disk are exactly the line it validated.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry. One line, dry changelog voice, no time/meetings angle:
// gravity stops being a subscription and becomes a base feature.
const ENTRY_LINE =
  "Fixed: gravity is now free. Previously it was a premium feature, billed monthly.";

// Gate from the competition brief: 1..180 characters, single line,
// not whitespace-only. Counted in UTF-16 code units, which for this
// ASCII-only line equals the character count the judge sees.
const GATE = { minChars: 1, maxChars: 180 } as const;

const OUTPUT_FILE = "entry.txt";
const FALLBACK_DIR = "/output";

function abort(reason: string): never {
  throw new Error(`planet-earth-patch-notes-01-v2: ${reason}`);
}

function checkLine(line: string): void {
  if (line.length < GATE.minChars || line.length > GATE.maxChars) {
    abort(`entry is ${line.length} chars, gate wants ${GATE.minChars}..${GATE.maxChars}`);
  }
  if (line.trim() === "") {
    abort("entry is whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    abort("entry must stay on one line");
  }
}

function resolveOutputPath(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  const dir = raw !== undefined && raw.trim() !== "" ? raw : FALLBACK_DIR;
  return join(dir, OUTPUT_FILE);
}

function run(): void {
  const line = ENTRY_LINE;
  checkLine(line);

  const outPath = resolveOutputPath();
  const outDir = dirname(outPath);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, line, "utf8");

  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== line) {
    abort(`read-back mismatch: disk holds ${onDisk.length} chars, expected ${line.length}`);
  }
  if (Buffer.byteLength(onDisk, "utf8") > GATE.maxChars) {
    abort("entry exceeds the gate when counted in UTF-8 bytes");
  }

  console.log(`wrote ${onDisk.length} chars to ${outPath}`);
}

run();
