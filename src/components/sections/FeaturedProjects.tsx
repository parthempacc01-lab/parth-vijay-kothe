import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="border-b border-[#27272A]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
              01 / SELECTED ENGINEERING WORK
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Built as engineering case studies—each page breaks down architecture,
            trade-offs, core code, and test verification.
          </p>
        </div>

        {/* Asymmetric Bento Grid: DevGraph spans 2 cols on desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={project.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
