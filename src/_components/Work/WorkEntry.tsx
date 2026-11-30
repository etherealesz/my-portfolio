import { Project } from "../../_models/ProjectModel";
import { padIndex } from "../../_utils/format";
import { WorkDetail } from "./WorkDetail";

interface WorkEntryProps {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}

export function WorkEntry({ project, index, open, onToggle }: WorkEntryProps) {
  return (
    <li className="reveal border-b border-line">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-6 text-left sm:grid-cols-[3rem_1fr_auto_1.5rem] sm:gap-x-6 md:py-7"
      >
        <span
          className={`font-mono text-xs transition ${open ? "text-accent" : "text-subtle"}`}
        >
          {padIndex(index)}
        </span>
        <span
          className={`serif text-3xl leading-none transition duration-300 group-hover:translate-x-1 sm:text-4xl md:text-5xl ${open ? "italic text-accent" : ""}`}
        >
          {project.title}
        </span>
        <span className="label hidden text-right sm:block">
          {project.kind}
          {project.context && (
            <span className="text-subtle"> · {project.context}</span>
          )}
        </span>
        <span
          className={`font-mono text-lg text-subtle transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`}
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <WorkDetail project={project} focusable={open} />
        </div>
      </div>
    </li>
  );
}
