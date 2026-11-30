import { Fragment } from "react";

interface SkillRowProps {
  title: string;
  items: string[];
}

export function SkillRow({ title, items }: SkillRowProps) {
  return (
    <div className="reveal grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <dt className="label pt-1.5">{title}</dt>
      <dd className="text-lg leading-relaxed md:text-xl">
        {items.map((item, i) => (
          <Fragment key={item}>
            <span className="whitespace-nowrap">
              {item}
              {i < items.length - 1 && (
                <span className="pl-2 text-subtle">/</span>
              )}
            </span>{" "}
          </Fragment>
        ))}
      </dd>
    </div>
  );
}
