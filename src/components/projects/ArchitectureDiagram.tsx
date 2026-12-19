"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types";

interface ArchitectureDiagramProps {
  type: Project["architectureType"];
  compact?: boolean;
}

const DEVGRAPH_STAGES = [
  { group: "INGESTION", label: "SOURCE REPOSITORY", sub: "Py · TS/JS · Go · Java · Rust" },
  { group: "INGESTION", label: "TREE-SITTER AST PARSING", sub: "Syntax trees & scopes" },
  { group: "INDEXING", label: "SYMBOL & DEPENDENCY EXTRACTION", sub: "Functions, classes, calls" },
  { group: "INDEXING", label: "GIT HISTORY ANALYSIS", sub: "Commits & symbol blame" },
  { group: "STORAGE", label: "GRAPH + VECTOR + TEXT INDEX", sub: "PostgreSQL · pgvector · FTS" },
  { group: "RETRIEVAL", label: "HYBRID RETRIEVAL ENGINE", sub: "BM25/FTS + Dense RRF" },
  { group: "RETRIEVAL", label: "ADAPTIVE RERANKING", sub: "Graph & context scoring" },
  { group: "VERIFICATION", label: "CITATION VERIFICATION", sub: "File, line & commit checks" },
  { group: "OUTPUT", label: "GROUNDED CODE EXPLANATION", sub: "Evidence-backed answer" },
];

