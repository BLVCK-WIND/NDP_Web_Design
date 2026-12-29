// cf 1.4.0 chưa tự nhận trang tĩnh của Next.js 16. File này chép out/ vào
// .cloudflare/output/v1/, nơi `cf deploy --prebuilt` đọc. Xoá được khi cf hỗ trợ.
import path from "node:path";
import {
  cleanBuildOutputDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";
import { loadAndParseConfig } from "@cloudflare/config";

/** @type {import("next").NextAdapter} */
const adapter = {
  name: "cloudflare-static",
  async onBuildComplete({ projectDir: root }) {
    const buildContext = {
      isPreview: process.env.CLOUDFLARE_PREVIEW_BUILD === "true",
      mode: undefined,
    };
    const { config } = await loadAndParseConfig(path.join(root, "cloudflare.config.ts"), buildContext);
    const { worker, ...settings } = config;
    if (!worker) throw new Error("cloudflare.config.ts thiếu phần worker.");

    await cleanBuildOutputDir(root);
    await writeRootConfig({ root, settings, buildContext });
    await writeWorkerConfig({ root, config: worker });
    await writeAssets({ root, sourceDirectory: path.join(root, "out") });
  },
};

export default adapter;
