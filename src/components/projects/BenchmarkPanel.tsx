import { Info } from "lucide-react";
import type { Project } from "@/types";

interface BenchmarkPanelProps {
  benchmark: NonNullable<Project["benchmark"]>;
}

export function BenchmarkPanel({ benchmark }: BenchmarkPanelProps) {
  const maxVal = Math.max(...benchmark.throughputSeries.map((p) => p.value), 1);

  return (
    <div className="space-y-6 rounded-xl border border-[#27272A] bg-[#111113] p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
            BENCHMARK TELEMETRY
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#FAFAFA]">
            Reported Throughput &amp; Test Configuration
          </h3>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#93C5FD]">
          PROJECT-REPORTED
        </span>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {benchmark.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
              {metric.label}
            </p>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-mono text-xl font-semibold text-[#FAFAFA] tabular-nums sm:text-2xl">
                {metric.value}
              </span>
              {metric.unit ? (
                <span className="font-mono text-xs text-[#71717A]">{metric.unit}</span>
              ) : null}
            </div>
            <p className="mt-1.5 text-[11px] text-[#71717A] leading-snug">{metric.detail}</p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-[#52525B]">
              {metric.sourceLabel}
            </p>
          </div>
        ))}
      </div>

      {/* Visualization + Config */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SVG bar chart */}
        <div className="lg:col-span-7 rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              Partition Distribution (Illustrative Visualization)
            </span>
            <span className="font-mono text-[10px] text-[#52525B]">msg/s</span>
          </div>
          <div className="space-y-3">
            {benchmark.throughputSeries.map((pt) => {
              const pct = Math.round((pt.value / maxVal) * 100);
              return (
                <div key={pt.label} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#D4D4D8]">{pt.label}</span>
                    <span className="text-[#A1A1AA] tabular-nums">
                      ~{pt.value.toLocaleString()} msg/s
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded bg-[#18181B] overflow-hidden">
                    <div
                      className="h-full rounded bg-[#3B82F6]/80"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Config panel */}
        <div className="lg:col-span-5 rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4">
          <p className="mb-3 font-mono text-[11px] text-[#A1A1AA]">
            Test Configuration
          </p>
          <dl className="divide-y divide-[#1E1E22] text-xs">
            {benchmark.config.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3 py-2">
                <dt className="text-[#71717A]">{item.label}</dt>
                <dd className="text-right font-mono text-[#D4D4D8]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Transparency note */}
      <div className="flex items-start gap-2.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-3 text-xs leading-relaxed text-[#A1A1AA]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
        <p>{benchmark.disclaimer}</p>
      </div>
    </div>
  );
}
