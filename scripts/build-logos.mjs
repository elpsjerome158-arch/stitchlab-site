import fs from "node:fs";
import path from "node:path";
import { parse as parseFont } from "opentype.js/dist/opentype.mjs";

const outDir = path.resolve("public/images/logos");
fs.mkdirSync(outDir, { recursive: true });

const fonts = {
  anton: "/tmp/fonts/anton.ttf",
  archivo: "/tmp/fonts/archivo.ttf",
  bebas: "/tmp/fonts/bebas.ttf",
  bowlby: "/tmp/fonts/bowlby.ttf",
  bungee: "/tmp/fonts/bungee.ttf",
  kaushan: "/tmp/fonts/kaushan.ttf",
  lobster: "/tmp/fonts/lobster.ttf",
  pirata: "/tmp/fonts/pirata.ttf",
  rubik: "/tmp/fonts/rubikmono.ttf",
  unifraktur: "/tmp/fonts/unifraktur.ttf",
};

function pathData(fontPath) {
  return fontPath.commands
    .map((cmd) => {
      const n = (value) => {
        if (!Number.isFinite(value)) throw new Error("non-finite path point");
        return value.toFixed(2);
      };
      if (cmd.type === "M") return `M${n(cmd.x)} ${n(cmd.y)}`;
      if (cmd.type === "L") return `L${n(cmd.x)} ${n(cmd.y)}`;
      if (cmd.type === "Q") return `Q${n(cmd.x1)} ${n(cmd.y1)} ${n(cmd.x)} ${n(cmd.y)}`;
      if (cmd.type === "C") return `C${n(cmd.x1)} ${n(cmd.y1)} ${n(cmd.x2)} ${n(cmd.y2)} ${n(cmd.x)} ${n(cmd.y)}`;
      if (cmd.type === "Z") return "Z";
      throw new Error(`Unknown path command ${cmd.type}`);
    })
    .join("");
}

function flames(x, y, width) {
  const count = 8;
  let d = "";
  const step = width / count;
  for (let i = 0; i < count; i += 1) {
    const left = x + i * step + step * 0.12;
    const w = step * 0.76;
    const h = 40 + (i % 2 === 0 ? 16 : 6);
    const mid = left + w * 0.42;
    d += `M${(left + w * 0.18).toFixed(1)} ${y.toFixed(1)}`;
    d += `C${left.toFixed(1)} ${(y - h * 0.45).toFixed(1)} ${(mid - 4).toFixed(1)} ${(y - h * 0.72).toFixed(1)} ${mid.toFixed(1)} ${(y - h).toFixed(1)}`;
    d += `C${(mid + w * 0.2).toFixed(1)} ${(y - h * 0.62).toFixed(1)} ${(left + w).toFixed(1)} ${(y - h * 0.28).toFixed(1)} ${(left + w * 0.78).toFixed(1)} ${y.toFixed(1)}Z`;
  }
  return d;
}

