export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
  configured: boolean;
}

export interface Profile {
  name: string;
  wordmark: string;
  role: string;
  headline: string;
  positioning: string;
  supportingDescription: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string | null;
  resumeUrl: string;
  heroMetadata: string;
  heroTechLine: string;
  education: {
    institution: string;
    degree: string;
    period: string;
    cgpa: string;
    coursework: string[];
  };
  aboutParagraphs: string[];
  principles: string[];
  codingProfiles: CodingProfile[];
}

export interface CodingProfile {
  platform: string;
  metricLabel: string;
  value: string;
  url: string | null;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CodeSample {
  title: string;
  language: string;
  caption?: string;
  code: string;
}

export interface DeepDiveSubsection {
  index: string;
  title: string;
  summary: string;
  points: string[];
}

export interface BenchmarkMetric {
  label: string;
  value: string;
  unit?: string;
  detail: string;
  sourceLabel: string;
}

export interface BenchmarkConfigItem {
  label: string;
  value: string;
}

export interface ThroughputPoint {
  label: string;
  value: number;
  note: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  featured: boolean;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  stack: string[];
  highlights: string[];
  challenges: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  architectureType: "devgraph" | "streamforge" | "intocareer";
  metrics: {
    label: string;
    value: string;
    note: string;
  }[];
  deepDive?: DeepDiveSubsection[];
  neuroSearchLayers?: {
    stage: string;
    detail: string;
  }[];
  benchmark?: {
    disclaimer: string;
    metrics: BenchmarkMetric[];
    config: BenchmarkConfigItem[];
    throughputSeries: ThroughputPoint[];
  };
  codeSamples: CodeSample[];
  keyTakeaways: string[];
}

export interface EngineeringTab {
  id: "systems" | "retrieval" | "concurrency";
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  concepts: {
    title: string;
    description: string;
  }[];
  tradeoffs: string[];
  codeSample: CodeSample;
}
