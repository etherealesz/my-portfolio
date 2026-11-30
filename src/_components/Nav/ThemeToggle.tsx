import { Theme } from "../../_hooks/useTheme";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === "dark" ? "Light" : "Dark";
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${next.toLowerCase()} theme`}
      className="label transition hover:text-fg"
    >
      {next}
    </button>
  );
}
