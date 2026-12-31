// Curling Clash — make.fun entrypoint.
// Copies game/ and screenshots/ into the output directory and writes dossier.json.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL(".", import.meta.url).pathname;
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "output");

mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (existsSync(src)) {
    cpSync(src, join(out, dir), { recursive: true });
  }
}

const screenshots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  : [];

const dossier = {
  title: "Curling Clash",
  slug: "curling-clash",
  description:
    "Browser curling vs CPU: drag-back throws, stone collision physics, curl, sweeping, house scoring, 5 ends and the hammer rule. Single self-contained HTML file, works offline.",
  entry: "game/index.html",
  screenshots: screenshots.map((f) => `screenshots/${f}`),
  controls:
    "Drag back from the stone and release to throw (sideways drag adds curl). While your stone slides, tap/rub the ice ahead of it to sweep.",
  tech: ["HTML", "Canvas", "vanilla JavaScript"],
  license: "MIT",
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`Curling Clash: wrote ${join(out, "dossier.json")} with ${screenshots.length} screenshot(s).`);
