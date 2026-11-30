import { Project } from "../../_models/ProjectModel";
import { DashList } from "../common/DashList";
import { StackLine } from "../common/StackLine";

interface WorkDetailProps {
  project: Project;
  focusable: boolean;
}

export function WorkDetail({ project, focusable }: WorkDetailProps) {
  const tabIndex = focusable ? 0 : -1;
  const showcase = project.internal ? null : project;

  return (
    <div
      className={`grid gap-8 pb-10 sm:pl-[4.5rem] ${showcase ? "md:grid-cols-[1.25fr_1fr]" : ""}`}
    >
      {showcase && (
        <a
          href={showcase.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabIndex}
          className="group/img block overflow-hidden border border-line bg-surface"
        >
          <img
            src={showcase.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover/img:scale-[1.02]"
          />
        </a>
      )}

      <div className={`flex flex-col ${showcase ? "max-w-lg" : "max-w-2xl"}`}>
        <p className="label sm:hidden">{project.kind}</p>
        <p className="mt-2 leading-relaxed text-muted sm:mt-0">
          {project.description}
        </p>
        {project.responsibilities && (
          <DashList items={project.responsibilities} className="mt-5" />
        )}
        {project.metric && (
          <p className="serif mt-6 border-l border-accent pl-4 text-2xl italic leading-snug">
            {project.metric}
          </p>
        )}
        <StackLine stack={project.stack} />
        <div className="mt-auto pt-8">
          {showcase ? (
            <a
              href={showcase.link}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={tabIndex}
              className="ulink text-accent"
            >
              {showcase.linkText} ↗
            </a>
          ) : (
            <span className="label">Internal product · no public link</span>
          )}
        </div>
      </div>
    </div>
  );
}
