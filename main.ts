import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
await mkdir("/output", { recursive: true });
await copyFile(join(here, "entry.png"), "/output/entry.png");
console.log("Wrote /output/entry.png");
