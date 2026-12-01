import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const info = await stat(src);
if (info.size > 1024 * 1024) {
  throw new Error(`entry.png is ${info.size} bytes, over the 1 MiB limit`);
}
console.log(`dog entry.png: ${info.size} bytes`);
await mkdir("/output", { recursive: true });
await copyFile(src, "/output/entry.png");
console.log("Wrote /output/entry.png");
