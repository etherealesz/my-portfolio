export type Rgb = [number, number, number];

export interface Ping {
  x: number;
  y: number;
  startedAt: number;
}

export interface FieldColors {
  base: Rgb;
  lit: Rgb;
}

export interface FieldFrame {
  width: number;
  height: number;
  dots: Float32Array;
  pings: Ping[];
  pointerX: number;
  pointerY: number;
  colors: FieldColors;
  now: number;
  ripple: boolean;
}
