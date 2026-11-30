import { LOGO_CELL, LOGO_GLYPH_GAP } from "../_constants/logo";

export interface LogoCell {
  x: number;
  y: number;
  on: boolean;
}

export const buildLogoCells = (glyphs: string[][]) => {
  const cells: LogoCell[] = [];
  glyphs.forEach((rows, glyphIndex) => {
    const glyphWidth = rows[0].length + LOGO_GLYPH_GAP;
    const offset = glyphIndex * glyphWidth;
    rows.forEach((row, y) => {
      [...row].forEach((bit, x) => {
        cells.push({
          x: (offset + x) * LOGO_CELL,
          y: y * LOGO_CELL,
          on: bit === "1",
        });
      });
    });
  });
  return cells;
};

export const logoSize = (glyphs: string[][]) => {
  const cols = glyphs.reduce(
    (total, rows) => total + rows[0].length + LOGO_GLYPH_GAP,
    0
  );
  return { cols, rows: glyphs[0].length };
};
