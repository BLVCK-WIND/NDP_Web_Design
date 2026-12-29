import { projects, projectTypeLabels } from "@/lib/projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">NDP Web Design</h1>
      <p className="mt-4 text-lg text-neutral-600">Trang đang được xây dựng.</p>
      <ul className="mt-8 space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            {project.name} · {projectTypeLabels[project.type]}
          </li>
        ))}
      </ul>
    </main>
  );
}
