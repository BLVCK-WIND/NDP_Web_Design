import site from "@/data/site.json";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">NDP Web Design</h1>
      <p className="mt-4 text-lg text-neutral-600">Trang đang được xây dựng.</p>
      <p className="mt-2 text-sm text-neutral-500">Dữ liệu lấy từ D1 lúc {site.pulledAt} UTC.</p>
    </main>
  );
}
