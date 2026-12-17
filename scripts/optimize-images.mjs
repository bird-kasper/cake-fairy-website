import sharp from "sharp";
import fs from "node:fs"; import path from "node:path";
const root = "public/assets/images"; const src = "../assets/images"; // originals live in the mirror folder
const out = [];
async function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) await walk(p); else if (/\.(jpe?g|png)$/i.test(e.name)) out.push(p); } }
await walk(src);
let before = 0, after = 0;
for (const f of out) {
  const rel = path.relative(src, f).replace(/\.(jpe?g|png)$/i, "");
  const isGallery = rel.startsWith("gallery/");
  const isLogo = rel.startsWith("logo/");
  const sizes = isGallery ? [["", 1600], ["-sm", 640]] : isLogo ? [["", 256]] : [["", 1200]];
  before += fs.statSync(f).size;
  for (const [suf, w] of sizes) {
    const dest = path.join(root, rel + suf + ".webp"); fs.mkdirSync(path.dirname(dest), { recursive: true });
    const info = await sharp(f).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: isGallery && suf === "-sm" ? 72 : 78, effort: 5 }).toFile(dest);
    after += info.size;
  }
}
console.log("originals", (before / 1e6).toFixed(1) + "MB", "-> webp total", (after / 1e6).toFixed(1) + "MB");
