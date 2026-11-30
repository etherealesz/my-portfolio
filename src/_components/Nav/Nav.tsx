import { useState } from "react";
import { PROFILE } from "../../_constants/profile";
import { SECTIONS } from "../../_constants/sections";
import { Theme } from "../../_hooks/useTheme";
import { SectionId } from "../../_models/SectionModel";
import { padIndex } from "../../_utils/format";
import { Logo } from "../common/Logo";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

interface NavProps {
  active: SectionId | null;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Nav({ active, theme, onToggleTheme }: NavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="page flex h-14 items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label={`${PROFILE.name}, back to top`}
        >
          <Logo />
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Sections"
        >
          {SECTIONS.map((section, i) => {
            const isActive = active === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`label flex items-baseline gap-1.5 transition hover:text-fg ${isActive ? "text-fg" : ""}`}
              >
                <span className={isActive ? "text-accent" : "text-subtle"}>
                  {padIndex(i)}
                </span>
                {section.label}
              </a>
            );
          })}
          <span className="h-4 w-px bg-line" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={PROFILE.cv}
            download={PROFILE.cvName}
            className="label text-fg transition hover:text-accent"
          >
            CV ↓
          </a>
        </nav>

        <div className="flex items-center gap-5 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="label text-fg"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
