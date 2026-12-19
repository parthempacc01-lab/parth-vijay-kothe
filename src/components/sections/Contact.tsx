import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#27272A] bg-[#111113] p-8 sm:p-12">
          <div className="max-w-2xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
              06 / CONTACT
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Have an interesting engineering problem? Let&apos;s build something
              useful.
            </h2>
            <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              Open to software engineering internships, backend/systems roles,
              and applied AI opportunities. The fastest way to reach me is by
              email.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-5 text-sm font-medium text-[#09090B] transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.email}
              </a>

              <CopyButton
                text={profile.email}
                label="Copy Email"
                copiedLabel="Copied!"
                className="h-11 px-4 text-sm"
                ariaLabel="Copy email address to clipboard"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#27272A]">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-3.5 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>

              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-3.5 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-md border border-[#27272A] border-dashed bg-[#0C0C0E] px-3.5 py-2 text-xs text-[#71717A]"
                  title="Update linkedin in src/data/profile.ts"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn (configure link)
                </span>
              )}

              <a
                href={profile.resumeUrl}
                download="Parth_Vijay_Kothe_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-3.5 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
