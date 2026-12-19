import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            DESIGNED &amp; BUILT BY {profile.name.toUpperCase()}
          </p>
          <p className="text-xs text-[#52525B]">
            &copy; {year} {profile.name} &middot; {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#71717A]">
          <Link href="/#projects" className="hover:text-[#FAFAFA] transition-colors">
            Projects
          </Link>
          <Link href="/#engineering" className="hover:text-[#FAFAFA] transition-colors">
            Engineering
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAFAFA] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.resumeUrl}
            download="Parth_Vijay_Kothe_Resume.pdf"
            className="hover:text-[#FAFAFA] transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
