/**
 * Typed access to `profile.json`, the single source of truth for every résumé
 * fact on the site (and, as a copy, for the GitHub profile README). To update
 * the portfolio after a résumé change, edit `profile.json` only.
 */
import data from "./profile.json";

export type ExperienceProjectData = {
  /** Also the key that links an Experience chip to its Projects card. */
  name: string;
  /** README only: a longer name, e.g. "Fastays.com". */
  displayName?: string;
  /** README only. */
  emoji?: string;
  /** Full project title, shown under the project chip. */
  title?: string;
  period?: string;
  current?: boolean;
  /** An extra responsibility on this project, shown as a note under the title. */
  assignment?: string;
  /** Engineering-focus chips on the portfolio. */
  focus: string[];
  /** Tags shown in the GitHub README. */
  readmeTags?: string[];
  bullets: string[];
};

export type ExperienceData = {
  company: string;
  role: string;
  location?: string;
  workMode?: string;
  /** README only. */
  emoji?: string;
  period: string;
  /** Newest first. */
  projects: ExperienceProjectData[];
};

export type ProjectCardData = {
  name: string;
  tagline: string;
  role: string;
  status?: "Completed" | "Currently Working On";
  progress?: boolean;
  description: string;
  tech: string[];
  challenge: string;
  solution: string;
  outcome: string;
  metric?: string;
};

export type Profile = {
  updated: string;
  name: string;
  headline: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  yearsOfExperience: string;
  summary: string;
  summaryFirstPerson: string;
  experience: ExperienceData[];
  personalProjects: {
    name: string;
    title: string;
    kind: string;
    period: string;
    tech: string[];
    bullets: string[];
  }[];
  learningProjects: { name: string; title: string; kind: string; description: string; note: string }[];
  /** Self-driven learning only: no professional or client experience is claimed. */
  learning: string[];
  skills: { group: string; items: string[] }[];
  certifications: { name: string; issuer: string; year: string }[];
  education: { degree: string; field: string; institution: string; score: string; period: string }[];
  site: {
    roles: string[];
    roleLine: string;
    tagline: string;
    focus: string[];
    status: string;
    openTo: string;
    meta: { title: string; description: string };
    /** GitHub profile README only (read by its generator script). */
    readme: {
      bannerDesc: string;
      typingLines: string[];
      building: string;
      role: string;
      stack: string;
      company: string;
      lead: string;
      focus: string;
      speciality: string;
      status: string;
      tech: { title: string; items: string[] }[];
    };
    projectCards: ProjectCardData[];
  };
};

export const profile: Profile = data as Profile;
