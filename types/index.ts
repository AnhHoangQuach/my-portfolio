export interface Profile {
  name: string
  firstName: string
  lastName: string
  role: string
  /** Hero headline — the one-line thesis of the site. */
  headline: string
  tagline: string
  bio: string
  email: string
  location: string
  avatarUrl?: string
  resumeUrl: string
  yearsOfExperience: number
  companyCount: number
  certificationCount: number
  languageProficiency: string
  /** Rendered in the footer strip, e.g. "HUST, Software Engineering". */
  education: string
  /** Rendered next to `education`, e.g. "Professional Scrum Master I · JLPT N3". */
  credentials: string
}

/** A stat printed under the hero pipeline diagram. */
export interface Stat {
  value: string
  label: string
}

/** One project under an employer, as the CV lists it. */
export interface ExperienceProject {
  name: string
  url?: string
  techStack: string[]
  points: string[]
}

export interface Experience {
  company: string
  role: string
  period: string
  /** One-line framing of what the company/product was. */
  note: string
  /** In CV order; every bullet and technology the CV prints. */
  projects: ExperienceProject[]
}

/** A box in a case-study architecture flow. */
export interface ArchitectureNode {
  name: string
  sub: string
}

export interface Project {
  /** URL segment under /work — the project's own indexable page. */
  slug: string
  /** Uppercase kicker, e.g. "GLORY SOFTWARE · CASH HANDLING". */
  tag: string
  title: string
  /** Mono meta line, e.g. "NestJS · Kafka · MQTT · PostgreSQL". */
  meta: string
  /** ~155 chars, used verbatim as the project page's meta description. */
  summary: string
  /** Employer the work was done for; matches `Experience.company`. */
  company: string
  /** Title held on this project; matches the corresponding `Experience.role`. */
  role: string
  period: string
  problem: string
  solution: string
  nodes: ArchitectureNode[]
  techStack: string[]
  impact: Stat[]
  liveUrl?: string
  githubUrl?: string
}

export interface ExpertiseArea {
  /** Two-digit index, e.g. "01". */
  n: string
  /** Icon key for the area (not rendered by the world panels today). */
  icon: 'ai' | 'backend' | 'frontend' | 'data' | 'cloud' | 'architecture' | 'testing'
  title: string
  note: string
  items: string[]
}
