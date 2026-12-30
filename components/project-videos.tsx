"use client";

import { useCallback, useState } from "react";
import { playHls } from "@/lib/play-hls";
import type { ProjectMedia } from "@/lib/projects";
import { logVideo } from "@/lib/video-log";
import { PlayIcon } from "./icons";

type Status = "idle" | "loading" | "retrying" | "playing" | "failed";

const messages: Partial<Record<Status, string>> = {
  loading: "Đang tải video…",
  retrying: "Tải hơi lâu, mình đang thử lại…",
  failed: "Chưa tải được video. Bạn bấm phát lại giúp mình nhé.",
};

/**
 * Khung lớn chiếu một video, các video còn lại nằm bên cạnh.
 * Trước khi bấm phát chỉ có ảnh bìa: thẻ <video> chưa tồn tại nên không tải gì.
 */
export function ProjectVideos({ videos }: { videos: ProjectMedia[] }) {
  const [current, setCurrent] = useState(videos[0]);
  const [status, setStatus] = useState<Status>("idle");
  const isWaiting = status === "loading" || status === "retrying";

  function play(video: ProjectMedia) {
    setCurrent(video);
    setStatus("loading");
  }

  const start = useCallback(
    (video: HTMLVideoElement | null) => {
      if (!video) return;
      // Nút phát vừa bị thay bằng video, nên đưa con trỏ bàn phím sang video.
      video.focus({ preventScroll: true });
      logVideo(video, current.url);
      return playHls(video, current.url, {
        start: () => setStatus("playing"),
        retry: () => setStatus("retrying"),
        fail: () => setStatus("failed"),
      });
    },
    [current.url],
  );

  return (
    <>
      <div className="relative lg:row-span-3">
        {isWaiting || status === "playing" ? (
          <video
            key={current.url}
            ref={start}
            poster={current.poster ?? undefined}
            aria-label={current.alt}
            width={1920}
            height={1080}
            controls={!isWaiting}
            tabIndex={isWaiting ? -1 : undefined}
            playsInline
            className="aspect-video h-auto w-full rounded-lg bg-ink sm:rounded-xl"
          />
        ) : (
          <PosterButton video={current} size="large" onClick={() => play(current)} />
        )}
        <p
          role="status"
          className={
            isWaiting
              ? "absolute top-1/2 left-1/2 flex w-max max-w-[90%] -translate-1/2 items-center gap-2.5 rounded-full bg-white px-4 py-2.5 font-semibold"
              : status === "failed"
                ? "px-1.5 pt-3 text-lg"
                : "sr-only"
          }
        >
          {isWaiting && (
            <span className="size-5 shrink-0 rounded-full border-3 border-folder border-t-accent motion-safe:animate-spin" />
          )}
          {messages[status]}
        </p>
      </div>
      {videos.length > 1 && (
        <ul className="grid content-start gap-3 px-1.5 max-lg:order-2 lg:col-start-2 lg:row-start-2 lg:px-0">
          {videos
            .filter((video) => video.url !== current.url)
            .map((video) => (
              <li key={video.url}>
                <PosterButton video={video} size="small" onClick={() => play(video)} />
              </li>
            ))}
        </ul>
      )}
    </>
  );
}

function PosterButton({
  video,
  size,
  onClick,
}: {
  video: ProjectMedia;
  size: "large" | "small";
  onClick: () => void;
}) {
  const isLarge = size === "large";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full cursor-pointer rounded-lg text-left sm:rounded-xl ${isLarge ? "block" : "flex items-center gap-4 lg:block"}`}
    >
      <span
        className={`relative block overflow-hidden rounded-lg bg-ink sm:rounded-xl ${isLarge ? "" : "w-36 shrink-0 sm:w-56 lg:w-auto"}`}
      >
        {video.poster ? (
          <img
            src={video.poster}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            className="h-auto w-full"
          />
        ) : (
          <span className="block aspect-video" />
        )}
        <PlayIcon
          className={`absolute top-1/2 left-1/2 -translate-1/2 text-accent transition-transform motion-safe:group-hover:scale-110 ${isLarge ? "size-14 sm:size-19" : "size-9 sm:size-13"}`}
        />
      </span>
      {/* Màn hình nhỏ: tên video phụ nằm cạnh ảnh, vì ảnh quá bé để đặt chữ lên. */}
      <span
        className={
          isLarge
            ? "absolute bottom-2 left-2 rounded-full bg-ink/75 px-3 py-1 text-sm font-semibold text-white sm:bottom-3 sm:left-3"
            : "font-semibold text-balance lg:absolute lg:bottom-3 lg:left-3 lg:rounded-full lg:bg-ink/75 lg:px-3 lg:py-1 lg:text-sm lg:text-white"
        }
      >
        <span className="sr-only">Phát </span>
        {video.alt}
      </span>
    </button>
  );
}
