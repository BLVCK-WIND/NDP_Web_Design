import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "ndp-web-design",
    compatibilityDate: "2026-12-29",
    workersDev: true,
    // Chỉ video đi qua Worker, mọi trang và ảnh vẫn là file tĩnh.
    assets: { notFoundHandling: "404-page", runWorkerFirst: ["/videos/*"] },
    env: { ASSETS: bindings.assets() },
  },
});
