"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Menu, X, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", href: "/#overview" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "engineering", label: "Engineering", href: "/#engineering" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-[#27272A]/80 bg-[#09090B]/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Left: wordmark */}
        <Link
          href="/"
          className="font-mono text-base font-semibold tracking-tight text-[#FAFAFA] hover:text-white transition-colors"
          aria-label={`${profile.name} home`}
        >
          {profile.wordmark}
        </Link>

        {/* Center/Right: Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === "/" && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "relative rounded-md px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "text-[#FAFAFA]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[1px] h-[1px] bg-[#3B82F6]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#A1A1AA]"
            title={profile.availability}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            OPEN
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#141416] hover:text-[#FAFAFA]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.resumeUrl}
            download="Parth_Vijay_Kothe_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#141416] px-3 py-1.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#19191C]"
          >
            <FileText className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#111113] text-[#FAFAFA]"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="md:hidden border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md px-5 pb-5 pt-2"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-[#D4D4D8] hover:bg-[#141416] hover:text-[#FAFAFA]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-[#27272A] pt-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-3 py-2 text-xs text-[#FAFAFA]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.resumeUrl}
              download="Parth_Vijay_Kothe_Resume.pdf"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#FAFAFA] px-3 py-2 text-xs font-medium text-[#09090B]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
