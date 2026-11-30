import { ReactNode } from "react";
import { SectionId } from "../../_models/SectionModel";

interface SectionProps {
  id: SectionId;
  index: string;
  title: string;
  caption?: string;
  children: ReactNode;
}

export function Section({ id, index, title, caption, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line">
      <div className="page grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-16">
        <header className="reveal lg:sticky lg:top-24 lg:self-start">
          <p className="label">
            <span className="text-accent">{index}</span> — {id}
          </p>
          <h2 className="serif mt-4 text-5xl leading-none md:text-6xl">
            {title}
          </h2>
          {caption && (
            <p className="mt-5 max-w-[17rem] text-sm leading-relaxed text-muted">
              {caption}
            </p>
          )}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
