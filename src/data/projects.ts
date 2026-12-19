import type { EngineeringTab, Project } from "@/types";

/**
 * Centralized project case-study configuration.
 * All links, statuses, metrics, and case studies can be edited from this single file.
 */
export const projects: Project[] = [
  {
    slug: "devgraph",
    index: "01",
    title: "DevGraph",
    subtitle: "AST-Aware Codebase & Git-History GraphRAG Engine",
    category: "AI SYSTEMS / CODE INTELLIGENCE",
    status: "SHIPPED · LOCAL-FIRST",
    featured: true,
    summary:
      "A local-first codebase exploration engine connecting AST structure, Git history, dependency graphs, and hybrid retrieval for evidence-backed code Q&A.",
    description:
      "DevGraph helps developers understand unfamiliar repositories by indexing source-code syntax trees, symbol relationships, and commit history into a unified graph and hybrid search layer. Instead of returning ungrounded snippets, every answer links back to exact file paths, line ranges, and Git commits.",
    problem:
      "Standard vector-only RAG splits code along arbitrary token boundaries, breaking function scopes, losing cross-file call edges, and ignoring why code evolved over Git history.",
    approach:
      "Parse supported repositories with Tree-sitter to build symbol and dependency graphs, enrich nodes with commit metadata, and pair lexical + semantic retrieval with adaptive reranking and citation verification.",
    stack: [
      "Python",
      "Tree-sitter",
      "PostgreSQL",
      "pgvector",
      "Git History",
      "Hybrid Search",
      "GraphRAG",
      "Ollama",
    ],
    highlights: [
      "AST-aware parsing with Tree-sitter across Python, TypeScript/JavaScript, Go, Java, and Rust repositories",
      "Symbol, function, class, and cross-file dependency graph extraction",
      "Git-history-aware indexing linking code symbols to relevant commits",
      "Hybrid lexical (PostgreSQL full-text) and semantic (pgvector) retrieval",
      "Adaptive retrieval routing and context-aware reranking",
      "Evidence-backed answers with file, line-range, and commit citations",
    ],
    challenges: [
      "Preserving semantic scope across multi-language AST grammars without brittle regex rules",
      "Balancing recall from graph expansion against context-window noise during reranking",
      "Verifying that generated explanations map strictly to retrieved code evidence",
    ],
    githubUrl: "https://github.com/parthemp",
    liveUrl: null,
    architectureType: "devgraph",
    metrics: [
      {
        label: "Recall@5",
        value: "0.983",
        note: "Project-reported 60-query local benchmark",
      },
      {
        label: "p95 Latency",
        value: "21.06 ms",
        note: "Project-reported 60-query local benchmark",
      },
      {
        label: "Languages",
        value: "5+",
        note: "Python, TS/JS, Go, Java, Rust",
      },
    ],
    neuroSearchLayers: [
      {
        stage: "Query Understanding",
        detail:
          "Classifies developer intent (definition lookup, call-path trace, or history question) to choose retrieval depth.",
      },
      {
        stage: "Adaptive Retrieval",
        detail:
          "Adjusts weights between exact symbol/lexical match, vector similarity, and graph neighborhood hops.",
      },
      {
        stage: "Hybrid Search",
        detail:
          "Combines PostgreSQL full-text search with pgvector cosine similarity using Reciprocal Rank Fusion.",
      },
      {
        stage: "Context-Aware Reranking",
        detail:
          "Promotes directly connected callers, callees, and recently touched commits to the top of the prompt context.",
      },
      {
        stage: "Citation Verification",
        detail:
          "Validates every referenced file path, line span, and commit hash against the indexed repository snapshot.",
      },
      {
        stage: "Evidence-Grounded Response",
        detail:
          "Produces concise explanations strictly anchored to verifiable AST and Git evidence.",
      },
    ],
    codeSamples: [
      {
        title: "AST Symbol Extraction (Conceptual Python)",
        language: "python",
        caption: "Simplified Tree-sitter traversal extracting callable symbols and spans.",
        code: `from dataclasses import dataclass
from tree_sitter import Node

@dataclass(frozen=True)
class SymbolNode:
    name: str
    kind: str
    file_path: str
    start_line: int
    end_line: int

def extract_symbols(node: Node, file_path: str, source: bytes) -> list[SymbolNode]:
    symbols: list[SymbolNode] = []
    if node.type in {"function_definition", "class_definition", "method_definition"}:
        name_node = node.child_by_field_name("name")
        if name_node is not None:
            symbols.append(
                SymbolNode(
                    name=source[name_node.start_byte:name_node.end_byte].decode("utf-8"),
                    kind=node.type,
                    file_path=file_path,
                    start_line=node.start_point[0] + 1,
                    end_line=node.end_point[0] + 1,
                )
            )
    for child in node.children:
        symbols.extend(extract_symbols(child, file_path, source))
    return symbols`,
      },
      {
        title: "Graph Relationship & Citation Metadata",
        language: "json",
        caption: "Illustrative edge and citation record tying AST nodes to Git history.",
        code: `{
  "node_id": "sym:src/retrieval/hybrid.py::fuse_rankings",
  "kind": "function",
  "span": { "start_line": 42, "end_line": 78 },
  "edges": [
    { "type": "CALLS", "target": "sym:src/index/pgvector.py::query_vectors" },
    { "type": "CALLS", "target": "sym:src/index/fts.py::query_bm25" },
    { "type": "MODIFIED_BY", "commit": "a4f91c2", "summary": "Tune RRF constant k=60" }
  ],
  "citation": {
    "file": "src/retrieval/hybrid.py",
    "lines": "L42-L78",
    "commit": "a4f91c2",
    "verified": true
  }
}`,
      },
      {
        title: "Hybrid Retrieval Fusion (RRF)",
        language: "python",
        caption: "Merging lexical and semantic rankings without fragile score normalization.",
        code: `def reciprocal_rank_fusion(
    lexical_hits: list[str],
    vector_hits: list[str],
    k: int = 60,
    lexical_weight: float = 1.0,
    vector_weight: float = 1.0,
) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}

    for rank, doc_id in enumerate(lexical_hits, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + lexical_weight / (k + rank)

    for rank, doc_id in enumerate(vector_hits, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + vector_weight / (k + rank)

    return sorted(scores.items(), key=lambda item: item[1], reverse=True)`,
      },
    ],
    keyTakeaways: [
      "AST boundaries preserve real program semantics far better than fixed-size text chunks.",
      "Combining lexical and dense retrieval captures both exact identifiers and conceptual questions.",
      "Verifiable citations turn LLM responses from plausible guesses into inspectable engineering tools.",
    ],
  },
  {
    slug: "streamforge",
    index: "02",
    title: "StreamForge",
    subtitle: "C++20 Partitioned Message Broker",
    category: "SYSTEMS PROGRAMMING / DISTRIBUTED SYSTEMS",
    status: "SHIPPED · 72 TESTS · SANITIZER CI",
    featured: false,
    summary:
      "An append-only partitioned message broker built in modern C++20 with a custom binary TCP protocol, persistent segment logs, CRC verification, and crash-tail recovery.",
    description:
      "StreamForge explores the core primitives behind Kafka-style log brokers from scratch: binary wire framing over TCP, append-only segmented storage with binary offset indexes, CRC integrity checks, durable consumer offsets, retention policies, and per-partition concurrency verified by 72 unit and integration tests under sanitizer-enabled CI.",
    problem:
      "Understanding distributed messaging deeply requires building the wire protocol, persistence format, recovery invariants, and concurrency model directly rather than treating brokers as black boxes.",
    approach:
      "Designed a partitioned append-only log with binary framing, CRC-protected records, sparse/binary offset indexing, clean restart replay for torn tail writes, and per-partition locking to isolate contention.",
    stack: [
      "C++20",
      "TCP Sockets",
      "Binary Protocol",
      "Append-Only Log",
      "CRC Verification",
      "Concurrency",
      "CMake / CI",
      "Sanitizers",
    ],
    highlights: [
      "Custom binary TCP protocol supporting produce, fetch, commit offset, and batch operations",
      "Partitioned append-only persistent segment logs with binary offset indexing",
      "CRC verification and crash-tail recovery to safely truncate incomplete writes on restart",
      "Configurable retention policies and durable consumer offsets",
      "Per-partition concurrency isolating producer/consumer contention",
      "72 unit & integration tests running in sanitizer-enabled CI",
    ],
    challenges: [
      "Framing variable-length batched payloads cleanly across partial TCP reads/writes",
      "Detecting and recovering from truncated trailing records after abrupt process termination",
      "Minimizing lock contention while maintaining strict per-partition ordering guarantees",
    ],
    githubUrl: "https://github.com/parthemp",
    liveUrl: null,
    architectureType: "streamforge",
    metrics: [
      {
        label: "Median Throughput",
        value: "48,007 msg/s",
        note: "Project-reported (4 clients, 4 partitions)",
      },
      {
        label: "p95 Latency",
        value: "2.19 ms",
        note: "Project-reported (4 clients, 4 partitions)",
      },
      {
        label: "Test Suite",
        value: "72 tests",
        note: "Unit + integration with sanitizer CI",
      },
    ],
    deepDive: [
      {
        index: "01",
        title: "Networking & Wire Protocol",
        summary:
          "A length-prefixed binary TCP protocol handles produce, fetch, batch, and offset-commit frames without text parsing overhead.",
        points: [
          "Explicit frame header containing magic/version, opcode, payload length, and correlation ID",
          "Handles partial socket reads and writes deterministically via buffered loops",
          "Supports batched record payloads to amortize syscall and framing cost",
        ],
      },
      {
        index: "02",
        title: "Storage Engine",
        summary:
          "Each partition owns an ordered sequence of append-only segment files paired with binary offset index files.",
        points: [
          "Sequential writes maximize disk throughput and simplify reasoning about ordering",
          "Binary offset indexing maps logical offsets to physical segment positions quickly",
          "Segment rolling enables bounded file sizes and clean retention cleanup",
        ],
      },
      {
        index: "03",
        title: "Reliability & Crash Recovery",
        summary:
          "Every record carries a CRC checksum so restarts can verify log integrity and recover cleanly from incomplete tail writes.",
        points: [
          "Validates record checksums during startup scan / replay",
          "Detects torn writes at segment tails and truncates to the last valid offset",
          "Persists consumer offsets durably so consumers resume without losing position",
        ],
      },
      {
        index: "04",
        title: "Concurrency Model",
        summary:
          "Work is partitioned independently so operations on distinct partitions proceed concurrently without a single global bottleneck.",
        points: [
          "Per-partition synchronization preserves strict intra-partition offset ordering",
          "Thread-safe connection lifecycle management for concurrent producers and consumers",
          "Sanitizer-enabled CI helps catch data races and memory errors early",
        ],
      },
    ],
    benchmark: {
      disclaimer:
        "Headline median throughput (48,007 msg/s) and p95 latency (2.19 ms) are project-reported from a 4-client, 4-partition local benchmark. Per-partition breakdown bars below are illustrative distribution visualizations until raw sweep logs are published.",
      metrics: [
        {
          label: "Throughput",
          value: "48,007",
          unit: "msg/s",
          detail: "Median throughput across 4 TCP clients",
          sourceLabel: "PROJECT-REPORTED",
        },
        {
          label: "p95 Latency",
          value: "2.19",
          unit: "ms",
          detail: "Tail latency under 4-partition load",
          sourceLabel: "PROJECT-REPORTED",
        },
        {
          label: "Partitions",
          value: "4",
          unit: "logs",
          detail: "Independent append-only segments",
          sourceLabel: "BENCHMARK CONFIG",
        },
        {
          label: "TCP Clients",
          value: "4",
          unit: "concurrent",
          detail: "Parallel producer/consumer connections",
          sourceLabel: "BENCHMARK CONFIG",
        },
        {
          label: "Test Coverage",
          value: "72",
          unit: "tests",
          detail: "Unit & integration + sanitizer CI",
          sourceLabel: "VERIFIED SUITE",
        },
        {
          label: "Integrity",
          value: "CRC",
          unit: "checked",
          detail: "Crash-tail truncation on restart",
          sourceLabel: "STORAGE SPEC",
        },
      ],
      config: [
        { label: "Protocol", value: "Custom binary TCP" },
        { label: "Clients", value: "4 concurrent TCP clients" },
        { label: "Partitions", value: "4 independent append-only logs" },
        { label: "Operations", value: "Batched produce & ordered fetch" },
        { label: "CI Verification", value: "72 tests + sanitizer checks" },
        { label: "Status", value: "Local benchmark (project-reported)" },
      ],
      throughputSeries: [
        { label: "P0", value: 11850, note: "Illustrative partition share" },
        { label: "P1", value: 12120, note: "Illustrative partition share" },
        { label: "P2", value: 11980, note: "Illustrative partition share" },
        { label: "P3", value: 12057, note: "Illustrative partition share" },
      ],
    },
    codeSamples: [
      {
        title: "Binary Frame Header (C++20)",
        language: "cpp",
        caption: "Illustrative fixed-size frame header layout for length-prefixed TCP messaging.",
        code: `#include <cstdint>

enum class OpCode : std::uint8_t {
    Produce = 1,
    Fetch = 2,
    CommitOffset = 3,
    BatchProduce = 4,
};

struct FrameHeader {
    std::uint16_t magic = 0x5346;   // "SF"
    std::uint8_t  version = 1;
    OpCode        op = OpCode::Produce;
    std::uint32_t correlation_id = 0;
    std::uint32_t payload_length = 0;
};

static_assert(sizeof(FrameHeader) == 12, "Unexpected header padding");`,
      },
      {
        title: "Per-Partition Append Guard (C++20)",
        language: "cpp",
        caption: "Simplified partition append ensuring monotonic offsets and CRC integrity.",
        code: `struct AppendResult {
    std::uint64_t offset;
    std::uint32_t crc;
};

AppendResult Partition::append(std::span<const std::byte> payload) {
    std::scoped_lock lock(mu_);
    const std::uint64_t next_offset = end_offset_;
    const std::uint32_t checksum = compute_crc32(payload);

    segment_.write_record(next_offset, checksum, payload);
    index_.record_position(next_offset, segment_.last_byte_pos());
    end_offset_ = next_offset + 1;

    return {next_offset, checksum};
}`,
      },
    ],
    keyTakeaways: [
      "Explicit binary framing and CRC checks make storage corruption and partial reads debuggable.",
      "Per-partition locking gives predictable ordering without forcing global serialization.",
      "Running sanitizer checks in CI catches subtle lifetime and race issues before benchmarks mask them.",
    ],
  },
  {
    slug: "intocareer",
    index: "03",
    title: "IntoCareer",
    subtitle: "Full-Stack Career Management Platform",
    category: "FULL-STACK ENGINEERING / APPLIED AI",
    status: "SHIPPED · DOCKERIZED",
    featured: false,
    summary:
      "A full-stack job-search workspace combining Kanban application tracking, resume PDF/DOCX parsing, job-to-resume matching, explainable skill-gap analysis, and interview prep.",
    description:
      "IntoCareer brings scattered job-search workflows into a single workspace built with Next.js, TypeScript, FastAPI, SQLAlchemy, and Docker. Users can track applications across stages, parse PDF/DOCX resumes, inspect explainable skill-gap analysis against job descriptions, and prepare for interviews with an authenticated, test-backed API.",
    problem:
      "Managing applications across spreadsheets, documents, and unorganized notes makes it hard to evaluate resume fit, identify missing skills consistently, or track interview progress.",
    approach:
      "Built a clean separation between a typed Next.js frontend and a FastAPI/SQLAlchemy backend with authentication, structured parsing pipelines, explainable matching output, automated backend tests, and Docker Compose development.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "Authentication",
      "Docker",
      "Automated Tests",
    ],
    highlights: [
      "Kanban-style application tracking workspace across recruiting stages",
      "Resume PDF and DOCX parsing pipeline for structured skill extraction",
      "Job-to-resume matching with explainable skill-gap analysis",
      "Integrated interview preparation workspace",
      "FastAPI + SQLAlchemy backend services with authentication",
      "Automated tests and reproducible Docker-based development environment",
    ],
    challenges: [
      "Normalizing inconsistent PDF/DOCX layouts into clean structured candidate data",
      "Designing matching scores that explain why a skill matched or was flagged missing",
      "Keeping frontend state responsive while syncing application stage transitions reliably",
    ],
    githubUrl: "https://github.com/parthemp",
    liveUrl: null,
    architectureType: "intocareer",
    metrics: [
      {
        label: "Frontend",
        value: "Next.js",
        note: "TypeScript + Kanban workspace",
      },
      {
        label: "Backend",
        value: "FastAPI",
        note: "SQLAlchemy + auth + tests",
      },
      {
        label: "Runtime",
        value: "Docker",
        note: "Reproducible dev environment",
      },
    ],
    codeSamples: [
      {
        title: "Explainable Skill-Gap Schema (TypeScript)",
        language: "typescript",
        caption: "Typed API contract powering transparent job-to-resume matching.",
        code: `export interface SkillGapReport {
  roleTitle: string;
  matchedSkills: string[];
  missingSkills: string[];
  fitSummary: string;
  recommendations: {
    skill: string;
    priority: "high" | "medium" | "low";
    reason: string;
  }[];
}`,
      },
    ],
    keyTakeaways: [
      "Structured API contracts between FastAPI and Next.js eliminate fragile UI assumptions.",
      "Explainable matching output is far more actionable for users than a single opaque percentage.",
      "Containerized environments shorten onboarding and keep automated test runs consistent.",
    ],
  },
];

