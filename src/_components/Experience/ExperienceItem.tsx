import { Job } from "../../_models/ExperienceModel";
import { DashList } from "../common/DashList";
import { StackLine } from "../common/StackLine";

export function ExperienceItem({ job }: { job: Job }) {
  return (
    <li className="reveal border-b border-line py-10 first:pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="serif text-3xl leading-tight md:text-4xl">{job.role}</h3>
        <p className="label shrink-0">
          {job.period}
          {job.current && <span className="ml-2 text-accent">●</span>}
        </p>
      </div>
      <p className="mt-2 text-muted">
        {job.org}
        {job.orgNote && <span className="text-subtle"> ({job.orgNote})</span>}
      </p>
      <DashList items={job.points} className="mt-6 max-w-3xl text-muted" />
      <StackLine stack={job.stack} />
    </li>
  );
}
