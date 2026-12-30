import type Hls from "hls.js";

/**
 * Phát một video đã cắt đoạn (.m3u8). Trả về hàm dừng tải.
 * Safari và mọi trình duyệt trên iPhone tự đọc được định dạng này. Các trình duyệt
 * khác cần thư viện hls.js, chỉ tải về lúc khách bấm phát.
 */
export function playHls(video: HTMLVideoElement, url: string, onFail: () => void) {
  if ("webkitShowPlaybackTargetPicker" in video) {
    video.src = url;
    play(video);
    return () => {
      video.removeAttribute("src");
      video.load();
    };
  }

  let hls: Hls | undefined;
  let stopped = false;

  import("hls.js/light")
    .then(({ default: Hls }) => {
      if (stopped) return;
      if (!Hls.isSupported()) {
        video.src = url;
      } else {
        hls = new Hls({ enableWorker: false });
        hls.on(Hls.Events.ERROR, (_, error) => {
          if (error.fatal) onFail();
        });
        hls.loadSource(url);
        hls.attachMedia(video);
      }
      play(video);
    })
    .catch(onFail);

  return () => {
    stopped = true;
    hls?.destroy();
  };
}

/** Máy chặn tự phát thì video vẫn hiện sẵn nút phát của trình duyệt. */
function play(video: HTMLVideoElement) {
  video.play().catch(() => {});
}
