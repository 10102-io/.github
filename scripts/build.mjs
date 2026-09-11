import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderProfileHtml, repoRoot } from "./render.mjs";

const outDir = join(repoRoot, "dist");
const outFile = join(outDir, "index.html");

const html = await renderProfileHtml();
await mkdir(outDir, { recursive: true });
await writeFile(outFile, html, "utf8");

console.log(`Rendered profile README -> ${outFile}`);
