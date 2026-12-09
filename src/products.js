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
    id: "creation-of-adam-tee",
    name: "Creation of Adam Tee",
    collection: "shirts",
    price: 38,
    url: "",
    shape: "tee",
    hang: "hanger",
    startView: "back",
    description:
      "Michelangelo's The Creation of Adam (c. 1511, Sistine Chapel ceiling) across the whole back, printed from a museum scan. Plain front, with a small God Speed line under the art. Public-domain artwork.",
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
          front: { file: "tee-art-black-front", w: 949, h: 1200 },
          back: { file: "tee-art-creation-of-adam-black-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 39.5, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "tee-art-cream-front", w: 948, h: 1200 },
          back: { file: "tee-art-creation-of-adam-cream-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 39.5, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
    ],
  },
  {
    id: "ascension-mengs-tee",
    name: "Ascension Tee (Mengs)",
    collection: "shirts",
    price: 38,
    url: "",
    shape: "tee",
    hang: "hanger",
    startView: "back",
    description:
      "The Ascension composition by Anton Raphael Mengs (c. 1751–56), shown in Gaston Lenthe's 1858 altarpiece copy and credited \"after Mengs\" under the title. Plain front, with a small God Speed line under the art. Public-domain artwork.",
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
          front: { file: "tee-art-black-front", w: 949, h: 1200 },
          back: { file: "tee-art-ascension-mengs-black-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "tee-art-cream-front", w: 948, h: 1200 },
          back: { file: "tee-art-ascension-mengs-cream-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
    ],
  },
  {
    id: "transfiguration-tee",
    name: "Transfiguration Tee",
    collection: "shirts",
    price: 38,
    url: "",
    shape: "tee",
    hang: "hanger",
    startView: "back",
    description:
      "Gerard David's The Transfiguration (c. 1500–05, Church of Our Lady, Bruges) printed on the back from a museum scan. Plain front, with a small God Speed line under the art. Public-domain artwork.",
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
          front: { file: "tee-art-black-front", w: 949, h: 1200 },
          back: { file: "tee-art-transfiguration-black-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "tee-art-cream-front", w: 948, h: 1200 },
          back: { file: "tee-art-transfiguration-cream-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
    ],
  },
  {
    id: "four-twenty-elders-tee",
    name: "Four & Twenty Elders Tee",
    collection: "shirts",
    price: 38,
    url: "",
    shape: "tee",
    hang: "hanger",
    startView: "back",
    description:
      "William Blake's The Four and Twenty Elders Casting their Crowns before the Divine Throne (c. 1803–05, Tate) on the back, from a museum scan. Plain front, with a small God Speed line under the art. Public-domain artwork.",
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
          front: { file: "tee-art-black-front", w: 949, h: 1200 },
          back: { file: "tee-art-four-twenty-elders-black-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "tee-art-cream-front", w: 948, h: 1200 },
          back: { file: "tee-art-four-twenty-elders-cream-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
    ],
  },
  {
    id: "ascension-rembrandt-tee",
    name: "Ascension of Christ Tee (Rembrandt)",
    collection: "shirts",
    price: 38,
    url: "",
    shape: "tee",
    hang: "hanger",
    startView: "back",
    description:
      "Rembrandt's The Ascension of Christ (1636, Alte Pinakothek, Munich) on the back, from a sharp museum scan. Plain front, with a small God Speed line under the art. Public-domain artwork.",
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
          front: { file: "tee-art-black-front", w: 949, h: 1200 },
          back: { file: "tee-art-ascension-rembrandt-black-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
        },
      },
      {
        id: "cream",
        line: "god-speed",
        name: "Cream",
        swatch: "#EDE6D6",
        images: {
          front: { file: "tee-art-cream-front", w: 948, h: 1200 },
          back: { file: "tee-art-ascension-rembrandt-cream-back", w: 951, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 26, y: 28.4, label: "Artist & title header", tip: "right" },
            { x: 74, y: 46, label: "Museum-scan print", tip: "left" },
          ],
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
          front: { file: "pants-black-cargo-front", w: 615, h: 1200 },
          back: { file: "pants-black-cargo-back", w: 614, h: 1200 },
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
          front: { file: "pants-red-racing-front", w: 567, h: 1200 },
          back: { file: "pants-red-racing-back", w: 562, h: 1200 },
        },
      },
    ],
  },
  {
    id: "pole-position-sweatpant",
    name: "Pole Position Sweatpant",
    collection: "pants",
    price: 68,
    url: "",
    shape: "pant",
    hang: "hanger",
    description:
      "The matching sweatpant. Washed cream French terry with racing-red side stripes, a Faith 1st plate on the hip and a God Speed patch on the back. Elastic waist and cuffs.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "cream",
        line: "god-speed",
        name: "Cream and red",
        swatch: "#EDE6D6",
        images: {
          front: { file: "pants-cream-sweat-front", w: 535, h: 1200 },
          back: { file: "pants-cream-sweat-back", w: 529, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 62, y: 22.5, label: "Elastic waistband", tip: "below" },
            { x: 66, y: 27.5, label: "Welted pocket", tip: "left" },
            { x: 10.5, y: 62, label: "Racing-red side stripe", tip: "right" },
          ],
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
      "The red racing jacket. Stand collar with a checkered flag trim, chenille STITCHLAB across the chest, a Faith 1st racing plate, and a number-1 God Speed plate on the back. Short preorder. It ships when that run is finished, and the shop will say so before you pay.",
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
          front: { file: "jacket-red-racing-front", w: 952, h: 1200 },
          back: { file: "jacket-red-racing-back", w: 946, h: 1200 },
          open: { file: "jacket-red-racing-open", w: 952, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 50, y: 24.2, label: "Chenille STITCHLAB lettering", tip: "above" },
            { x: 38, y: 65.5, label: "Number-1 plate with God Speed" },
            { x: 11, y: 87, label: "Striped ribbed cuff", tip: "right" },
          ],
        },
      },
    ],
  },
  {
    id: "paddock-driver-jacket",
    name: "Paddock Driver Jacket",
    collection: "jackets",
    price: 158,
    url: "",
    shape: "jacket",
    hang: "hanger",
    description:
      "Black washed leather in a vintage driver cut. Stand collar, red and cream racing stripes across the chest and sleeves, a checkered flag patch, a Faith 1st racing plate, and a chenille 1 with a God Speed plate on the back.",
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
          front: { file: "jacket-black-driver-front", w: 947, h: 1200 },
          back: { file: "jacket-black-driver-back", w: 941, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 50, y: 20.5, label: "Arched chenille STITCHLAB", tip: "above" },
            { x: 31, y: 47, label: "Chenille 1 with God Speed plate" },
            { x: 30, y: 79, label: "Striped ribbed hem", tip: "below" },
          ],
        },
      },
    ],
  },
  {
    id: "pit-crew-work-jacket",
    name: "Pit Crew Work Jacket",
    collection: "jackets",
    price: 138,
    url: "",
    shape: "jacket",
    hang: "hanger",
    description:
      "A washed black canvas mechanic jacket with racing stripes down the sleeves, a checkered collar and cuffs, and a God Speed plate over chenille STITCHLAB on the back. Workwear built for a garage or a runway.",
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
          front: { file: "jacket-black-mechanic-front", w: 954, h: 1200 },
          back: { file: "jacket-black-mechanic-back", w: 949, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 50, y: 22, label: "Checkered knit collar", tip: "below" },
            { x: 27, y: 50, label: "Washed canvas, garment dyed" },
            { x: 11.5, y: 86, label: "Checkered cuff", tip: "right" },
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
          front: { file: "jacket-black-hoodie-front", w: 941, h: 1200 },
          back: { file: "jacket-black-hoodie-back", w: 933, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 66, y: 40, label: "Large chenille SL", tip: "left" },
            { x: 50, y: 23, label: "Hood" },
          ],
        },
      },
    ],
  },
  {
    id: "pole-position-crewneck",
    name: "Pole Position Crewneck",
    collection: "jackets",
    price: 68,
    url: "",
    shape: "hoodie",
    hang: "hanger",
    description:
      "Washed cream French terry with racing-red sleeves. A Faith 1st plate and chenille STITCHLAB on the chest, and a red number-1 chenille plate over an SL on the back. Matches the Pole Position Sweatpant.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    views: [
      { id: "front", label: "Front" },
      { id: "back", label: "Back" },
    ],
    variants: [
      {
        id: "cream",
        line: "god-speed",
        name: "Cream and red",
        swatch: "#EDE6D6",
        images: {
          front: { file: "top-cream-crewneck-front", w: 937, h: 1200 },
          back: { file: "top-cream-crewneck-back", w: 933, h: 1200 },
        },
        hotspots: {
          back: [
            { x: 25, y: 31, label: "Washed French terry", tip: "right" },
            { x: 66, y: 70, label: "Red chenille SL", tip: "left" },
            { x: 40, y: 86, label: "Ribbed hem", tip: "below" },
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
  "jacket-black-driver-back",
  "jacket-black-driver-front",
  "jacket-black-hoodie-back",
  "jacket-black-hoodie-front",
  "jacket-black-mechanic-back",
  "jacket-black-mechanic-front",
  "jacket-red-racing-back",
  "jacket-red-racing-front",
  "jacket-red-racing-open",
  "pants-black-cargo-back",
  "pants-black-cargo-front",
  "pants-cream-sweat-back",
  "pants-cream-sweat-front",
  "pants-red-racing-back",
  "pants-red-racing-front",
  "shirt-black-tee-back",
  "shirt-black-tee-front",
  "shirt-cream-tee-back",
  "shirt-cream-tee-front",
  "shirt-red-tee-front",
  "tee-art-ascension-mengs-black-back",
  "tee-art-ascension-mengs-cream-back",
  "tee-art-ascension-rembrandt-black-back",
  "tee-art-ascension-rembrandt-cream-back",
  "tee-art-black-front",
  "tee-art-cream-front",
  "tee-art-creation-of-adam-black-back",
  "tee-art-creation-of-adam-cream-back",
  "tee-art-four-twenty-elders-black-back",
  "tee-art-four-twenty-elders-cream-back",
  "tee-art-transfiguration-black-back",
  "tee-art-transfiguration-cream-back",
  "top-cream-crewneck-back",
  "top-cream-crewneck-front",
]);
