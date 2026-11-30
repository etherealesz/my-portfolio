import { PROFILE } from "../../_constants/profile";

export function HeroCurrent() {
  return (
    <div className="reveal flex flex-col py-8 md:col-span-4 md:pl-8">
      <p className="label">Currently</p>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {PROFILE.current.map((item) => (
          <li
            key={item.role}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <span>
              <span className="block">{item.role}</span>
              <span className="text-sm text-muted">{item.org}</span>
            </span>
            <span className="label shrink-0">since {item.since}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        <a href="#work" className="ulink text-accent">
          Selected work ↓
        </a>
        <a href={PROFILE.cv} download={PROFILE.cvName} className="ulink">
          Download CV
        </a>
      </div>

      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-10">
        {PROFILE.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="label ulink transition hover:text-fg"
          >
            {social.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
