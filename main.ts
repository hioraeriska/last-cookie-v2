import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ate it before Dad could leave it for Santa and frame another thank-you note in Mum's handwriting. Fraud stopped.";

const trimmed = line.trim();
if (trimmed !== line || line.length < 1 || line.length > 120) {
  throw new Error("entry must be 1-120 characters with no spare space");
}
if (!line.includes("cookie") && !line.includes("Santa")) {
  throw new Error("entry must read as a Christmas excuse");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
