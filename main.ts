// Grandpa Napping Through His Own Birthday Surprise.
// Copies the committed entry picture to the output directory.
import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.png");
copyFileSync(join(here, "entry.png"), outFile);
chmodSync(outFile, 0o644);
console.log("entry.png written to " + outFile);
