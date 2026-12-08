/**
 * StitchLab collection 01: God Speed.
 * Prices are placeholders. Set `url` on a product, or PRODUCT_URLS in
 * site.config.js, when that Shopify product exists. An empty url uses SHOP_URL.
 */
export const products = [
  {
    id: "atlas-tee",
    name: "Atlas Tee",
    collection: "shirts",
    price: 32,
    url: "",
    shape: "tee",
    hang: "hanger",
    description:
      "A heavyweight tee in black or racing red. The chest carries a small StitchLab mark. The black one has an engraved figure on the back. Relaxed unisex cut.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "black",
        line: "god-speed",
        name: "Black",
        swatch: "#161616",
        images: {
          front: { file: "shirt-black-tee-front", w: 949, h: 1200 },
          back: { file: "shirt-black-tee-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 50, y: 84, label: "Atlas engraving print" },
            { x: 36, y: 22.5, label: "Crew neck collar", tip: "above" },
          ],
        },
      },
      {
        id: "red",
        line: "by-the-blood",
        name: "Racing red",
        swatch: "#C8102E",
        images: {
          front: { file: "shirt-red-tee-front", w: 945, h: 1200 },
        },
      },
    ],
  },
  {
    id: "monogram-tee",
    name: "SL Monogram Tee",
    collection: "shirts",
    price: 32,
    url: "",
    shape: "tee",
    hang: "hanger",
    description:
      "Cream tee with a small red SL on the chest and the mark again on the back. The quiet piece in God Speed, our first collection.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "shirt-cream-tee-front", w: 948, h: 1200 },
          back: { file: "shirt-cream-tee-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [{ x: 31, y: 26, label: "Small red CONWAY, AR print", tip: "below" }],
        },
      },
    ],
  },
  {
    id: "cargo-pant",
    name: "Workshop Cargo Pant",
    collection: "pants",
    price: 78,
    url: "",
    shape: "pant",
    hang: "hanger",
    description:
      "Black cargo pant with a small red patch. Built like workwear, cut so it can leave the shop and walk a local runway.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "black",
        line: "god-speed",
        name: "Black",
        swatch: "#161616",
        images: {
          front: { file: "pants-black-cargo-front", w: 610, h: 1200 },
          back: { file: "pants-black-cargo-back", w: 612, h: 1200 },
        },
      },
    ],
  },
  {
    id: "track-pant",
    name: "Pit Lane Track Pant",
    collection: "pants",
    price: 72,
    url: "",
    shape: "pant",
    hang: "hanger",
    description:
      "Racing-red track pant with a side stripe and an SL patch. A straight leg, not a skinny one.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "red",
        line: "by-the-blood",
        name: "Racing red",
        swatch: "#C8102E",
        images: {
          front: { file: "pants-red-racing-front", w: 558, h: 1200 },
          back: { file: "pants-red-racing-back", w: 555, h: 1200 },
        },
      },
    ],
  },
  {
    id: "racing-jacket",
    name: "Racing Work Jacket",
    collection: "jackets",
    price: 148,
    preorder: true,
    url: "",
    shape: "jacket",
    hang: "hanger",
    description:
      "The red racing jacket. Ribbed collar and cuffs, an SL patch, a statue plate, and a checkered sleeve mark. Short preorder. It ships when that run is finished, and the shop will say so before you pay.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "red",
        line: "by-the-blood",
        name: "Racing red",
        swatch: "#C8102E",
        images: {
          front: { file: "jacket-red-racing-front", w: 956, h: 1200 },
          back: { file: "jacket-red-racing-back", w: 953, h: 1200 },
          open: { file: "jacket-red-racing-open", w: 956, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 32, y: 24, label: "Arched STITCHLAB lettering", tip: "above" },
            { x: 50, y: 80.5, label: "Atlas engraving print" },
            { x: 15, y: 86, label: "Striped ribbed hem", tip: "below" },
          ],
        },
      },
    ],
  },
  {
    id: "sl-hoodie",
    name: "SL Hoodie",
    collection: "jackets",
    price: 72,
    url: "",
    shape: "hoodie",
    hang: "hanger",
    description:
      "Black hoodie with StitchLab on the chest and a large SL on the back. The layer between a Tuesday and a show night.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "black",
        line: "god-speed",
        name: "Black",
        swatch: "#161616",
        images: {
          front: { file: "jacket-black-hoodie-front", w: 936, h: 1200 },
          back: { file: "jacket-black-hoodie-back", w: 933, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 50, y: 70, label: "Large SL mark" },
            { x: 50, y: 23, label: "Hood" },
          ],
        },
      },
    ],
  },
  {
    id: "sl-cap",
    name: "SL Cap",
    collection: "hats",
    price: 36,
    url: "",
    shape: "cap",
    hang: "shelf",
    description:
      "Black cap with a raised red SL on the front. One size, adjustable. The red StitchLab cap is the same shape in the other color.",
    sizes: ["One size"],
    views: [
      { id: "front", label: "Front" },
      { id: "side", label: "Side" },
    ],
    variants: [
      {
        id: "black",
        line: "god-speed",
        name: "Black",
        swatch: "#161616",
        images: {
          front: { file: "cap-black-front", w: 1239, h: 1200 },
          side: { file: "cap-black-side", w: 1390, h: 1200 },
        },
      },
      {
        id: "red",
        line: "by-the-blood",
        name: "Racing red",
        label: "StitchLab Cap",
        swatch: "#C8102E",
        images: {
          front: { file: "cap-red-front", w: 1183, h: 1200 },
          side: { file: "cap-red-side", w: 1334, h: 1200 },
        },
      },
    ],
  },
];

export function priceLabel(product) {
  const amount = `$${product.price}`;
  return product.preorder ? `${amount} · Preorder` : amount;
}

export function findProduct(id) {
  return products.find((product) => product.id === id) || null;
}

// Images that have a 2x "-xl.webp" for the full-screen detail viewer.
export const XL_FILES = new Set([
  "cap-black-front",
  "cap-black-side",
  "cap-red-front",
  "cap-red-side",
  "jacket-black-hoodie-back",
  "jacket-black-hoodie-front",
  "jacket-red-racing-back",
  "jacket-red-racing-front",
  "jacket-red-racing-open",
  "pants-black-cargo-back",
  "pants-black-cargo-front",
  "pants-red-racing-back",
  "pants-red-racing-front",
  "shirt-black-tee-back",
  "shirt-black-tee-front",
  "shirt-cream-tee-back",
  "shirt-cream-tee-front",
  "shirt-red-tee-front",
]);
