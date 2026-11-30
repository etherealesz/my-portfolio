import { PROFILE } from "../../_constants/profile";
import { useClock } from "../../_hooks/useClock";
import { toTelHref } from "../../_utils/format";

export function ContactLinks() {
  const { time, day } = useClock(PROFILE.timeZone);

  return (
    <div className="reveal grid gap-10 py-10 sm:grid-cols-3">
      <div>
        <p className="label">Elsewhere</p>
        <ul className="mt-4 space-y-2">
          {PROFILE.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink"
              >
                {social.label}{" "}
                <span className="text-subtle">@{social.handle}</span> ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="label">Phone</p>
        <a href={toTelHref(PROFILE.phone)} className="ulink mt-4 inline-block">
          {PROFILE.phone}
        </a>
      </div>
      <div>
        <p className="label">Based in</p>
        <p className="mt-4">{PROFILE.location}</p>
        <p className="mt-1 text-sm text-muted">
          {day}, {time} {PROFILE.tzLabel}
        </p>
      </div>
    </div>
  );
}
