import { NavSection, SectionId } from "../_models/SectionModel";

export const SECTIONS: NavSection[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const SECTION_IDS: SectionId[] = SECTIONS.map((section) => section.id);