function DevGraphDiagram({ compact }: { compact?: boolean }) {
  const prefersReduced = useReducedMotion();

  if (compact) {
    return (
      <div className="rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4 overflow-x-auto subtle-scroll">
        <svg
          viewBox="0 0 680 120"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label="DevGraph pipeline: Source Repository to AST Parsing, Graph plus Vector plus Text Index, Hybrid Retrieval, and Verified Citations"
        >
          <defs>
            <marker
              id="arrow-compact"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
            </marker>
          </defs>

          {[
            { x: 10, label: "REPO + GIT", sub: "5+ langs" },
            { x: 146, label: "TREE-SITTER", sub: "AST & edges" },
            { x: 282, label: "HYBRID INDEX", sub: "Graph·Vec·FTS" },
            { x: 418, label: "NEUROSEARCH", sub: "RRF + rerank" },
            { x: 554, label: "VERIFIED Q&A", sub: "File + commit" },
          ].map((node, i, arr) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={26}
                width={116}
                height={68}
                rx={8}
                fill="#141416"
                stroke={i === 3 ? "#3B82F6" : "#27272A"}
                strokeWidth={i === 3 ? 1.25 : 1}
              />
              <text
                x={node.x + 58}
                y={55}
                textAnchor="middle"
                fill="#FAFAFA"
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="600"
              >
                {node.label}
              </text>
              <text
                x={node.x + 58}
                y={74}
                textAnchor="middle"
                fill="#71717A"
                fontSize="9"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {node.sub}
              </text>
              {i < arr.length - 1 ? (
                <line
                  x1={node.x + 116}
                  y1={60}
                  x2={arr[i + 1].x - 2}
                  y2={60}
                  stroke="#3B82F6"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                  markerEnd="url(#arrow-compact)"
                />
              ) : null}
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-xl border border-[#27272A] bg-[#0C0C0E] p-4 sm:p-6 overflow-x-auto subtle-scroll"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
          DEVGRAPH PIPELINE ARCHITECTURE
        </span>
        <span className="rounded border border-[#27272A] bg-[#141416] px-2 py-0.5 font-mono text-[10px] text-[#93C5FD]">
          SVG · 9 STAGES
        </span>
      </div>

      <svg
        viewBox="0 0 720 692"
        className="mx-auto w-full max-w-[680px] h-auto"
        role="img"
        aria-label="DevGraph full architecture flow from Source Repository through Tree-sitter AST Parsing, Symbol and Dependency Extraction, Git History Analysis, Graph plus Vector plus Text Index, Hybrid Retrieval Engine, Adaptive Reranking, Citation Verification, to Grounded Code Explanation"
      >
        <defs>
          <marker
            id="arrow-dg"
            viewBox="0 0 10 10"
            refX="5"
            refY="8"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 1 1 L 5 9 L 9 1 z" fill="#3B82F6" />
          </marker>
        </defs>

        {/* Subtle group rails with labels placed in dedicated header band */}
        {[
          { y: 10, h: 152, label: "INGESTION", accent: false },
          { y: 170, h: 212, label: "ANALYSIS & INDEXING", accent: false },
          { y: 390, h: 144, label: "NEUROSEARCH RETRIEVAL", accent: true },
          { y: 542, h: 140, label: "VERIFICATION & OUTPUT", accent: false },
        ].map((group) => (
          <g key={group.label}>
            <rect
              x="18"
              y={group.y}
              width="684"
              height={group.h}
              rx="10"
              fill={group.accent ? "#3B82F6" : "#111113"}
              fillOpacity={group.accent ? 0.03 : 0.45}
              stroke={group.accent ? "#3B82F6" : "#27272A"}
              strokeOpacity={group.accent ? 0.28 : 1}
              strokeDasharray="4 4"
            />
            <text
              x="34"
              y={group.y + 18}
              fill={group.accent ? "#93C5FD" : "#71717A"}
              fontSize="9"
              fontFamily="var(--font-jetbrains-mono), monospace"
              letterSpacing="1.2"
            >
              {group.label}
            </text>
          </g>
        ))}

        {DEVGRAPH_STAGES.map((stage, idx) => {
          const yPositions = [38, 104, 198, 264, 326, 418, 478, 568, 628];
          const y = yPositions[idx];
          const boxH = 44;
          const isHighlighted = idx === 4 || idx === 5 || idx === 7;
          const nextY = idx < DEVGRAPH_STAGES.length - 1 ? yPositions[idx + 1] : null;
          return (
            <g key={stage.label}>
              <rect
                x="150"
                y={y}
                width="420"
                height={boxH}
                rx="8"
                fill="#141416"
                stroke={isHighlighted ? "#3B82F6" : "#27272A"}
                strokeOpacity={isHighlighted ? 0.65 : 1}
                strokeWidth="1.2"
              />
              <text
                x="170"
                y={y + 19}
                fill="#FAFAFA"
                fontSize="11.5"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="600"
              >
                {stage.label}
              </text>
              <text
                x="170"
                y={y + 34}
                fill="#71717A"
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {stage.sub}
              </text>
              <text
                x="550"
                y={y + 26}
                textAnchor="end"
                fill="#52525B"
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                0{idx + 1}
              </text>

              {nextY !== null ? (
                <line
                  x1="360"
                  y1={y + boxH}
                  x2="360"
                  y2={nextY - 3}
                  stroke="#3B82F6"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                  markerEnd="url(#arrow-dg)"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

function StreamForgeDiagram({ compact }: { compact?: boolean }) {
  return (
    <div className="rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4 overflow-x-auto subtle-scroll">
      <svg
        viewBox="0 0 680 156"
        className={`w-full h-auto ${compact ? "min-w-[500px]" : "min-w-[540px]"}`}
        role="img"
        aria-label="StreamForge architecture: Producers and Consumers communicating over custom binary TCP protocol to partitioned append-only segment logs with CRC checks and binary offset index"
      >
        <defs>
          <marker
            id="arrow-sf"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
        </defs>

        {/* Producers */}
        <rect x="12" y="24" width="124" height="108" rx="8" fill="#141416" stroke="#27272A" />
        <text x="74" y="64" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          TCP CLIENTS
        </text>
        <text x="74" y="82" textAnchor="middle" fill="#71717A" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          Produce / Fetch
        </text>
        <text x="74" y="98" textAnchor="middle" fill="#71717A" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          Batch Ops
        </text>

        {/* Protocol */}
        <rect x="176" y="34" width="132" height="88" rx="8" fill="#141416" stroke="#3B82F6" strokeOpacity="0.65" />
        <text x="242" y="70" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          BINARY PROTOCOL
        </text>
        <text x="242" y="88" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          12B Frame Header
        </text>

        {/* Partitions */}
        <rect x="348" y="14" width="166" height="128" rx="8" fill="#111113" stroke="#27272A" strokeDasharray="3 3" />
        <text x="431" y="30" textAnchor="middle" fill="#71717A" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace">
          PARTITIONS (LOCK-ISOLATED)
        </text>
        {[0, 1, 2, 3].map((p) => (
          <g key={p}>
            <rect
              x="362"
              y={38 + p * 24}
              width="138"
              height="18"
              rx="4"
              fill="#141416"
              stroke="#27272A"
            />
            <text
              x="372"
              y={50 + p * 24}
              fill="#D4D4D8"
              fontSize="8.5"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              P{p} · seg.log + .idx
            </text>
          </g>
        ))}

        {/* Recovery */}
        <rect x="550" y="34" width="118" height="88" rx="8" fill="#141416" stroke="#27272A" />
        <text x="609" y="68" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          RECOVERY
        </text>
        <text x="609" y="86" textAnchor="middle" fill="#71717A" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          CRC + Tail Trim
        </text>
        <text x="609" y="102" textAnchor="middle" fill="#71717A" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
          Offsets + Retain
        </text>

        <line x1="136" y1="78" x2="173" y2="78" stroke="#3B82F6" strokeWidth="1.25" markerEnd="url(#arrow-sf)" />
        <line x1="308" y1="78" x2="345" y2="78" stroke="#3B82F6" strokeWidth="1.25" markerEnd="url(#arrow-sf)" />
        <line x1="514" y1="78" x2="547" y2="78" stroke="#3B82F6" strokeWidth="1.25" markerEnd="url(#arrow-sf)" />
      </svg>
    </div>
  );
}

function IntoCareerDiagram() {
  return (
    <div className="rounded-lg border border-[#27272A] bg-[#0C0C0E] p-4 overflow-x-auto subtle-scroll">
      <svg
        viewBox="0 0 680 124"
        className="w-full min-w-[500px] h-auto"
        role="img"
        aria-label="IntoCareer architecture: Next.js UI calling FastAPI REST backend with PDF/DOCX parser, explainable skill matcher, and SQLAlchemy database"
      >
        <defs>
          <marker
            id="arrow-ic"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
        </defs>

        {[
          { x: 16, label: "NEXT.JS UI", sub: "Kanban · Prep" },
          { x: 186, label: "FASTAPI API", sub: "Auth · REST" },
          { x: 356, label: "MATCH ENGINE", sub: "PDF/DOCX · Gaps" },
          { x: 526, label: "SQLALCHEMY DB", sub: "Dockerized" },
        ].map((node, i, arr) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y={26}
              width={136}
              height={70}
              rx={8}
              fill="#141416"
              stroke={i === 2 ? "#3B82F6" : "#27272A"}
              strokeOpacity={i === 2 ? 0.65 : 1}
            />
            <text
              x={node.x + 68}
              y={56}
              textAnchor="middle"
              fill="#FAFAFA"
              fontSize="10"
              fontFamily="var(--font-jetbrains-mono), monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x={node.x + 68}
              y={75}
              textAnchor="middle"
              fill="#71717A"
              fontSize="9"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {node.sub}
            </text>
            {i < arr.length - 1 ? (
              <line
                x1={node.x + 136}
                y1={61}
                x2={arr[i + 1].x - 3}
                y2={61}
                stroke="#3B82F6"
                strokeWidth="1.25"
                markerEnd="url(#arrow-ic)"
              />
            ) : null}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ArchitectureDiagram({ type, compact = false }: ArchitectureDiagramProps) {
  if (type === "devgraph") return <DevGraphDiagram compact={compact} />;
  if (type === "streamforge") return <StreamForgeDiagram compact={compact} />;
  return <IntoCareerDiagram />;
}
