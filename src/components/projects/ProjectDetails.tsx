import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers } from "lucide-react";
import type { Project } from "@/types";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { BenchmarkPanel } from "@/components/projects/BenchmarkPanel";
import { CodeBlock } from "@/components/ui/CodeBlock";

interface ProjectDetailsProps {
  project: Project;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Back navigation */}
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Projects
      </Link>

      {/* Header */}
      <header className="space-y-5 border-b border-[#27272A] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium text-[#3B82F6]">
            PROJECT {project.index}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            {project.category}
          </span>
          <span className="rounded-full border border-[#27272A] bg-[#111113] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D4D4D8]">
            {project.status}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight text-[#FAFAFA] sm:text-5xl">
            {project.title}
          </h1>
          <p className="font-mono text-sm text-[#93C5FD]">{project.subtitle}</p>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
          {project.description}
        </p>

        {/* Actions + stack */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#FAFAFA] px-4 text-sm font-medium text-[#09090B] transition-colors hover:bg-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-4 text-sm text-[#FAFAFA] transition-colors hover:border-[#3F3F46]"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#27272A] bg-[#111113] px-2.5 py-1 font-mono text-xs text-[#D4D4D8]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Metrics */}
      <section className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-3 border-b border-[#27272A]">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[#27272A] bg-[#141416] p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
              {metric.label}
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#FAFAFA] tabular-nums">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-[#71717A]">{metric.note}</p>
          </div>
        ))}
      </section>

      {/* Problem & Approach */}
      <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-2 border-b border-[#27272A]">
        <div className="rounded-xl border border-[#27272A] bg-[#141416] p-6 space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            PROBLEM STATEMENT
          </p>
          <p className="text-sm leading-relaxed text-[#D4D4D8]">
            {project.problem}
          </p>
        </div>
        <div className="rounded-xl border border-[#27272A] bg-[#141416] p-6 space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            ENGINEERING APPROACH
          </p>
          <p className="text-sm leading-relaxed text-[#D4D4D8]">
            {project.approach}
          </p>
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="space-y-4 py-10 border-b border-[#27272A]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
            SYSTEM ARCHITECTURE
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#FAFAFA]">
            End-to-End Architecture Flow
          </h2>
        </div>
        <ArchitectureDiagram type={project.architectureType} />
      </section>

      {/* NeuroSearch layers (DevGraph) */}
      {project.neuroSearchLayers ? (
        <section className="space-y-5 py-10 border-b border-[#27272A]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
              NEUROSEARCH INTEGRATION
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#FAFAFA]">
              How the Retrieval Layer Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.neuroSearchLayers.map((layer, idx) => (
              <div
                key={layer.stage}
                className="rounded-xl border border-[#27272A] bg-[#141416] p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <Layers className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-[#52525B]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
                  {layer.stage}
                </h3>
                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Deep dive subsections (StreamForge) */}
      {project.deepDive ? (
        <section className="space-y-5 py-10 border-b border-[#27272A]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
              TECHNICAL DEEP-DIVE
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#FAFAFA]">
              Core Subsystems
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.deepDive.map((sub) => (
              <div
                key={sub.title}
                className="rounded-xl border border-[#27272A] bg-[#141416] p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#3B82F6]">
                  {sub.index} /
                </span>
                <h3 className="text-lg font-semibold text-[#FAFAFA]">
                  {sub.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {sub.summary}
                </p>
                <ul className="space-y-2 pt-1 text-xs text-[#D4D4D8]">
                  {sub.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 leading-relaxed">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Benchmark Dashboard (StreamForge) */}
      {project.benchmark ? (
        <section className="py-10 border-b border-[#27272A]">
          <BenchmarkPanel benchmark={project.benchmark} />
        </section>
      ) : null}

      {/* Highlights & Challenges */}
      <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-2 border-b border-[#27272A]">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Engineering Highlights
          </h2>
          <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Key Engineering Challenges
          </h2>
          <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
            {project.challenges.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#52525B]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technical Proof / Code snippets */}
      {project.codeSamples.length > 0 ? (
        <section className="space-y-5 py-10 border-b border-[#27272A]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82F6]">
              TECHNICAL PROOF
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#FAFAFA]">
              Representative Implementation Details
            </h2>
          </div>
          <div className="space-y-5">
            {project.codeSamples.map((sample) => (
              <CodeBlock
                key={sample.title}
                title={sample.title}
                language={sample.language}
                code={sample.code}
                caption={sample.caption}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Key Takeaways */}
      <section className="pt-10 space-y-4">
        <h2 className="text-xl font-semibold text-[#FAFAFA]">Key Takeaways</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {project.keyTakeaways.map((takeaway, idx) => (
            <div
              key={takeaway}
              className="rounded-xl border border-[#27272A] bg-[#141416] p-5 text-sm leading-relaxed text-[#D4D4D8]"
            >
              <span className="mb-2 block font-mono text-[10px] text-[#3B82F6]">
                0{idx + 1}
              </span>
              {takeaway}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
