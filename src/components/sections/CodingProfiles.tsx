import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function CodingProfiles() {
  return (
    <section className="border-b border-[#27272A]/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
              04 / ALGORITHMIC PRACTICE
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-3xl">
              Problem-Solving &amp; Coding Profiles
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            I enjoy strengthening my problem-solving skills through data
            structures, algorithms, and competitive programming.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {profile.codingProfiles.map((cp) => {
            const content = (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                    {cp.platform}
                  </span>
                  {cp.url ? (
                    <ArrowUpRight
                      className="h-4 w-4 text-[#71717A] transition-colors group-hover:text-[#FAFAFA]"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
                  {cp.value}
                </p>
                <p className="mt-1 text-xs text-[#71717A]">
                  {cp.metricLabel}
                </p>
              </>
            );

            if (cp.url) {
              return (
                <a
                  key={cp.platform}
                  href={cp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[#27272A] bg-[#141416] p-5 transition-colors hover:border-[#3F3F46]"
                >
                  {content}
                </a>
              );
            }

            return (
              <div
                key={cp.platform}
                className="rounded-xl border border-[#27272A] bg-[#141416] p-5"
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
