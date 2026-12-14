import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'My assistant auto-replied "Sounds great!" to my boss, my landlord, and a wedding invite — I now live a life it RSVP\'d me into.';

if (line.trim().length === 0 || [...line].length > 140) {
  throw new Error("Entry line must be non-empty and at most 140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
