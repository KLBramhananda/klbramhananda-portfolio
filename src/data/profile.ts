/**
 * Typed access to `profile.json`, the single source of truth for every résumé
 * fact on the site (and, as a copy, for the GitHub profile README). To update
 * the portfolio after a résumé change, edit `profile.json` only.
 */
import data from "./profile.json";

export type ExperienceProjectData = {
  name: string;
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
    readme: {
      bannerDesc: string;
      typingLines: string[];
      lead: string;
      speciality: string;
      status: string;
    };
    projectCards: ProjectCardData[];
  };
};

export const profile: Profile = data as Profile;
