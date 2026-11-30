import {
  BASE_DOT_SIZE,
  LIT_DOT_GROWTH,
  MAX_PINGS,
  MIN_LIT_ALPHA,
  PING_BAND,
  PING_LIFE_MS,
  PING_RADIUS,
  POINTER_RADIUS,
  POINTER_STRENGTH,
  TWINKLE_RADIUS,
} from "../_constants/signalField";
import { FieldFrame, Ping } from "../_models/SignalFieldModel";

export const buildGrid = (width: number, height: number, gap: number) => {
  const cols = Math.max(Math.floor(width / gap), 0);
  const rows = Math.max(Math.floor(height / gap), 0);
  const offsetX = (width - (cols - 1) * gap) / 2;
  const offsetY = (height - (rows - 1) * gap) / 2;
  const dots = new Float32Array(cols * rows * 2);
  let n = 0;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      dots[n++] = offsetX + col * gap;
      dots[n++] = offsetY + row * gap;
    }
  }
  return dots;
};

export const addPingAt = (
  pings: Ping[],
  x: number,
  y: number,
  startedAt: number,
  limit = MAX_PINGS
): Ping[] => [...pings, { x, y, startedAt }].slice(-limit);

export const addRandomPing = (
  pings: Ping[],
  dots: Float32Array,
  now: number,
  limit = MAX_PINGS
): Ping[] => {
  if (!dots.length) return pings;
  const i = Math.floor(Math.random() * (dots.length / 2)) * 2;
  return addPingAt(pings, dots[i], dots[i + 1], now, limit);
};

export const dropExpiredPings = (pings: Ping[], now: number) =>
  pings.filter((ping) => now - ping.startedAt < PING_LIFE_MS);

const rippleIntensity = (distance: number, age: number) => {
  if (distance < 1 && age < 0.2) return 1;
  const band = 1 - Math.abs(distance - age * PING_RADIUS) / PING_BAND;
  return band > 0 ? band * (1 - age) : 0;
};

const twinkleIntensity = (distance: number, age: number) => {
  if (distance >= TWINKLE_RADIUS) return 0;
  return Math.sin(age * Math.PI) * (1 - distance / TWINKLE_RADIUS);
};

const pingIntensity = (
  x: number,
  y: number,
  pings: Ping[],
  now: number,
  ripple: boolean
) => {
  const intensityAt = ripple ? rippleIntensity : twinkleIntensity;
  let intensity = 0;
  for (const ping of pings) {
    const age = (now - ping.startedAt) / PING_LIFE_MS;
    if (age >= 1) continue;
    const distance = Math.hypot(x - ping.x, y - ping.y);
    intensity = Math.max(intensity, intensityAt(distance, age));
  }
  return intensity;
};

const pointerIntensity = (
  x: number,
  y: number,
  pointerX: number,
  pointerY: number
) => {
  const dx = x - pointerX;
  const dy = y - pointerY;
  const distanceSq = dx * dx + dy * dy;
  if (distanceSq >= POINTER_RADIUS * POINTER_RADIUS) return 0;
  return (1 - Math.sqrt(distanceSq) / POINTER_RADIUS) * POINTER_STRENGTH;
};

export const drawFrame = (ctx: CanvasRenderingContext2D, frame: FieldFrame) => {
  const {
    width,
    height,
    dots,
    pings,
    pointerX,
    pointerY,
    colors,
    now,
    ripple,
  } = frame;
  const [br, bg, bb] = colors.base;
  const [lr, lg, lb] = colors.lit;
  const half = BASE_DOT_SIZE / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = `rgb(${br} ${bg} ${bb})`;
  for (let i = 0; i < dots.length; i += 2) {
    ctx.fillRect(
      dots[i] - half,
      dots[i + 1] - half,
      BASE_DOT_SIZE,
      BASE_DOT_SIZE
    );
  }

  for (let i = 0; i < dots.length; i += 2) {
    const x = dots[i];
    const y = dots[i + 1];
    const intensity = Math.max(
      pingIntensity(x, y, pings, now, ripple),
      pointerIntensity(x, y, pointerX, pointerY)
    );
    if (intensity <= MIN_LIT_ALPHA) continue;
    const size = BASE_DOT_SIZE + intensity * LIT_DOT_GROWTH;
    ctx.fillStyle = `rgb(${lr} ${lg} ${lb} / ${intensity.toFixed(3)})`;
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
  }
};
