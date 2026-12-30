// Chỉ chạy cho /videos/* (xem runWorkerFirst trong cloudflare.config.ts).
// Safari xin video theo từng đoạn byte, còn file tĩnh của Cloudflare luôn trả cả file
// nên Safari không phát được. Worker này trả đúng đoạn được xin.
// File này do build/cloudflare-adapter.mjs tạo lúc build: { "/videos/ten.mp4": số byte }.
import sizes from "./video-sizes.js";

export default {
  async fetch(request, env, ctx) {
    const file = await env.ASSETS.fetch(request);
    const size = sizes[new URL(request.url).pathname];
    if (file.status !== 200 || !file.body || !size) return file;

    const headers = new Headers(file.headers);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", "public, max-age=86400");

    const range = request.headers.get("Range");
    const ifRange = request.headers.get("If-Range");
    const isPartial = range && (!ifRange || ifRange === headers.get("ETag"));
    const wanted = isPartial ? parseRange(range, size) : { start: 0, end: size - 1 };
    if (!wanted) {
      await file.body.cancel();
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }

    const { start, end } = wanted;
    if (isPartial) headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    const { readable, writable } = new FixedLengthStream(end - start + 1);
    // Người xem tua hoặc đóng video thì luồng bị ngắt giữa chừng, đó không phải lỗi.
    ctx.waitUntil(copyRange(file.body, writable, start, end, size).catch(() => {}));
    return new Response(readable, { status: isPartial ? 206 : 200, headers });
  },
};

/** Hiểu "bytes=0-99", "bytes=100-" và "bytes=-100". Sai dạng hoặc ngoài file thì trả null. */
function parseRange(range, size) {
  const [, from, to] = range.match(/^bytes=(\d*)-(\d*)$/) ?? [];
  if (!from && !to) return null;
  const start = from ? Number(from) : Math.max(size - Number(to), 0);
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

// Đọc từng khúc lớn: đọc khúc nhỏ mặc định thì vòng lặp chạy hàng nghìn lần, tốn CPU.
const CHUNK = 1024 * 1024;

async function copyRange(body, writable, start, end, size) {
  if (start > 0) await skip(body, start);
  // Đến cuối file thì để Cloudflare tự chép, Worker không phải làm gì.
  if (end === size - 1) return body.pipeTo(writable);

  const reader = body.getReader({ mode: "byob" });
  const writer = writable.getWriter();
  for (let left = end - start + 1; left > 0; ) {
    const length = Math.min(left, CHUNK);
    const { done, value } = await reader.readAtLeast(length, new Uint8Array(length));
    if (value?.length) await writer.write(value);
    if (done) break;
    left -= value.length;
  }
  await writer.close();
  await reader.cancel();
}

async function skip(body, count) {
  const reader = body.getReader({ mode: "byob" });
  let buffer = new ArrayBuffer(Math.min(count, CHUNK));
  while (count > 0) {
    const length = Math.min(count, buffer.byteLength);
    const { done, value } = await reader.readAtLeast(length, new Uint8Array(buffer, 0, length));
    if (done) break;
    count -= value.length;
    buffer = value.buffer;
  }
  reader.releaseLock();
}
