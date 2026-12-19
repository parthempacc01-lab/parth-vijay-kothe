"use client";

import { useState } from "react";
import { Check, Copy, AlertCircle } from "lucide-react";
import { cn, copyToClipboard } from "@/lib/utils";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  variant?: "button" | "icon";
  ariaLabel?: string;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied!",
  className,
  variant = "button",
  ariaLabel,
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function handleCopy() {
    const ok = await copyToClipboard(text);
    setStatus(ok ? "copied" : "error");
    window.setTimeout(() => setStatus("idle"), 2000);
  }

  const icon =
    status === "copied" ? (
      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
    ) : status === "error" ? (
      <AlertCircle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
    ) : (
      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
    );

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel || (status === "copied" ? copiedLabel : label)}
        className={cn(
          "inline-flex items-center justify-center rounded-md border border-[#27272A] bg-[#141416] p-1.5 text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA] cursor-pointer",
          className
        )}
      >
        {icon}
        <span className="sr-only" aria-live="polite">
          {status === "copied" ? copiedLabel : status === "error" ? "Copy failed" : ""}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#141416] px-3.5 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#19191C] cursor-pointer",
        className
      )}
    >
      {icon}
      <span aria-live="polite">
        {status === "copied" ? copiedLabel : status === "error" ? "Unable to copy" : label}
      </span>
    </button>
  );
}
