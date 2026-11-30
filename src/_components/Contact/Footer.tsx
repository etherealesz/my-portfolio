import { PROFILE } from "../../_constants/profile";

export function Footer() {
  return (
    <footer className="grid gap-2 border-t border-line pt-6 font-mono text-[11px] text-subtle sm:grid-cols-[1fr_auto_auto] sm:gap-8">
      <span>
        © {new Date().getFullYear()} {PROFILE.name}
      </span>
      <span>Set in Newsreader, Geist & JetBrains Mono</span>
      <a href="#top" className="transition hover:text-fg">
        Back to top ↑
      </a>
    </footer>
  );
}
