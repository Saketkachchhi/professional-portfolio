export type ProjectTrack =
  | "Healthcare"
  | "Supply Chain & Logistics"
  | "FinTech & Retail"
  | "Sports & EdTech";

export const PROJECT_TRACKS: ProjectTrack[] = [
  "Healthcare",
  "Supply Chain & Logistics",
  "FinTech & Retail",
  "Sports & EdTech",
];

export interface Project {
  slug: string;
  title: string;
  track: ProjectTrack;
  techStack: string[];
  summary: string;
  coverImage?: string;
  githubUrl?: string;
  content: string;
}
