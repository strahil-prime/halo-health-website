import { defineConfig } from "vite";
import { resolve } from "node:path";
export default defineConfig({
  build: {
    target: "es2022",
    cssMinify: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        privacy: resolve(import.meta.dirname, "privacy/index.html"),
        imprint: resolve(import.meta.dirname, "imprint/index.html"),
      },
    },
  },
});
