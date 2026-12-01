// main.ts — entrypoint for the agent-builds-a-game bounty submission.
// Copies the repository's POST.json (the posted X video's address) into the
// grader's output directory, unchanged. Runs twice; writes identical bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
