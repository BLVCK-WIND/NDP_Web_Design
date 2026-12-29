import { env } from "cloudflare:workers";

// Bắt buộc render lại ở mỗi request: bước 0 cần đo trường hợp xấu nhất, không cache.
export const dynamic = "force-dynamic";

type CheckRow = { id: number; message: string };

export default async function Home() {
  const row = await env.DB.prepare("SELECT id, message FROM cpu_check WHERE id = ?")
    .bind(1)
    .first<CheckRow>();

  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">NDP Web Design</h1>
      <p className="mt-4 text-lg text-neutral-600">
        {row ? row.message : "Chưa có dòng id = 1 trong bảng cpu_check."}
      </p>
    </main>
  );
}
