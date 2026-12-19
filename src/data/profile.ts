import type { Profile } from "@/types";

/**
 * Centralized personal profile configuration.
 * Update LinkedIn URL, coding profile links, and resume path here.
 */
export const profile: Profile = {
  name: "Parth Vijay Kothe",
  wordmark: "PK.",
  role: "Computer Science Undergraduate",
  headline: "Engineering systems. Building intelligent software.",
  positioning:
    "Building intelligent software, reliable systems, and tools that solve real engineering problems.",
  supportingDescription:
    "I'm Parth, a Computer Science undergraduate at IIIT Agartala focused on software engineering, systems development, and applied AI. I enjoy understanding how technology works beneath the surface, designing reliable architectures, and turning complex problems into practical software.",
  availability: "OPEN TO SOFTWARE ENGINEERING & AI/ML OPPORTUNITIES",
  location: "Nagpur, Maharashtra, India",
  email: "parthkothe71@gmail.com",
  phone: "+91-8731941445",
  github: "https://github.com/parthemp",
  // TODO: Replace null with your LinkedIn URL, e.g. "https://linkedin.com/in/your-handle"
  linkedin: null,
  resumeUrl: "/resume.pdf",
  heroMetadata: "PORTFOLIO / SOFTWARE ENGINEERING / 2026",
  heroTechLine: "C++ · Python · TypeScript · Systems · AI/ML",
  education: {
    institution: "Indian Institute of Information Technology (IIIT) Agartala",
    degree: "B.Tech, Computer Science and Engineering",
    period: "2024 – 2028",
    cgpa: "7.6 / 10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Computer Organization",
    ],
  },
  aboutParagraphs: [
    "I'm a B.Tech Computer Science and Engineering student at IIIT Agartala who prefers learning by building systems end-to-end. Whether it is parsing ASTs and Git history for grounded code intelligence or writing a binary TCP protocol in C++20, I like working close to the mechanics that make software dependable.",
    "My focus sits at the intersection of software architecture, backend systems, and applied AI. I care about clean boundaries, testable invariants, clear trade-offs, and writing code that another engineer can read and reason about quickly.",
  ],
  principles: ["UNDERSTAND", "DESIGN", "IMPLEMENT", "TEST", "IMPROVE"],
  codingProfiles: [
    {
      platform: "LeetCode",
      metricLabel: "Problems Solved",
      value: "200+",
      url: null,
      note: "Self-reported DSA practice",
    },
    {
      platform: "CodeChef",
      metricLabel: "Current Rating",
      value: "1,319",
      url: null,
      note: "Self-reported rating",
    },
    {
      platform: "Codeforces",
      metricLabel: "Current Rating",
      value: "1,200",
      url: null,
      note: "Self-reported rating",
    },
  ],
};
