// cf 1.4.0 chưa tự nhận trang tĩnh của Next.js 16. File này chép out/ vào
// .cloudflare/output/v1/, kèm Worker cho video, nơi `cf deploy --prebuilt` đọc. Xoá được khi cf hỗ trợ.
import { cp, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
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
    const bundleDir = getWorkerBundleDir(root);
    await cp(path.join(root, "worker"), bundleDir, { recursive: true });
    await writeFile(path.join(bundleDir, "video-sizes.js"), await getVideoSizes(root));
    await writeWorkerConfig({
      root,
      config: worker,
      manifest: { type: "partial", mainModule: "index.js", modules: {} },
    });
    await writeAssets({ root, sourceDirectory: path.join(root, "out") });
  },
};

/** Worker không đọc được dung lượng file tĩnh lúc chạy, nên ghi sẵn cho nó. */
async function getVideoSizes(root) {
  const directory = path.join(root, "out/videos");
  const sizes = {};
  for (const name of await readdir(directory)) {
    sizes[`/videos/${name}`] = (await stat(path.join(directory, name))).size;
  }
  return `export default ${JSON.stringify(sizes)};\n`;
}

export default adapter;
