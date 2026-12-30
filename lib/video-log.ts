// TẠM THỜI, gỡ trước khi gộp vào main. Mở trang với ?nhat-ky để thấy nhật ký phát video.
const names = ["loadstart", "loadedmetadata", "loadeddata", "canplay", "play", "playing", "waiting", "stalled", "suspend", "progress", "pause", "seeking", "error", "ended"];

export function logVideo(video: HTMLVideoElement, url: string) {
  const flag = new URLSearchParams(location.search).get("nhat-ky");
  if (flag === null) return;

  let box = document.getElementById("nhat-ky");
  if (!box) {
    box = document.createElement("pre");
    box.id = "nhat-ky";
    box.style.cssText = "padding:16px;font:13px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere";
    document.querySelector("#du-an ul")?.after(box);
  }
  const started = performance.now();
  const system = navigator.userAgent.match(/(iPhone OS|Android|Windows NT|Mac OS X) [\d_.]+/)?.[0];
  const write = (text: string) => {
    box.textContent += `${((performance.now() - started) / 1000).toFixed(1)}s ${text}\n`;
  };
  box.textContent = "";
  write(`${system}, hls.js dùng được: ${"ManagedMediaSource" in window || "MediaSource" in window}`);

  let last = "";
  for (const name of names) {
    video.addEventListener(name, () => {
      const loaded = video.buffered.length ? video.buffered.end(video.buffered.length - 1).toFixed(1) : "0";
      const line = `${name} | nạp ${loaded}s | mức ${video.readyState} | ${video.videoHeight || "?"}p${video.currentSrc.startsWith("blob:") ? " | hls.js" : ""}${video.error ? ` | lỗi ${video.error.code} ${video.error.message}` : ""}`;
      if (line !== last) write(line);
      last = line;
    });
  }

  // ?nhat-ky=file thì luôn tải thử. Lâu chưa chạy thì tải thử từng file: file về nhanh nghĩa là trình phát kẹt chứ không phải mạng.
  setTimeout(async () => {
    if (flag !== "file" && (!video.isConnected || (!video.paused && video.currentTime > 0))) return;
    try {
      const main = await check(url);
      const list = new URL(main.match(/^[^#\s].*$/m)![0], new URL(url, location.href)).href;
      const segments = await check(list);
      for (const file of ["init.mp4", segments.match(/^[^#\s].*$/m)![0]]) await check(new URL(file, list).href);
    } catch (error) {
      write(`tải thử lỗi: ${error}`);
    }
  }, 6000);

  async function check(address: string) {
    const from = performance.now();
    const response = await fetch(address, { cache: "no-store" });
    const text = await response.text();
    write(`tải thử ${address.split("/").slice(-2).join("/")}: ${response.status}, ${Math.round(performance.now() - from)} ms, ${response.headers.get("content-type")}, ${response.headers.get("cache-control")}, ${response.headers.get("cf-cache-status")}`);
    return text;
  }
}
