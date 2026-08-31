export type ProcessSection = {
  title: string;
  summary: string;
  bullets: string[];
};

export type Outcome = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  tools: string[];
  coverImage: string;
  backgroundLead?: string;
  challenge: string;
  context: string;
  contributionLead?: string;
  contributionBody?: string;
  focus?: string[];
  constraints: string[];
  processSections: ProcessSection[];
  outcomes: Outcome[];
  reflection: string;
  featured?: boolean;
};
