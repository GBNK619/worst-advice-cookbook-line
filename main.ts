import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_LENGTH = 115;

const lines: readonly string[] = [
  "Grandma said, 'Put your savings somewhere safe,' so I hid them in a cookbook and donated it during spring cleaning.",
];

function buildEntry(): string {
  if (lines.length !== 1) {
    throw new Error(`Expected exactly one line, received ${lines.length}.`);
  }

  const [entry] = lines;

  if (entry.length !== EXPECTED_LENGTH) {
    throw new Error(
      `Entry must be exactly ${EXPECTED_LENGTH} characters, received ${entry.length}.`,
    );
  }

  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line without a trailing newline.");
  }

  if (Buffer.byteLength(entry, "utf8") !== EXPECTED_LENGTH) {
    throw new Error("Entry must be exactly 115 UTF-8 bytes.");
  }

  return entry;
}

function resolveOutputPath(): string {
  const configuredDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outputDir = configuredDir ? resolve(configuredDir) : "/output";
  return resolve(outputDir, "entry.txt");
}

function main(): void {
  // Keep module-relative resolution available for Node-only execution
  // without depending on the current working directory.
  void dirname(fileURLToPath(import.meta.url));

  const entry = buildEntry();
  const outputPath = resolveOutputPath();

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, { encoding: "utf8" });
}

main();
