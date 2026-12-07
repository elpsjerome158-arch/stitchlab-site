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

// One continuous crown. Heights and hooks are hand-tuned so the tongues
// vary, curl, and share a single outline instead of sitting as separate drops.
// Hand-authored crown. dx/dy are relative to the left and top of the word.
// Negative dy rises above the letters. The base dips into the ascenders so the
// fire and the blackletter share one silhouette.
function flameCrown(x, topY, width) {
  const specs = [
    [0.04, 0.34, -1],
    [0.12, 0.62, 1],
    [0.2, 0.4, -1],
    [0.29, 0.86, 1],
    [0.38, 0.36, -1],
    [0.47, 1.05, -1],
    [0.56, 0.44, 1],
    [0.65, 0.78, 1],
    [0.74, 0.32, -1],
    [0.83, 0.7, -1],
    [0.92, 0.4, 1],
  ];
  const n = (v) => v.toFixed(1);
  const px = (t) => x + t * width;
  const base = topY + 6;
  let d = `M${n(x - 2)} ${n(base + 4)}`;
  specs.forEach((spec, i) => {
    const [at, frac, hook] = spec;
    const prev = i === 0 ? 0 : (specs[i - 1][0] + at) / 2;
    const next = i === specs.length - 1 ? 1 : (at + specs[i + 1][0]) / 2;
    const rise = frac * 108;
    const tipX = px(at) + hook * 8;
    const tipY = base - rise;
    const left = px(prev);
    const right = px(next);
    d += `C${n(left + 4)} ${n(base - rise * 0.35)} ${n(tipX - hook * 10)} ${n(tipY + 16)} ${n(tipX)} ${n(tipY)}`;
    d += `C${n(tipX + hook * 11)} ${n(tipY + 3)} ${n(tipX + hook * 16)} ${n(tipY + 18)} ${n(tipX + hook * 7)} ${n(tipY + 26)}`;
    d += `C${n(tipX + hook * 2)} ${n(tipY + rise * 0.55)} ${n(right - 5)} ${n(base - 8)} ${n(right)} ${n(base)}`;
  });
  d += `L${n(x + width)} ${n(base + 10)}L${n(x - 2)} ${n(base + 4)}Z`;
  return d;
}

function flameHighlight(x, topY) {
  const X = (dx) => (x + dx).toFixed(1);
  const Y = (dy) => (topY + dy).toFixed(1);
  return [
    `M${X(58)} ${Y(6)}C${X(70)} ${Y(-40)} ${X(86)} ${Y(-88)} ${X(100)} ${Y(-108)}`,
    `M${X(190)} ${Y(8)}C${X(206)} ${Y(-48)} ${X(220)} ${Y(-110)} ${X(228)} ${Y(-132)}`,
    `M${X(354)} ${Y(8)}C${X(366)} ${Y(-40)} ${X(380)} ${Y(-96)} ${X(396)} ${Y(-116)}`,
  ].join("");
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

function flameMark(fontFile, text, fontSize, { word, flame = "#E8401C", inner = "#9E220F", gold = "#E6B325" }) {
  if (text !== "StitchLab") throw new Error(text);
  const font = parseFont(fs.readFileSync(fontFile));
  for (const char of text) {
    if (!font.charToGlyph(char).unicode) throw new Error(`missing ${char}`);
  }
  const measured = font.getPath(text, 0, 0, fontSize).getBoundingBox();
  const padX = 36;
  const padBottom = 10;
  const flameH = 150;
  const width = measured.x2 - measured.x1;
  const height = measured.y2 - measured.y1;
  const baseline = flameH + 8 - measured.y1;
  const drawn = font.getPath(text, padX - measured.x1, baseline, fontSize);
  const topOfLetters = baseline + measured.y1;
  const d = pathData(drawn);
  const vbW = width + padX * 2;
  const vbH = flameH + 8 + height + padBottom;
  const crown = flameCrown(padX, topOfLetters, width);
  const shine = flameHighlight(padX, topOfLetters);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW.toFixed(1)} ${vbH.toFixed(1)}" role="img" aria-label="${text}">
  <title>${text}</title>
  <!-- word: ${text} -->
  <path fill="${word}" d="${d}"/>
  <path fill="${flame}" d="${crown}"/>
  <path fill="none" stroke="${gold}" stroke-width="2.2" stroke-linecap="round" d="${shine}"/>
</svg>
`;
}

const jobs = [
  ["flame-blackletter.svg", flameMark(fonts.unifraktur, "StitchLab", 120, { word: "#111111" })],
  ["flame-blackletter-red.svg", flameMark(fonts.unifraktur, "StitchLab", 120, { word: "#E8401C", flame: "#E8401C", inner: "#A32010" })],
  ["flame-blackletter-ink.svg", flameMark(fonts.unifraktur, "StitchLab", 120, { word: "#111111", flame: "#111111", inner: "#2A2A2A", gold: "#E6B325" })],
  ["flame-blackletter-cream.svg", flameMark(fonts.unifraktur, "StitchLab", 120, { word: "#EDE6D6" })],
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
