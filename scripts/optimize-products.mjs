import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const srcDir = process.env.SRC_DIR || "/tmp/stitch-assets/products";
const outDir = path.resolve("public/images/products");
fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter((name) => name.endsWith(".png"));

for (const file of files) {
  const base = file.replace(/\.png$/, "");
  const input = path.join(srcDir, file);
  const image = sharp(input);
  const meta = await image.metadata();

  await sharp(input)
    .webp({ quality: 76, alphaQuality: 82, effort: 5 })
    .toFile(path.join(outDir, `${base}.webp`));

  await sharp(input)
    .resize({ height: 720, withoutEnlargement: true })
    .webp({ quality: 68, alphaQuality: 76, effort: 5 })
    .toFile(path.join(outDir, `${base}-sm.webp`));

  await sharp(input)
    .resize({ height: 1000, withoutEnlargement: true })
    .png({ compressionLevel: 9, effort: 8 })
    .toFile(path.join(outDir, `${base}.png`));

  const png = fs.statSync(path.join(outDir, `${base}.png`)).size;
  const webp = fs.statSync(path.join(outDir, `${base}.webp`)).size;
  const sm = fs.statSync(path.join(outDir, `${base}-sm.webp`)).size;
  console.log(
    `${base} ${meta.width}x${meta.height}  webp ${Math.round(webp / 1024)}kb  sm ${Math.round(sm / 1024)}kb  png ${Math.round(png / 1024)}kb`
  );
}
