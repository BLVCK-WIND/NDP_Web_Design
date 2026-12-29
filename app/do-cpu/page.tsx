"use client";

// Trang tạm của bước 0. Xóa cùng bảng cpu_check sau khi chốt cách làm.
import { useState } from "react";

const TOTAL = 300;

export default function DoCpuPage() {
  const [done, setDone] = useState(0);
  const [failed, setFailed] = useState(0);
  const [running, setRunning] = useState(false);

  async function run() {
    setRunning(true);
    setDone(0);
    setFailed(0);
    // Gửi lần lượt để CPU time không bị nhiễu do nhiều request chạy cùng lúc.
    for (let i = 1; i <= TOTAL; i++) {
      const ok = await fetch(`/?lan=${i}`, { cache: "no-store" })
        .then(async (res) => (await res.text(), res.ok))
        .catch(() => false);
      if (!ok) setFailed((n) => n + 1);
      setDone(i);
    }
    setRunning(false);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Đo CPU, bước 0</h1>
      <p className="mt-4 text-neutral-600">
        Gửi {TOTAL} request lần lượt tới trang chủ. Số CPU xem ở tab Metrics trên Cloudflare.
      </p>
      <button
        type="button"
        onClick={run}
        disabled={running}
        className="mt-8 rounded-full bg-neutral-900 px-6 py-3 text-white disabled:opacity-50"
      >
        {running ? "Đang gửi..." : "Bắt đầu"}
      </button>
      <p className="mt-6 tabular-nums" role="status">
        Đã gửi {done}/{TOTAL}, lỗi {failed}
      </p>
    </main>
  );
}
