import { EDUCATION } from "../../_constants/experience";

export function EducationCard() {
  return (
    <div className="reveal mt-16 grid gap-8 border-y border-line py-10 sm:grid-cols-[1fr_auto] sm:items-end">
      <div>
        <p className="label">Education</p>
        <p className="serif mt-4 text-3xl md:text-4xl">{EDUCATION.school}</p>
        <p className="mt-2 text-muted">
          {EDUCATION.degree} · {EDUCATION.period}
        </p>
      </div>
      <div className="sm:text-right">
        <p className="serif text-7xl leading-none md:text-8xl">
          {EDUCATION.gpa}
          <span className="text-accent">.</span>
        </p>
        <p className="label mt-2">GPA out of {EDUCATION.gpaMax}</p>
      </div>
    </div>
  );
}
