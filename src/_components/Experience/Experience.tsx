import { EXPERIENCE } from "../../_constants/experience";
import { Section } from "../common/Section";
import { ExperienceItem } from "./ExperienceItem";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      caption="Shipping production software while teaching at university."
    >
      <ol className="border-t border-line">
        {EXPERIENCE.map((job) => (
          <ExperienceItem key={`${job.org}-${job.role}`} job={job} />
        ))}
      </ol>
    </Section>
  );
}
