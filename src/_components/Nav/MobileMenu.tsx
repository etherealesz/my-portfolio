import { PROFILE } from "../../_constants/profile";
import { SECTIONS } from "../../_constants/sections";
import { padIndex } from "../../_utils/format";

export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      className="border-t border-line bg-bg md:hidden"
      aria-label="Mobile sections"
    >
      <div className="page py-2">
        {SECTIONS.map((section, i) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={onNavigate}
            className="flex items-baseline justify-between border-b border-line py-4 last:border-0"
          >
            <span className="serif text-3xl">{section.label}</span>
            <span className="label">{padIndex(i)}</span>
          </a>
        ))}
        <a
          href={PROFILE.cv}
          download={PROFILE.cvName}
          className="label block py-4 text-fg"
        >
          Download CV ↓
        </a>
      </div>
    </nav>
  );
}
