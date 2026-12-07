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

`npm run build` writes a static site to `dist/`. Host that folder anywhere that serves files.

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

`SITE_URL` in the same file is optional. Set it to the live origin, with no trailing slash, when you want the Open Graph image to use an absolute URL.

Per-product Shopify links live in `PRODUCT_URLS` in that same file, keyed by the ids in `src/products.js` (`atlas-tee`, `monogram-tee`, `cargo-pant`, `track-pant`, `racing-jacket`, `sl-hoodie`, `sl-cap`). An empty value uses `SHOP_URL`. Names, prices, photos, and variants are edited in `src/products.js`.

## Pictures and logos

Garment photos are in `public/images/products/`. Each view has a desktop `.webp`, a smaller `-sm.webp` for phones, and a `.png` fallback. Replace all three if you swap a photo, and keep the filename the data file expects.

Wordmarks are outlined SVGs in `public/images/logos/`. Every file spells StitchLab. The wide-caps files use `STITCHLAB`. The favicon stays the SL monogram.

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

## Deploy for free

The build is plain HTML, CSS, and JavaScript. `vite.config.js` uses relative asset paths, so the same `dist/` folder works at a domain root or a project subpath.

**Netlify.** New site from the repo. Build command `npm run build`. Publish directory `dist`.

**Vercel.** Import the repo. Framework preset Vite. Output is `dist`.

**GitHub Pages.** Build locally or in an action, and publish the contents of `dist`. `public/.nojekyll` is copied into the build so Pages will not run the files through Jekyll. For a project site (`username.github.io/repo`), relative paths are already set. In the repo settings, set Pages to deploy from a GitHub Action, or push `dist` to the `gh-pages` branch.

After the domain is real, set `SITE_URL` in `site.config.js` and rebuild so link previews use that origin.
