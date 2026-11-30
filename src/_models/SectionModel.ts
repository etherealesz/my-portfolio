export type SectionId = "work" | "experience" | "skills" | "contact";

export interface NavSection {
  id: SectionId;
  label: string;
}
