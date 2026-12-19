"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Terminal } from "@/components/ui/Terminal";

export function Hero() {
  const prefersReduced = useReducedMotion();

  const fadeUp = prefersReduced
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#27272A]/80"
    >
      {/* Subtle grid + soft top-right blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                {profile.heroMetadata}
              </span>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#D4D4D8]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"
                  aria-hidden="true"
                />
                {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="text-4xl font-semibold tracking-tight text-[#FAFAFA] sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
            >
              {profile.headline}
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]"
            >
              {profile.supportingDescription}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-medium text-[#09090B] transition-colors hover:bg-white"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                download="Parth_Vijay_Kothe_Resume.pdf"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#19191C]"
              >
                <Download className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            {/* Secondary icon links + tech line */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
              className="flex flex-col gap-4 pt-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#27272A]/70 max-w-xl"
            >
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    aria-label="LinkedIn (configure URL in profile)"
                    title="Add LinkedIn URL in src/data/profile.ts"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#52525B] transition-colors hover:border-[#3F3F46] hover:text-[#A1A1AA]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="font-mono text-xs text-[#71717A] tracking-wide">
                {profile.heroTechLine}
              </p>
            </motion.div>
          </div>

          {/* Right column: Interactive Terminal */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