export const engineeringTabs: EngineeringTab[] = [
  {
    id: "systems",
    label: "Systems Design",
    eyebrow: "01 / ARCHITECTURE & BOUNDARIES",
    title: "Decomposing complexity into explicit contracts.",
    summary:
      "Good architecture minimizes accidental coupling. I start by clarifying ownership boundaries, data flow, failure modes, and what can remain simple before introducing distributed complexity.",
    concepts: [
      {
        title: "Component Responsibilities",
        description:
          "Separate protocol parsing, domain invariants, and persistence engines so each layer can be tested independently.",
      },
      {
        title: "Storage & Indexing",
        description:
          "Match the access pattern to the layout: append-only segment logs for sequential writes, B-trees/pgvector for indexed lookups.",
      },
      {
        title: "API Boundaries",
        description:
          "Enforce strict schemas at process edges (binary headers in C++, typed REST contracts in FastAPI/TypeScript).",
      },
      {
        title: "Simplicity vs. Scale",
        description:
          "Prefer a well-measured single-node or partitioned design over premature microservices with hidden operational costs.",
      },
    ],
    tradeoffs: [
      "Binary protocols reduce parsing cost but require explicit versioning and tooling.",
      "Denormalized indexes accelerate reads while increasing write amplification and recovery logic.",
      "Clear abstractions improve maintainability; excessive indirection obscures performance bottlenecks.",
    ],
    codeSample: {
      title: "Explicit Service Boundary (SQL / Schema)",
      language: "sql",
      caption: "Combining relational structure, full-text vectors, and embeddings cleanly in PostgreSQL.",
      code: `CREATE TABLE code_symbols (
    id            BIGSERIAL PRIMARY KEY,
    repo_id       TEXT NOT NULL,
    file_path     TEXT NOT NULL,
    symbol_name   TEXT NOT NULL,
    kind          TEXT NOT NULL,
    start_line    INT NOT NULL,
    end_line      INT NOT NULL,
    commit_sha    TEXT,
    tsv_content   TSVECTOR,
    embedding     VECTOR(768)
);

CREATE INDEX idx_symbols_fts ON code_symbols USING GIN (tsv_content);
CREATE INDEX idx_symbols_vec ON code_symbols USING hnsw (embedding vector_cosine_ops);`,
    },
  },
  {
    id: "retrieval",
    label: "Retrieval Architectures",
    eyebrow: "02 / HYBRID SEARCH & GRAPHRAG",
    title: "Grounded retrieval beats raw prompt stuffing.",
    summary:
      "Retrieval quality determines generation quality. Combining lexical precision, semantic recall, and graph context produces answers engineers can actually verify.",
    concepts: [
      {
        title: "Lexical / BM25 Search",
        description:
          "Excels at exact identifiers, error codes, config keys, and symbol names where dense embeddings often blur.",
      },
      {
        title: "Vector & Hybrid Search",
        description:
          "Dense embeddings capture conceptual phrasing; fusing both lists with RRF yields balanced top-k recall.",
      },
      {
        title: "Graph Context Expansion",
        description:
          "Following AST call edges and Git commit links pulls in the surrounding context a naive chunk splitter misses.",
      },
      {
        title: "Citation Verification",
        description:
          "Checking returned file paths, line spans, and commits against the source snapshot keeps answers auditable.",
      },
    ],
    tradeoffs: [
      "Graph expansion raises recall on architectural questions but can inflate prompt context if depth is uncapped.",
      "Cross-encoder reranking improves precision at the cost of extra inference latency.",
      "Local indexing preserves privacy and lowers latency while requiring careful resource tuning.",
    ],
    codeSample: {
      title: "Hybrid Retrieval Pipeline (Python)",
      language: "python",
      caption: "Conceptual orchestration fusing lexical, semantic, and graph candidates.",
      code: `def retrieve_context(query: str, repo_id: str, top_k: int = 8) -> list[Citation]:
    lexical_ids = search_fts(query, repo_id, limit=25)
    vector_ids = search_pgvector(embed(query), repo_id, limit=25)

    fused = reciprocal_rank_fusion(lexical_ids, vector_ids, k=60)
    seed_ids = [doc_id for doc_id, _ in fused[:6]]

    expanded = expand_graph_neighbors(seed_ids, relations={"CALLS", "MODIFIED_BY"})
    reranked = rerank_candidates(query, expanded)[:top_k]

    return verify_citations(reranked, repo_id)`,
    },
  },
  {
    id: "concurrency",
    label: "Concurrency & Reliability",
    eyebrow: "03 / SAFETY & CRASH RECOVERY",
    title: "Design invariants for when things crash.",
    summary:
      "Concurrent software fails in subtle interleavings. Reliable systems define clear ownership, minimize shared mutable state, verify checksums, and test under sanitizers.",
    concepts: [
      {
        title: "Partitioned Ownership",
        description:
          "Sharding state by partition eliminates global lock bottlenecks while keeping ordering deterministic per shard.",
      },
      {
        title: "Synchronization Discipline",
        description:
          "Keep critical sections short, avoid nested locks across layers, and prefer scoped RAII locks or atomics.",
      },
      {
        title: "Crash-Tail Recovery",
        description:
          "Checksums let startup replay detect torn writes and safely truncate logs to the last verified offset.",
      },
      {
        title: "Sanitizer-Backed Testing",
        description:
          "Pairing unit/integration suites with AddressSanitizer and ThreadSanitizer catches UB and data races early.",
      },
    ],
    tradeoffs: [
      "Fsync on every write maximizes durability but dramatically reduces raw append throughput.",
      "Coarser locks simplify reasoning; finer locks improve parallelism at higher bug surface area.",
      "Retaining checksums adds a few bytes per record in exchange for deterministic corruption detection.",
    ],
    codeSample: {
      title: "CRC-Checked Tail Recovery (C++20)",
      language: "cpp",
      caption: "Conceptual replay loop stopping cleanly at the first incomplete trailing write.",
      code: `std::uint64_t recover_segment(SegmentFile& file) {
    std::uint64_t valid_pos = 0;
    std::uint64_t last_offset = 0;

    while (auto rec = file.read_next_record()) {
        if (rec->payload.size() < rec->declared_length) {
            break; // Torn write at tail
        }
        if (compute_crc32(rec->payload) != rec->crc) {
            break; // Corrupted record
        }
        valid_pos = file.cursor();
        last_offset = rec->offset;
    }

    if (valid_pos < file.size()) {
        file.truncate(valid_pos);
    }
    return last_offset;
}`,
    },
  },
];
