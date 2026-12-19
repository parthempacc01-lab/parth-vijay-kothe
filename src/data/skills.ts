import type { SkillCategory } from "@/types";

/**
 * Centralized technical stack configuration.
 * Keep this aligned with technologies you can actively discuss and build with.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & query languages",
    items: ["C++ (C++20)", "Python", "TypeScript", "JavaScript", "SQL", "Java"],
  },
  {
    id: "systems",
    title: "Systems & Infrastructure",
    subtitle: "Networking, storage, and delivery tooling",
    items: [
      "TCP/IP & Binary Protocols",
      "Concurrency & Synchronization",
      "Append-Only Storage",
      "Linux Fundamentals",
      "Docker",
      "Git & GitHub Actions",
      "CI/CD & Sanitizers",
    ],
  },
  {
    id: "ai",
    title: "AI & Retrieval",
    subtitle: "Code intelligence and grounded search",
    items: [
      "RAG & GraphRAG",
      "AST Parsing (Tree-sitter)",
      "Hybrid Retrieval",
      "Vector Search",
      "Reranking",
      "Ollama (Local LLMs)",
      "Applied ML",
    ],
  },
  {
    id: "web",
    title: "Web & APIs",
    subtitle: "Full-stack interfaces and backend services",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "SQLAlchemy",
      "REST APIs",
      "Tailwind CSS",
      "Node.js",
    ],
  },
  {
    id: "databases",
    title: "Databases & Fundamentals",
    subtitle: "Persistence, indexing, and CS core",
    items: [
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "Redis",
      "Database Indexing",
      "DBMS Fundamentals",
      "Operating Systems",
    ],
  },
];
