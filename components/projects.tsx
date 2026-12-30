import { projects } from "@/lib/projects";
import { ProjectFolders } from "./project-folders";

export function Projects() {
  return (
    <section id="du-an" className="mx-auto max-w-7xl scroll-mt-6 px-3 pt-16 sm:px-8 lg:pt-28">
      <div className="px-2 sm:px-0">
        <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl">Dự án</h2>
        <p className="mt-2 text-lg text-pretty text-muted sm:mt-3 sm:text-xl">
          Mở thư mục để xem video và vào trang thật.
        </p>
      </div>
      <ProjectFolders projects={projects} />
    </section>
  );
}
