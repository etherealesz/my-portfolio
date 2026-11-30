import { Rgb } from "../_models/SignalFieldModel";

export const readCssRgb = (name: string): Rgb => {
  const [r, g, b] = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
    .split(/\s+/)
    .map(Number);
  return [r, g, b];
};
