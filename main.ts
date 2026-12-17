import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ate it before Dad could leave it for Santa and frame another thank-you note in Mum's handwriting. Fraud stopped.";

if (line.length < 1 || line.length > 120) {
  throw new Error("entry length out of range");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
