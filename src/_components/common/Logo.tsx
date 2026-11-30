import { LOGO_CELL, LOGO_DOT, LOGO_GLYPHS } from "../../_constants/logo";
import { buildLogoCells, logoSize } from "../../_utils/logo";

const CELLS = buildLogoCells(LOGO_GLYPHS);
const { cols, rows } = logoSize(LOGO_GLYPHS);
const WIDTH = (cols + 1) * LOGO_CELL;
const HEIGHT = rows * LOGO_CELL;

export function Logo() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="h-[18px] w-auto"
      aria-hidden="true"
    >
      {CELLS.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={LOGO_DOT}
          height={LOGO_DOT}
          rx="0.6"
          className={cell.on ? "fill-fg" : "fill-line"}
        />
      ))}
      <rect
        x={cols * LOGO_CELL}
        y={(rows - 1) * LOGO_CELL}
        width={LOGO_DOT}
        height={LOGO_DOT}
        rx="0.6"
        className="fill-accent"
      />
    </svg>
  );
}
