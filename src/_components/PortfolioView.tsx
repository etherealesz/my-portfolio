import { SECTION_IDS } from "../_constants/sections";
import { useActiveSection } from "../_hooks/useActiveSection";
import { useReveal } from "../_hooks/useReveal";
import { useTheme } from "../_hooks/useTheme";
import { Contact } from "./Contact/Contact";
import { Experience } from "./Experience/Experience";
import { Hero } from "./Hero/Hero";
import { Nav } from "./Nav/Nav";
import { Skills } from "./Skills/Skills";
import { Work } from "./Work/Work";

export function PortfolioView() {
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(SECTION_IDS);
  useReveal();

  return (
    <>
      <Nav active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
