import { Fragment } from "react";
import { PROFILE } from "../../_constants/profile";
import { useClock } from "../../_hooks/useClock";

export function HeroMeta() {
  const { time } = useClock(PROFILE.timeZone);

  return (
    <div className="reveal grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line py-4 sm:grid-cols-3">
      <span className="label text-fg">
        {PROFILE.roles.map((role, i) => (
          <Fragment key={role}>
            <span className="whitespace-nowrap">
              {role}
              {i < PROFILE.roles.length - 1 && (
                <span className="pl-1.5 text-accent">/</span>
              )}
            </span>{" "}
          </Fragment>
        ))}
      </span>
      <span className="label hidden text-center sm:block">
        {PROFILE.coordinates}
      </span>
      <span className="label whitespace-nowrap text-right">
        {PROFILE.city} · {PROFILE.tzLabel} {time}
      </span>
    </div>
  );
}
