type Source = {
  /** Số byte đã nhận, nếu biết: còn tăng nghĩa là mạng chậm chứ không phải bị treo. */
  received?: () => number;
  stop: () => void;
};
type StartSource = (
  video: HTMLVideoElement,
  url: string,
  on: { ready: () => void; error: () => void },
) => Source;

const SECONDS_WITHOUT_PROGRESS = 8;

/**
 * Phát một video đã cắt đoạn (.m3u8) và trả về hàm dừng.
 * Safari và mọi trình duyệt trên iPhone tự đọc được định dạng này, trình duyệt khác cần hls.js.
 * Chưa phát được mà 8 giây liền không nhận thêm gì thì thử lại: Safari nạp lại một lần rồi
 * chuyển sang hls.js. Video đã chạy rồi thì không can thiệp nữa.
 */
export function playHls(
  video: HTMLVideoElement,
  url: string,
  on: { start: () => void; retry: () => void; fail: () => void },
) {
  const isSafari = "webkitShowPlaybackTargetPicker" in video;
  const attempts = isSafari ? [playNatively, playNatively, playWithLibrary] : [playWithLibrary, playWithLibrary];
  let current = -1;
  let source: Source | undefined;
  let started = false;
  let lastProgress = "";
  let idleSeconds = 0;

  function tryNext() {
    source?.stop();
    source = undefined;
    const attempt = ++current;
    idleSeconds = 0;
    if (attempt === attempts.length) return finish(on.fail);
    if (attempt > 0) on.retry();

    // Đổi địa chỉ ở lần thử lại để máy mở kết nối mới, không chờ tiếp yêu cầu đang treo.
    source = attempts[attempt](video, attempt ? `${url}?lan=${attempt + 1}` : url, {
      ready() {
        video.play().catch((error: DOMException) => {
          // Máy chặn tự phát: hiện nút phát của trình duyệt để khách bấm.
          if (error.name === "NotAllowedError" && attempt === current) start();
        });
      },
      error() {
        if (attempt !== current) return;
        if (started) finish(on.fail);
        else tryNext();
      },
    });
  }

  function start() {
    if (started) return;
    started = true;
    clearInterval(timer);
    on.start();
  }

  function finish(notify?: () => void) {
    clearInterval(timer);
    video.removeEventListener("playing", start);
    current = attempts.length;
    source?.stop();
    source = undefined;
    notify?.();
  }

  const timer = setInterval(() => {
    if (document.hidden) return;
    const { readyState, buffered } = video;
    const progress = [readyState, buffered.length && buffered.end(0), source?.received?.()].join();
    idleSeconds = progress === lastProgress ? idleSeconds + 1 : 0;
    lastProgress = progress;
    if (idleSeconds >= SECONDS_WITHOUT_PROGRESS) tryNext();
  }, 1000);

  video.addEventListener("playing", start);
  // Gọi ngay trong lần bấm, để iPhone cho phát có tiếng cả khi nguồn video đến sau.
  video.load();
  tryNext();

  return () => finish();
}

const playNatively: StartSource = (video, url, on) => {
  video.addEventListener("error", on.error);
  video.src = url;
  on.ready();
  return {
    stop() {
      video.removeEventListener("error", on.error);
      video.removeAttribute("src");
      video.load();
    },
  };
};

const playWithLibrary: StartSource = (video, url, on) => {
  let stopped = false;
  let stop = () => {};
  let received = () => 0;

  import("hls.js/light")
    .then(({ default: Hls }) => {
      if (stopped) return;
      if (!Hls.isSupported()) return on.error();
      const hls = new Hls({ enableWorker: false, capLevelToPlayerSize: true });
      let finished = 0;
      hls.on(Hls.Events.FRAG_LOADING, (_, { frag }) => {
        received = () => finished + frag.stats.loaded;
      });
      hls.on(Hls.Events.FRAG_LOADED, (_, { frag }) => {
        finished += frag.stats.loaded;
        received = () => finished;
      });
      hls.on(Hls.Events.ERROR, (_, error) => {
        if (error.fatal) on.error();
      });
      hls.loadSource(url);
      hls.attachMedia(video);
      stop = () => hls.destroy();
      on.ready();
    })
    .catch(on.error);

  return {
    received: () => received(),
    stop() {
      stopped = true;
      stop();
    },
  };
};
