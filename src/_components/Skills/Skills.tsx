import { LANGUAGES } from "../../_constants/experience";
import { SKILL_GROUPS } from "../../_constants/skills";
import { Section } from "../common/Section";
import { EducationCard } from "./EducationCard";
import { SkillRow } from "./SkillRow";

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      title="Skills & study"
      caption="What I reach for on the job, and where I learned it."
    >
      <dl className="border-t border-line">
        {SKILL_GROUPS.map((group) => (
          <SkillRow
            key={group.title}
            title={group.title}
            items={group.skills}
          />
        ))}
        <SkillRow title="Spoken" items={LANGUAGES} />
      </dl>
      <EducationCard />
    </Section>
  );
}
