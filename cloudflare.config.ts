import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "ndp-web-design",
    compatibilityDate: "2026-12-29",
    workersDev: true,
    assets: { notFoundHandling: "404-page" },
  },
});
