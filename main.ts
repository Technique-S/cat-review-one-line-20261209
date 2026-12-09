/**
 * Your Cat's One-Line Review of Your Life Choices
 *
 * Writes one line, at most 199 characters, of the review a cat would write
 * about its human's life choices, to /output/entry.txt. The line is fixed and
 * original: every run produces the same bytes.
 */
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "Your career is a podcast about your career, your hours are a green flag, your savings are a rumor, and I have eaten your anniversary cake.";

const OUT = "/output/entry.txt";

function main(): void {
  const line = LINE.trim();

  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry line must be 1..199 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  const payload = line + "\n";
  writeFileSync(OUT, payload, "utf8");
  chmodSync(OUT, 0o644);

  const readBack = readFileSync(OUT, "utf8");
  if (readBack !== payload) {
    throw new Error("read-back of the entry does not match what was written");
  }

  const digest = createHash("sha256").update(payload, "utf8").digest("hex");
  process.stderr.write(`entry.txt: ${line.length} characters, sha256 ${digest}\n`);
}

main();
