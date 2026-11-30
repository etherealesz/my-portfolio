import { useEffect, useState } from "react";

const TICK_MS = 10_000;

const readClock = (timeZone: string) => {
  const now = new Date();
  return {
    time: new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    }).format(now),
    day: new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone }).format(
      now
    ),
  };
};

export function useClock(timeZone: string) {
  const [clock, setClock] = useState(() => readClock(timeZone));

  useEffect(() => {
    const id = setInterval(() => setClock(readClock(timeZone)), TICK_MS);
    return () => clearInterval(id);
  }, [timeZone]);

  return clock;
}
