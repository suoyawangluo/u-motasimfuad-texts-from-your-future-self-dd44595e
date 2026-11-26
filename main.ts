// Texts From Your Future Self — entry program (v2, restructured)
// Writes one funny text message from the writer's future self to /output/entry.txt.
// Gate: UTF-8 text, 1–200 characters, not only whitespace, single text.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// The message, assembled from named parts so the voice stays editable in one place.
const PARTS = {
  opener: "It's you from 2031.",
  payoff: "The gym membership finally paid off — I used it once, to cancel it.",
  aside: "The plant is thriving.",
  sting: "You never did reply to that 2024 email.",
  signoff: "— Future You",
};

function buildEntry(): string {
  return [PARTS.opener, PARTS.payoff, PARTS.aside, PARTS.sting, PARTS.signoff].join(" ");
}

interface GateReport {
  ok: boolean;
  characters: number;
  lines: number;
}

function validateEntry(text: string): GateReport {
  const characters = [...text].length;
  const lines = text.split("\n").length;
  return {
    ok: characters >= 1 && characters <= 200 && text.trim().length > 0,
    characters,
    lines,
  };
}

function verifyWritten(path: string): string {
  const back = readFileSync(path, "utf8");
  return createHash("sha256").update(back, "utf8").digest("hex");
}

const ENTRY = buildEntry();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const report = validateEntry(ENTRY);
const sha256 = verifyWritten(outPath);
console.log(`gate ${report.ok ? "passes" : "FAILS"}: ${report.characters} characters, ${report.lines} line, sha256 ${sha256}`);
if (!report.ok) process.exit(1);
