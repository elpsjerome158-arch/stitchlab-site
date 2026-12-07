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

function wordmark(fontFile, text, fontSize, { fill, stroke, strokeWidth = 2.4 }) {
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
  const padTop = stroke ? 18 : 14;
  const width = measured.x2 - measured.x1;
  const height = measured.y2 - measured.y1;
  const drawn = font.getPath(text, padX - measured.x1, padTop - measured.y1, fontSize);
  const d = pathData(drawn);
  const vbW = (width + padX * 2).toFixed(1);
  const vbH = (height + padTop + padBottom).toFixed(1);
  const paint = stroke
    ? `fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" paint-order="stroke"`
    : `fill="${fill}"`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="${text}">
  <title>${text}</title>
  <!-- word: ${text} -->
  <path ${paint} d="${d}"/>
</svg>
`;
}

const jobs = [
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
