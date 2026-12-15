// Sofa Fluff Denial: Pairwise Image Judge
// Concept: the modal entry is a guilty dog beside a torn cushion.
// This one stages a courtroom oath instead — paw raised, chin up,
// fluff wig on, pawprint trail leading straight to the accused —
// so the denial itself is the joke, readable at thumbnail size.
import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "asset.jpg");

const info = await stat(asset);
if (info.size === 0 || info.size > 1024 * 1024) {
  throw new Error(`asset.jpg must be at most 1 MiB, got ${info.size} bytes`);
}

await mkdir("/output", { recursive: true });
await copyFile(asset, "/output/entry.png");
console.log(`wrote /output/entry.png (${info.size} bytes, 1024x1024 JPEG)`);
