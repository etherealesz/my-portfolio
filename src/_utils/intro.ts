import {
  INTRO_START_MS,
  LETTER_DURATION_MS,
  LETTER_STAGGER_MS,
  PERIOD_GLYPH_Y,
} from "../_constants/intro";

export interface IntroLetter {
  char: string;
  italic: boolean;
  delayMs: number;
}

export const splitIntroLetters = (
  words: { text: string; italic: boolean }[]
) => {
  let index = 0;
  return words.map((word) =>
    [...word.text].map<IntroLetter>((char) => ({
      char,
      italic: word.italic,
      delayMs: INTRO_START_MS + index++ * LETTER_STAGGER_MS,
    }))
  );
};

export const periodDelayMs = (letterCount: number) =>
  INTRO_START_MS + letterCount * LETTER_STAGGER_MS + LETTER_DURATION_MS / 2;

export const glyphOrigin = (glyph: Element, container: Element) => {
  const g = glyph.getBoundingClientRect();
  const c = container.getBoundingClientRect();
  return {
    x: g.left + g.width / 2 - c.left,
    y: g.top + g.height * PERIOD_GLYPH_Y - c.top,
  };
};
