import { useState } from "react";
import { PROJECTS } from "../../_constants/projects";
import { Section } from "../common/Section";
import { WorkEntry } from "./WorkEntry";

export function Work() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section
      id="work"
      index="01"
      title="Selected work"
      caption={`${PROJECTS.length} projects, from production platforms at work to things built at university. Open one to read more.`}
    >
      <ol className="border-t border-line">
        {PROJECTS.map((project, i) => (
          <WorkEntry
            key={project.title}
            project={project}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </ol>
    </Section>
  );
}