function wordmark(fontFile, text, fontSize, { fill, stroke, strokeWidth = 2.4, flame = false }) {
  if (text !== "StitchLab" && text !== "STITCHLAB") {
    throw new Error(`Refusing to draw “${text}”`);
  }
  const font = parseFont(fs.readFileSync(fontFile));
  const missing = [];
  for (const char of text) {
    if (!font.charToGlyph(char).unicode) missing.push(char);
  }
  if (missing.length) {
    throw new Error(`${path.basename(fontFile)} is missing ${missing.join(", ")} for “${text}”`);
  }
  const measured = font.getPath(text, 0, 0, fontSize).getBoundingBox();
  const padX = stroke ? 16 : 10;
  const padBottom = stroke ? 16 : 12;
  const padTop = flame ? 52 : stroke ? 18 : 14;
  const width = measured.x2 - measured.x1;
  const height = measured.y2 - measured.y1;
  const drawn = font.getPath(text, padX - measured.x1, padTop - measured.y1, fontSize);
  const d = pathData(drawn);
  const vbW = (width + padX * 2).toFixed(1);
  const vbH = (height + padTop + padBottom).toFixed(1);
  const paint = stroke
    ? `fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" paint-order="stroke"`
    : `fill="${fill}"`;
  const crown = flame
    ? `<path fill="#E8401C" d="${flames(padX, padTop - measured.y1 + measured.y1 - 4, width)}"/>`
    : "";
  // Place flames just above the cap height. measured.y1 is negative for most fonts
  // when y=0 is the baseline. The drawn path baseline is at padTop - measured.y1.
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="${text}">
  <title>${text}</title>
  <!-- word: ${text} -->
  ${crown}
  <path ${paint} d="${d}"/>
</svg>
`;
}

function flameMark(fontFile, text, fontSize, fill) {
  if (text !== "StitchLab") throw new Error(text);
  const font = parseFont(fs.readFileSync(fontFile));
  for (const char of text) {
    if (!font.charToGlyph(char).unicode) throw new Error(`missing ${char}`);
  }
  const measured = font.getPath(text, 0, 0, fontSize).getBoundingBox();
  const padX = 10;
  const padBottom = 8;
  const flameH = 42;
  const width = measured.x2 - measured.x1;
  const height = measured.y2 - measured.y1;
  const baseline = flameH + 6 - measured.y1;
  const drawn = font.getPath(text, padX - measured.x1, baseline, fontSize);
  const topOfLetters = baseline + measured.y1;
  const d = pathData(drawn);
  const vbW = width + padX * 2;
  const vbH = flameH + 6 + height + padBottom;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW.toFixed(1)} ${vbH.toFixed(1)}" role="img" aria-label="${text}">
  <title>${text}</title>
  <!-- word: ${text} -->
  <path fill="#E8401C" d="${flames(padX, topOfLetters - 2, width)}"/>
  <path fill="${fill}" d="${d}"/>
</svg>
`;
}

const jobs = [
  ["flame-blackletter.svg", flameMark(fonts.unifraktur, "StitchLab", 120, "#111111")],
  ["flame-blackletter-cream.svg", flameMark(fonts.unifraktur, "StitchLab", 120, "#EDE6D6")],
  ["blackletter.svg", wordmark(fonts.unifraktur, "StitchLab", 108, { fill: "#111111" })],
  ["blackletter-red.svg", wordmark(fonts.unifraktur, "StitchLab", 108, { fill: "#E8401C" })],
  ["blackletter-gold.svg", wordmark(fonts.unifraktur, "StitchLab", 108, { fill: "#C49A1A" })],
  ["brush-script.svg", wordmark(fonts.kaushan, "StitchLab", 120, { fill: "#111111" })],
  ["brush-script-red.svg", wordmark(fonts.kaushan, "StitchLab", 120, { fill: "#E8401C" })],
  ["script.svg", wordmark(fonts.lobster, "StitchLab", 120, { fill: "#111111" })],
  ["script-cream.svg", wordmark(fonts.lobster, "StitchLab", 120, { fill: "#EDE6D6" })],
  ["retro-display.svg", wordmark(fonts.bowlby, "StitchLab", 86, { fill: "#111111" })],
  ["retro-display-red.svg", wordmark(fonts.bungee, "StitchLab", 78, { fill: "#E8401C" })],
  ["outline-condensed.svg", wordmark(fonts.anton, "STITCHLAB", 92, { stroke: "#E8401C", strokeWidth: 3 })],
  ["outline-condensed-gold.svg", wordmark(fonts.anton, "STITCHLAB", 92, { stroke: "#C49A1A", strokeWidth: 3 })],
  ["chunky-sans.svg", wordmark(fonts.anton, "StitchLab", 100, { fill: "#111111" })],
  ["chunky-sans-red.svg", wordmark(fonts.anton, "StitchLab", 100, { fill: "#E8401C" })],
  ["chunky-sans-gold.svg", wordmark(fonts.archivo, "StitchLab", 92, { fill: "#C49A1A" })],
  ["wide-caps.svg", wordmark(fonts.anton, "STITCHLAB", 96, { fill: "#111111" })],
  ["wide-caps-gold.svg", wordmark(fonts.anton, "STITCHLAB", 96, { fill: "#C49A1A" })],
  ["wide-caps-cream.svg", wordmark(fonts.anton, "STITCHLAB", 96, { fill: "#EDE6D6" })],
  ["mono-retro.svg", wordmark(fonts.rubik, "StitchLab", 64, { fill: "#111111" })],
];

for (const [name, svg] of jobs) {
  if (!svg.includes(`word: StitchLab`) && !svg.includes(`word: STITCHLAB`)) {
    throw new Error(`${name} lost its word`);
  }
  fs.writeFileSync(path.join(outDir, name), svg);
  console.log(name, svg.length);
}
