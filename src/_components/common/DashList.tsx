interface DashListProps {
  items: string[];
  className?: string;
}

export function DashList({ items, className = "" }: DashListProps) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1.25rem_1fr] leading-relaxed">
          <span className="font-mono text-xs leading-[1.7] text-accent">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
