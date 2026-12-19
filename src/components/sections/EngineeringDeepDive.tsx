"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { engineeringTabs } from "@/data/projects";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { cn } from "@/lib/utils";

export function EngineeringDeepDive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeTab = engineeringTabs[activeIndex];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % engineeringTabs.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + engineeringTabs.length) % engineeringTabs.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(engineeringTabs.length - 1);
    }
  }

  return (
    <section
      id="engineering"
      className="border-b border-[#27272A]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B82F6]">
            02 / ENGINEERING PRINCIPLES
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Beyond the Interface. Into the Engineering.
          </h2>
          <p className="max-w-2xl text-sm text-[#A1A1AA] sm:text-[15px]">
            How I approach architecture decomposition, hybrid retrieval pipelines,
            and concurrency invariants under real constraints.
          </p>
        </div>

        {/* Accessible tablist */}
        <div
          role="tablist"
          aria-label="Engineering deep-dive topics"
          className="mb-6 flex flex-wrap gap-2 border-b border-[#27272A] pb-3"
        >
          {engineeringTabs.map((tab, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "rounded-md border px-4 py-2 font-mono text-xs transition-colors cursor-pointer",
                  selected
                    ? "border-[#3B82F6]/50 bg-[#3B82F6]/10 text-[#FAFAFA]"
                    : "border-[#27272A] bg-[#111113] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#FAFAFA]"
                )}
              >
                <span className="mr-2 text-[#52525B]">0{idx + 1}</span>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab.id}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Left narrative */}
            <div className="lg:col-span-6 space-y-6 rounded-xl border border-[#27272A] bg-[#141416] p-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  {activeTab.eyebrow}
                </p>
                <h3 className="text-xl font-semibold text-[#FAFAFA] sm:text-2xl">
                  {activeTab.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {activeTab.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeTab.concepts.map((concept) => (
                  <div
                    key={concept.title}
                    className="rounded-lg border border-[#27272A] bg-[#111113] p-3.5"
                  >
                    <h4 className="font-mono text-xs font-semibold text-[#E4E4E7]">
                      {concept.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {concept.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#27272A] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                  KEY TRADE-OFFS
                </p>
                <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
                  {activeTab.tradeoffs.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-relaxed">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right code proof */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <CodeBlock
                title={activeTab.codeSample.title}
                language={activeTab.codeSample.language}
                code={activeTab.codeSample.code}
                caption={activeTab.codeSample.caption}
                className="h-full"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
