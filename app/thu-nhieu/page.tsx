import { ProjectFolders } from "@/components/project-folders";
import { projects } from "@/lib/projects";

// Tạm: cùng một dự án lặp lại 5 lần để xem chồng nhiều thư mục.
export default function Page() {
  return (
    <main id="lien-he" className="mx-auto max-w-7xl px-3 sm:px-8">
      <ProjectFolders projects={[1, 2, 3, 4, 5].map((n) => ({ ...projects[0], slug: `thu-${n}` }))} />
    </main>
  );
}
