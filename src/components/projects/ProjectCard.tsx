"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#141416] p-6 sm:p-7 transition-colors duration-200 hover:border-[#3F3F46]",
        featured && "lg:col-span-2"
      )}
    >
      <div className="space-y-5">
        {/* Top meta row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-[#3B82F6] font-medium">
              {project.index}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              {project.category}
            </span>
          </div>
          <span className="rounded-full border border-[#27272A] bg-[#0C0C0E] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
            {project.status}
          </span>
        </div>

        {/* Heading + summary */}
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-[26px]">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-white transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="font-mono text-xs text-[#93C5FD]">{project.subtitle}</p>
          <p className="max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
            {project.summary}
          </p>
        </div>

        {/* Metrics strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[#27272A] bg-[#111113] px-3.5 py-2.5"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-[#FAFAFA] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-0.5 text-[11px] text-[#71717A] leading-tight">
                {metric.note}
              </p>
            </div>
          ))}
        </div>

        {/* Architecture preview */}
        <ArchitectureDiagram type={project.architectureType} compact />

        {/* Key highlights */}
        <ul className={cn("grid gap-2 text-xs text-[#D4D4D8]", featured ? "sm:grid-cols-2" : "grid-cols-1")}>
          {project.highlights.slice(0, featured ? 4 : 3).map((item) => (
            <li key={item} className="flex items-start gap-2 leading-relaxed">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#27272A] bg-[#0C0C0E] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#27272A]/80 pt-5">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#93C5FD]"
        >
          Read technical case study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#111113] px-3 py-1.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#111113] px-3 py-1.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
