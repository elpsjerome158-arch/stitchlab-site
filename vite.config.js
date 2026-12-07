import { defineConfig } from "vite";

// Relative asset paths so the built site can sit at a domain root
// or a GitHub Pages subpath without rewriting URLs.
export default defineConfig({
  base: "./",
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
});
