import { Fragment, useRef } from "react";
import { LETTER_DURATION_MS, PERIOD_POP_MS } from "../../_constants/intro";
import { PROFILE } from "../../_constants/profile";
import { periodDelayMs, splitIntroLetters } from "../../_utils/intro";
import { SignalField } from "./SignalField";

const WORDS = splitIntroLetters([
  { text: PROFILE.firstName, italic: false },
  { text: PROFILE.lastName, italic: true },
]);
const PERIOD_DELAY_MS = periodDelayMs(WORDS.flat().length);

export function HeroName() {
  const periodRef = useRef<HTMLSpanElement>(null);

  return (
    <div className="relative">
      <SignalField originRef={periodRef} introDelayMs={PERIOD_DELAY_MS} />
      <h1
        aria-label={PROFILE.name}
        className="serif relative py-12 text-[clamp(3.6rem,11.2vw,10.5rem)] leading-[0.88] md:py-16"
      >
        {WORDS.map((letters, wordIndex) => {
          const isLast = wordIndex === WORDS.length - 1;
          return (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <span aria-hidden="true" className="whitespace-nowrap">
                {letters.map((letter, i) => (
                  <span
                    key={i}
                    className={`inline-block animate-rise ${letter.italic ? "italic" : ""}`}
                    style={{
                      animationDelay: `${letter.delayMs}ms`,
                      animationDuration: `${LETTER_DURATION_MS}ms`,
                    }}
                  >
                    {letter.char}
                  </span>
                ))}
                {isLast && (
                  <span
                    ref={periodRef}
                    className="inline-block origin-[50%_80%] animate-pop text-accent"
                    style={{
                      animationDelay: `${PERIOD_DELAY_MS}ms`,
                      animationDuration: `${PERIOD_POP_MS}ms`,
                    }}
                  >
                    .
                  </span>
                )}
              </span>
            </Fragment>
          );
        })}
      </h1>
    </div>
  );
}
