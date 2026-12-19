import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B82F6]">
          404 / NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
          This route does not exist.
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
          The page or project case study you requested could not be found.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-4 text-sm text-[#FAFAFA] transition-colors hover:border-[#3F3F46]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
