import { isWritten, projects, projectTypeLabels } from "@/lib/projects";

export function FeaturedProjects() {
  return (
    <section id="du-an" className="mx-auto max-w-7xl scroll-mt-6 px-5 pt-20 sm:px-8 lg:pt-32">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.15]">
        Dự án nổi bật
      </h2>
      <div className="mt-8 space-y-16 lg:mt-12">
        {projects.map((project) => (
          <article key={project.slug} className="grid gap-6 lg:grid-cols-[2.2fr_1fr] lg:items-end lg:gap-14">
            {project.coverImage && (
              <img
                src={project.coverImage}
                alt={`Trang chủ ${project.name} trên máy tính`}
                width={1374}
                height={820}
                loading="lazy"
                className="h-auto w-full rounded-2xl border border-line sm:rounded-3xl"
              />
            )}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-1 text-lg text-muted">{projectTypeLabels[project.type]}</p>
                {isWritten(project.summary) && (
                  <p className="mt-3 max-w-[40rem] text-lg leading-relaxed">{project.summary}</p>
                )}
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-accent px-7 text-lg font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  Xem trang web
                  <span className="sr-only">
                    {" "}
                    {project.name} (mở tab mới)
                  </span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
