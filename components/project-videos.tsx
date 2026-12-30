"use client";

import { useState } from "react";
import type { ProjectMedia } from "@/lib/projects";
import { PlayIcon } from "./icons";

/**
 * Khung lớn chiếu một video, các video còn lại nằm bên cạnh.
 * Trước khi bấm phát chỉ có ảnh bìa: thẻ <video> chưa tồn tại nên không tải gì.
 */
export function ProjectVideos({ videos }: { videos: ProjectMedia[] }) {
  const [current, setCurrent] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function play(video: ProjectMedia) {
    setCurrent(video);
    setPlaying(true);
    setFailed(false);
  }

  return (
    <>
      <div className="lg:row-span-3">
        {playing ? (
          <video
            key={current.url}
            ref={start}
            src={current.url}
            poster={current.poster ?? undefined}
            aria-label={current.alt}
            width={1920}
            height={1080}
            controls
            playsInline
            onError={() => {
              setPlaying(false);
              setFailed(true);
            }}
            className="aspect-video h-auto w-full rounded-lg bg-ink sm:rounded-xl"
          />
        ) : (
          <PosterButton video={current} size="large" onClick={() => play(current)} />
        )}
        <p role="status" className={failed ? "px-1.5 pt-3 text-lg" : "sr-only"}>
          {failed && "Chưa tải được video. Bạn bấm phát lại giúp mình nhé."}
        </p>
      </div>
      {videos.length > 1 && (
        <ul className="grid content-start gap-3 px-1.5 max-lg:grid-cols-2 lg:col-start-2 lg:row-start-2 lg:px-0">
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

/** Nút phát vừa bị thay bằng video, nên đưa con trỏ bàn phím sang video. */
function start(video: HTMLVideoElement | null) {
  if (!video) return;
  video.focus({ preventScroll: true });
  // Máy chặn tự phát thì video vẫn hiện sẵn nút phát của trình duyệt.
  video.play().catch(() => {});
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
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-lg bg-ink text-left sm:rounded-xl"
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
        className={`absolute top-1/2 left-1/2 -translate-1/2 text-accent transition-transform motion-safe:group-hover:scale-110 ${size === "large" ? "size-14 sm:size-19" : "size-10 sm:size-13"}`}
      />
      <span
        className={`absolute bottom-2 left-2 rounded-full bg-ink/75 px-3 py-1 text-sm font-semibold text-white sm:bottom-3 sm:left-3 ${size === "small" ? "max-sm:hidden" : ""}`}
      >
        <span className="sr-only">Phát </span>
        {video.alt}
      </span>
    </button>
  );
}
