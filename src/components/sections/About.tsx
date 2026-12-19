import { ArrowRight, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#27272A]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
              05 / APPROACH
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
              A little about how I think.
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              {profile.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Working principles */}
            <div className="pt-3">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                WORKING LOOP
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {profile.principles.map((step, idx) => (
                  <div key={step} className="inline-flex items-center gap-2">
                    <span className="rounded-md border border-[#27272A] bg-[#141416] px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#FAFAFA]">
                      {step}
                    </span>
                    {idx < profile.principles.length - 1 ? (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#3B82F6]/70"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#27272A] bg-[#141416] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#111113] text-[#3B82F6]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    EDUCATION
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#FAFAFA]">
                    {profile.education.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#A1A1AA]">
                    {profile.education.degree}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-y border-[#27272A] py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    Timeline
                  </p>
                  <p className="mt-1 font-mono text-sm text-[#FAFAFA]">
                    {profile.education.period}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    CGPA
                  </p>
                  <p className="mt-1 font-mono text-sm text-[#FAFAFA] tabular-nums">
                    {profile.education.cgpa}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded border border-[#27272A] bg-[#0C0C0E] px-2 py-1 text-[11px] text-[#D4D4D8]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
