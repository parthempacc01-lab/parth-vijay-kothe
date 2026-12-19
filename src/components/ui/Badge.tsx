import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "mono" | "status";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const styles = {
    default: "bg-[#111113] border-[#27272A] text-[#A1A1AA]",
    accent: "bg-[#3B82F6]/10 border-[#3B82F6]/30 text-[#93C5FD]",
    mono: "bg-[#111113] border-[#27272A] text-[#D4D4D8] font-mono text-[11px] tracking-wide",
    status:
      "bg-[#111113] border-[#27272A] text-[#D4D4D8] font-mono text-[11px] uppercase tracking-wider",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs leading-none",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
