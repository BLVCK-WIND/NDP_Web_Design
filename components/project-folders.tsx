"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { isWritten, projectTypeLabels, type Project } from "@/lib/projects";
import { ArrowIcon, TabEdge, ToggleIcon } from "./icons";
import { ProjectVideos } from "./project-videos";

// Tab so le nhau để nhìn ra chồng thư mục.
const tabOffsets = ["", "ml-4 sm:ml-[18%]", "ml-8 sm:ml-[36%]"];

/** State duy nhất: thư mục nào đang mở. Mỗi lúc chỉ mở một thư mục. */
export function ProjectFolders({ projects }: { projects: Project[] }) {
  const [openSlug, setOpenSlug] = useState(projects.length === 1 ? projects[0].slug : null);

  // Link dạng /#tan-an-fish mở sẵn đúng thư mục.
  useEffect(() => {
    function openFromHash() {
      const slug = window.location.hash.slice(1);
      if (projects.some((project) => project.slug === slug)) setOpenSlug(slug);
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [projects]);

  function toggle(slug: string, button: HTMLElement) {
    // Thư mục phía trên đóng lại thì cả danh sách bị kéo lên. Cuộn bù để nút vừa bấm đứng yên.
    const before = button.getBoundingClientRect().top;
    flushSync(() => setOpenSlug(slug === openSlug ? null : slug));
    const after = button.getBoundingClientRect().top;
    window.scrollBy({ top: after - before, behavior: "instant" });

    // Bỏ hash cũ, để bấm lại đúng link đó vẫn mở được thư mục.
    if (window.location.hash) history.replaceState(null, "", window.location.pathname);
  }

  return (
    <ul className="mt-6 sm:mt-10">
      {projects.map((project, index) => (
        <Folder
          key={project.slug}
          project={project}
          open={project.slug === openSlug}
          afterOpen={index > 0 && projects[index - 1].slug === openSlug}
          offset={index % tabOffsets.length}
          last={index === projects.length - 1}
          onToggle={(button) => toggle(project.slug, button)}
        />
      ))}
    </ul>
  );
}

function Folder({
  project,
  open,
  afterOpen,
  offset,
  last,
  onToggle,
}: {
  project: Project;
  open: boolean;
  afterOpen: boolean;
  offset: number;
  last: boolean;
  onToggle: (button: HTMLElement) => void;
}) {
  const panelId = `${project.slug}-noi-dung`;
  const tabColor = afterOpen ? "folder-dark" : "folder";

  return (
    <li id={project.slug} className={`relative scroll-mt-4 ${last ? "" : "-mb-11 sm:-mb-14"}`}>
      <div
        className={`relative flex h-9 sm:h-11 ${tabColor === "folder" ? "text-folder" : "text-folder-dark"} ${tabOffsets[offset]}`}
      >
        {offset > 0 && <TabEdge side="left" />}
        <p
          className={`-mb-px flex min-w-28 items-center bg-current text-sm font-semibold sm:min-w-44 sm:text-base ${offset > 0 ? "" : "rounded-tl-2xl pl-5 sm:rounded-tl-3xl sm:pl-7"}`}
        >
          <span className="text-ink">{projectTypeLabels[project.type]}</span>
        </p>
        <TabEdge side="right" />
      </div>
      {!open && project.coverImage && (
        <img
          src={project.coverImage}
          alt=""
          width={1374}
          height={820}
          loading="lazy"
          className="absolute -top-1 right-5 h-auto w-20 rotate-2 rounded-md border-[3px] border-white shadow-[0_3px_12px_rgb(20_24_30/0.14)] sm:-top-3 sm:right-16 sm:w-44 sm:rounded-xl sm:border-4"
        />
      )}
      <div
        className={`relative rounded-2xl sm:rounded-3xl ${last ? "" : "pb-11 sm:pb-14"} ${
          open
            ? `bg-folder ${offset === 0 ? "rounded-tl-none sm:rounded-tl-none" : ""}`
            : "bg-tint shadow-[inset_0_0_0_1.5px_var(--color-folder)] transition-colors hover:bg-[#efe9fd]"
        }`}
      >
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={(event) => onToggle(event.currentTarget)}
            className="flex min-h-17 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 text-left sm:min-h-22 sm:rounded-3xl sm:px-7"
          >
            <span className="text-2xl font-bold tracking-tight sm:text-4xl">{project.name}</span>
            <span className="flex items-center gap-3 font-semibold text-accent">
              <span className="max-sm:sr-only">{open ? "Đóng lại" : "Mở thư mục"}</span>
              <ToggleIcon open={open} className="size-6 shrink-0" />
            </span>
          </button>
        </h3>
        <div id={panelId} hidden={!open} className="px-2 pb-2 sm:px-4 sm:pb-4">
          {/* Đổi key khi đóng: nội dung được dựng lại từ đầu, video đang chạy bị gỡ và dừng. */}
          <FolderContent key={String(open)} project={project} />
        </div>
      </div>
    </li>
  );
}

function FolderContent({ project }: { project: Project }) {
  const videos = project.media.filter((item) => item.kind === "video");

  return (
    <div className="grid gap-5 rounded-xl bg-white p-2.5 motion-safe:animate-open sm:rounded-2xl sm:p-5 lg:grid-cols-[minmax(0,2.27fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-8">
      {videos.length > 0 ? (
        <ProjectVideos videos={videos} />
      ) : (
        project.coverImage && (
          <img
            src={project.coverImage}
            alt={`Trang chủ ${project.name} trên máy tính`}
            width={1374}
            height={820}
            loading="lazy"
            className="h-auto w-full rounded-xl lg:row-span-3"
          />
        )
      )}
      {isWritten(project.summary) && (
        <p className="px-1.5 text-lg leading-relaxed text-pretty text-muted max-lg:order-1 lg:col-start-2 lg:row-start-1 lg:px-0 lg:pt-1">
          {project.summary}
        </p>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener"
          className="mx-1.5 mb-1.5 inline-flex min-h-13 max-lg:order-3 items-center gap-2.5 justify-self-start rounded-full bg-ink px-7 text-lg font-semibold text-white transition-colors hover:bg-accent lg:col-start-2 lg:row-start-3 lg:mx-0 lg:mb-0"
        >
          Xem trang web
          <span className="sr-only">
            {" "}
            {project.name} (mở tab mới)
          </span>
          <ArrowIcon className="size-4.5" />
        </a>
      )}
    </div>
  );
}
