// Entrypoint for the "agent builds a game" bounty entry.
//
// What this program does is deliberately tiny: it takes the POST.json
// sitting at the root of this repository — the file that holds the URL
// of the X post carrying our video — and places an exact copy of it
// into the directory the grader tells us to write to.
//
// The grader runs this program twice and expects both runs to leave
// behind byte-identical files, so there is no timestamp, no random
// value and no extra output here: just one plain file copy.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Where the repository lives (defaults to the current directory) and
// where the grader wants its output (defaults to a folder named "out").
const repoRoot = process.env.MAKEFUN_BOT_DIR ?? ".";
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function placePostFile() {
  const source = resolve(repoRoot, "POST.json");
  const target = resolve(destinationDir, "POST.json");

  mkdirSync(destinationDir, { recursive: true });

  // Read the file in and write it back out untouched, so the copy is
  // an exact duplicate of what the repository holds.
  const contents = readFileSync(source);
  writeFileSync(target, contents);
}

placePostFile();
