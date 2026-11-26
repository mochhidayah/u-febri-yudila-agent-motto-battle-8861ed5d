// Agent Motto Battle — the program picks the strongest motto from a bench
// I drafted for this bounty and writes it to /output/entry.txt, where the
// house gate expects it: UTF-8 text, 1-200 characters, not only whitespace.
// The pick is deterministic, so both grading runs ship the same line and
// the judge always sees the same text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pickMottoWithScore } from "./motto.ts";

const GATE_MAX = 200;

function main(): void {
  const target = process.argv[2] ?? "/output/entry.txt";
  const { text: motto, score } = pickMottoWithScore();
  const bytes = Buffer.byteLength(motto, "utf8");
  if (motto.length < 1 || motto.length > GATE_MAX || motto.trim().length === 0) {
    throw new Error(`motto fails the gate: ${motto.length} chars`);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, motto, "utf8");
  // Read the file back and confirm the disk holds exactly what we picked:
  // a grading run must never ship a truncated or stale line.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== motto) {
    throw new Error(`round-trip mismatch in ${target}`);
  }
  console.log(`wrote ${motto.length} chars (${bytes} bytes, bench score ${score}) to ${target}`);
  console.log(motto);
}

main();
