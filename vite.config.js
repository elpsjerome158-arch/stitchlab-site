import { defineConfig } from "vite";

// GitHub Pages project site: https://elpsjerome158-arch.github.io/stitchlab-site/
// Dev stays at / so `npm run dev` is http://127.0.0.1:4731/.
const pagesBase = "/stitchlab-site/";

export default defineConfig(({ command }) => ({
  base: command === "serve" ? "/" : pagesBase,
  server: {
    host: "127.0.0.1",
    port: 4731,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4731,
    strictPort: true,
  },
}));
