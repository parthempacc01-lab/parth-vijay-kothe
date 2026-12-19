"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Terminal as TerminalIcon } from "lucide-react";

interface TerminalEntry {
  command: string;
  output: string;
  accent?: boolean;
}

const ENTRIES: TerminalEntry[] = [
  { command: "whoami", output: "parth-kothe" },
  { command: "focus --current", output: "systems-engineering  applied-ai  software-development" },
  { command: "status", output: "building / learning / shipping" },
  { command: 'echo "Hello, world."', output: "Hello, engineering.", accent: true },
];

export function Terminal() {
  const [visibleLines, setVisibleLines] = useState<number>(ENTRIES.length);
  const [typedChars, setTypedChars] = useState<number>(999);
  const [runKey, setRunKey] = useState<number>(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisibleLines(ENTRIES.length);
      setTypedChars(999);
      return;
    }

    let cancelled = false;
    let timer: number | undefined;
    setVisibleLines(0);
    setTypedChars(0);

    let lineIdx = 0;
    let charIdx = 0;

    function tick() {
      if (cancelled) return;
      if (lineIdx >= ENTRIES.length) return;

      const cmd = ENTRIES[lineIdx].command;
      if (charIdx < cmd.length) {
        charIdx += 1;
        setVisibleLines(lineIdx);
        setTypedChars(charIdx);
        timer = window.setTimeout(tick, 28);
      } else {
        lineIdx += 1;
        charIdx = 0;
        setVisibleLines(lineIdx);
        setTypedChars(0);
        timer = window.setTimeout(tick, 260);
      }
    }

    timer = window.setTimeout(tick, 180);

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [runKey]);

  const isComplete = visibleLines >= ENTRIES.length;

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#111113] shadow-2xl shadow-black/40 overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-[#27272A] bg-[#141416] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3F3F46]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" aria-hidden="true" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717A]">
            <TerminalIcon className="h-3 w-3" aria-hidden="true" />
            parth@iiita ~ zsh
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          aria-label="Replay terminal session"
          className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-[#71717A] transition-colors hover:bg-[#1E1E22] hover:text-[#D4D4D8] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          replay
        </button>
      </div>

      {/* Terminal body */}
      <div className="p-5 sm:p-6 font-mono text-[12.5px] sm:text-[13px] leading-relaxed min-h-[260px] flex flex-col justify-between bg-[#0C0C0E]">
        <div className="space-y-4">
          {ENTRIES.map((entry, idx) => {
            if (idx > visibleLines) return null;
            const isCurrent = idx === visibleLines && !isComplete;
            const displayedCommand = isCurrent
              ? entry.command.slice(0, typedChars)
              : entry.command;

            return (
              <div key={entry.command} className="space-y-1">
                <div className="flex items-center gap-2 text-[#FAFAFA]">
                  <span className="text-[#3B82F6] select-none">$</span>
                  <span>
                    {displayedCommand}
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="terminal-cursor ml-0.5 inline-block h-4 w-2 translate-y-[2px] bg-[#3B82F6]"
                      />
                    ) : null}
                  </span>
                </div>
                {idx < visibleLines ? (
                  <p
                    className={
                      entry.accent
                        ? "pl-4 text-[#93C5FD]"
                        : "pl-4 text-[#A1A1AA]"
                    }
                  >
                    {entry.output}
                  </p>
                ) : null}
              </div>
            );
          })}

          {isComplete ? (
            <div className="flex items-center gap-2 text-[#FAFAFA] pt-1">
              <span className="text-[#3B82F6] select-none">$</span>
              <span
                aria-hidden="true"
                className="terminal-cursor inline-block h-4 w-2 bg-[#3B82F6]"
              />
            </div>
          ) : null}
        </div>

        <div className="mt-6 pt-3 border-t border-[#1E1E22] flex items-center justify-between text-[11px] text-[#52525B]">
          <span>utf-8 · local-first</span>
          <span>B.Tech CSE · 2024–2028</span>
        </div>
      </div>
    </div>
  );
}
