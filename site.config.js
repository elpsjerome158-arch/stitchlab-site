/**
 * StitchLab site configuration
 * ---------------------------
 * SHOP_URL is the only place shop, cart, and product links are set.
 * Every button marked data-shop-link reads this value.
 *
 * While the Shopify store is closed, leave the default. The site scrolls
 * to the "Shop opening soon" note.
 *
 * When the store is live, set an absolute URL, for example:
 *   export const SHOP_URL = "https://stitchlab.myshopify.com";
 * Then rebuild and redeploy (or just refresh, if you are running `npm run dev`).
 */
export const SHOP_URL = "#shop-coming-soon";

/**
 * Optional Shopify product URLs, keyed by the id in src/products.js.
 * Leave a value empty to use SHOP_URL. Example:
 *   "atlas-tee": "https://your-store.myshopify.com/products/atlas-tee",
 */
export const PRODUCT_URLS = {
  "atlas-tee": "",
  "monogram-tee": "",
  "cargo-pant": "",
  "track-pant": "",
  "racing-jacket": "",
  "sl-hoodie": "",
  "sl-cap": "",
};

/**
 * Optional production origin, with no trailing slash.
 * Example: "https://stitchlab.com"
 * When set, the page uses it for the Open Graph image URL.
 * Leave empty until you have a domain.
 */
export const SITE_URL = "";
