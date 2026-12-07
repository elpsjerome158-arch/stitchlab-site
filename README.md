# StitchLab

A static brand site for StitchLab, a faith-rooted clothing label in Conway, Arkansas. The clothes are sold by StitchLab LLC. Local runway shows help fund a separate foundation and its programs for kids.

The page is black, cream, and racing red, with mustard gold in the logo wall. It has a full-screen hero, a clothing rack for the drop, the runway, the mission, a logo wall, and a short FAQ. There is no backend. Shop links read `site.config.js`, and the newsletter keeps an address in the browser only until a real list exists.

## Run it

```bash
npm install
npm run dev
```

The dev server is [http://127.0.0.1:4731](http://127.0.0.1:4731).

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/` with the GitHub Pages base `/stitchlab-site/`. Preview it at [http://127.0.0.1:4731/stitchlab-site/](http://127.0.0.1:4731/stitchlab-site/).

## Change the shop link

Open `site.config.js` and set `SHOP_URL`.

```js
export const SHOP_URL = "#shop-coming-soon";
```

That default scrolls to the “Shop opening soon” note. When Shopify is live, point every shop, cart, and product button at the store:

```js
export const SHOP_URL = "https://your-store.myshopify.com";
```

Refresh if you are running `npm run dev`. Rebuild and redeploy if the site is already published. External links open in a new tab.

`SITE_URL` is the live Pages origin, with no trailing slash. The page uses it for the Open Graph image.

Per-product Shopify links live in `PRODUCT_URLS` in that same file, keyed by the ids in `src/products.js` (`atlas-tee`, `monogram-tee`, `cargo-pant`, `track-pant`, `racing-jacket`, `sl-hoodie`, `sl-cap`). An empty value uses `SHOP_URL`. Names, prices, photos, and variants are edited in `src/products.js`.

## Pictures and logos

Garment photos are in `public/images/products/`. Each view has a desktop `.webp`, a smaller `-sm.webp` for phones, and a `.png` fallback. Replace all three if you swap a photo, and keep the filename the data file expects.

Wordmarks are outlined SVGs in `public/images/logos/`. Every file spells StitchLab. The wide-caps files use `STITCHLAB`. The favicon stays the SL monogram.

The flame plate is the four supplied files, used as-is:

| File | Where it shows |
| --- | --- |
| `stitchlab-flame.svg` | Gold logo-wall panel |
| `stitchlab-flame-on-black.svg` | Black logo-wall panel, marquee, and footer |
| `stitchlab-flame-on-red.svg` | Red logo-wall panel |
| `stitchlab-flame-1color.svg` | One-color master, kept with the other marks |

`scripts/build-logos.mjs` does not draw this plate. Do not regenerate those four files.

## Swap the pictures

All artwork lives in `public/images/`. Replace a file, or change the `src` in `index.html` if your photo has a different name.

| File | Where it shows |
| --- | --- |
| `sl-monogram.svg` | Header and footer mark. `favicon.svg` is the small tab icon. |
| `hero-jacket.svg` | Hero, the details panel, the jacket card, and the FAQ crop |
| `product-tee.svg` | Heavyweight tee |
| `product-hoodie.svg` | Hoodie |
| `product-hat.svg` | Embroidered hat |
| `runway-layers.svg` | The three plates in The Runway |
| `engraving-atlas.svg` | The mission plate |
| `og-cover.svg` | Social preview image |

The jacket is shared on purpose. When you have separate photos, point each `<img>` at its own file. Keep the `alt` text honest.

## Deploy

GitHub Pages is the host. The public repo is `elpsjerome158-arch/stitchlab-site`, and the site URL is:

https://elpsjerome158-arch.github.io/stitchlab-site/

`.github/workflows/pages.yml` builds `dist/` and deploys it on every push to `main`, and when someone runs the workflow by hand. `vite.config.js` sets the production base to `/stitchlab-site/` so scripts, styles, and pictures load on that URL. `public/.nojekyll` is copied into the build so Pages does not run the files through Jekyll.

`SITE_URL` in `site.config.js` is that same origin, with no trailing slash, and is used for the Open Graph image.

To publish a change, commit it on `main` and push to `elpsjerome158-arch/stitchlab-site`. The Actions run deploys the new build. No separate host step.
