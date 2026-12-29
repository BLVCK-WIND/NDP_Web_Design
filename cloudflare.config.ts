import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "ndp-web-design",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-29",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    // Bật log để xem CPU time của từng request trong tab Observability.
    observability: { enabled: true },
    // Ghi rõ để mỗi lần deploy đều bật địa chỉ ndp-web-design.<subdomain>.workers.dev.
    workersDev: true,
    env: {
      ASSETS: bindings.assets(),
      // ID này không phải bí mật: không có token của tài khoản thì không đọc được database.
      DB: bindings.d1({
        name: "ndp-web-design",
        id: "294bca51-c857-4b9d-8c4a-55704e80e66a",
      }),
    },
  }),
});
