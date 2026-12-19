"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CodeBlockProps {
  title: string;
  language: string;
  code: string;
  caption?: string;
  className?: string;
}

const KEYWORDS = new Set([
  "def",
  "class",
  "return",
  "for",
  "in",
  "if",
  "else",
  "from",
  "import",
  "None",
  "True",
  "False",
  "true",
  "false",
  "struct",
  "enum",
  "const",
  "auto",
  "while",
  "break",
  "static_assert",
  "sizeof",
  "export",
  "interface",
  "CREATE",
  "TABLE",
  "INDEX",
  "USING",
  "PRIMARY",
  "KEY",
  "NOT",
  "NULL",
  "ON",
  "BIGSERIAL",
  "TEXT",
  "INT",
  "TSVECTOR",
  "VECTOR",
]);

function highlightLine(line: string, lineIndex: number): ReactNode {
  const commentIdx = (() => {
    const hashIdx = line.indexOf("#");
    const slashIdx = line.indexOf("//");
    const dashIdx = line.indexOf("--");
    const candidates = [hashIdx, slashIdx, dashIdx].filter((i) => i >= 0);
    return candidates.length > 0 ? Math.min(...candidates) : -1;
  })();

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);

  return (
    <span key={lineIndex} className="block min-h-[1.5rem]">
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (
          (token.startsWith('"') && token.endsWith('"')) ||
          (token.startsWith("'") && token.endsWith("'"))
        ) {
          return (
            <span key={idx} className="text-[#93C5FD]">
              {token}
            </span>
          );
        }
        if (KEYWORDS.has(token)) {
          return (
            <span key={idx} className="text-[#E4E4E7] font-medium">
              {token}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(token)) {
          return (
            <span key={idx} className="text-[#A5B4FC]">
              {token}
            </span>
          );
        }
        return (
          <span key={idx} className="text-[#A1A1AA]">
            {token}
          </span>
        );
      })}
      {commentPart ? (
        <span className="text-[#52525B] italic">{commentPart}</span>
      ) : null}
    </span>
  );
}

export function CodeBlock({ title, language, code, caption, className }: CodeBlockProps) {
  const lines = code.split("\n");

  return (
    <div
      className={cn(
        "rounded-lg border border-[#27272A] bg-[#0C0C0E] overflow-hidden",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#27272A] bg-[#111113] px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]/70 shrink-0" aria-hidden="true" />
          <span className="truncate font-mono text-xs text-[#D4D4D8]">{title}</span>
          <span className="hidden sm:inline-block rounded border border-[#27272A] bg-[#09090B] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            {language}
          </span>
        </div>
        <CopyButton
          text={code}
          variant="icon"
          ariaLabel={`Copy ${title} code snippet`}
          copiedLabel="Code copied"
        />
      </div>
      <div className="overflow-x-auto subtle-scroll p-4">
        <pre className="font-mono text-[12.5px] leading-6 text-[#D4D4D8] tabular-nums">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="select-none text-right text-[#3F3F46] w-6 shrink-0"
                >
                  {idx + 1}
                </span>
                <span className="flex-1">{highlightLine(line, idx)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
      {caption ? (
        <div className="border-t border-[#27272A] bg-[#111113]/60 px-4 py-2 text-[11px] text-[#71717A] font-mono">
          {caption}
        </div>
      ) : null}
    </div>
  );
}
