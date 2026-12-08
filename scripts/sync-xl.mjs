// Lists every public/images/products/*-xl.webp into XL_FILES in src/products.js.
import fs from "node:fs";
const dir = "public/images/products";
const files = fs.readdirSync(dir).filter((f) => f.endsWith("-xl.webp")).map((f) => f.replace(/-xl\.webp$/, "")).sort();
const block = `export const XL_FILES = new Set([\n${files.map((f) => `  "${f}",`).join("\n")}\n]);`;
let src = fs.readFileSync("src/products.js", "utf8");
src = src.replace(/export const XL_FILES = new Set\(\[[\s\S]*?\]\);/, block);
fs.writeFileSync("src/products.js", src);
console.log(files.length, "xl files");
