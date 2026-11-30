import { RefObject, useEffect } from "react";
import {
  INTRO_RING_GAP_MS,
  INTRO_RING_LEAD_MS,
  INTRO_RINGS,
  RANDOM_PINGS_AFTER_INTRO_MS,
} from "../_constants/intro";
import {
  FRAME_MS,
  GRID_GAP,
  MAX_PINGS,
  OFFSCREEN,
  PING_INTERVAL_MIN_MS,
  PING_INTERVAL_SPREAD_MS,
  TWINKLE_MAX_PINGS,
} from "../_constants/signalField";
import { FieldColors, Ping } from "../_models/SignalFieldModel";
import { readCssRgb } from "../_utils/cssVar";
import { glyphOrigin } from "../_utils/intro";
import {
  addPingAt,
  addRandomPing,
  buildGrid,
  drawFrame,
  dropExpiredPings,
} from "../_utils/signalField";

const readColors = (): FieldColors => ({
  base: readCssRgb("--line"),
  lit: readCssRgb("--accent"),
});

export function useSignalField(
  canvasRef: RefObject<HTMLCanvasElement>,
  originRef: RefObject<HTMLElement>,
  introDelayMs: number
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ripple = !motionQuery.matches;
    const pingLimit = () => (ripple ? MAX_PINGS : TWINKLE_MAX_PINGS);

    let width = 0;
    let height = 0;
    let dots = new Float32Array(0);
    let pings: Ping[] = [];
    let colors = readColors();
    let pointerX = OFFSCREEN;
    let pointerY = OFFSCREEN;
    let raf = 0;
    let lastFrame = 0;
    let visible = false;
    const introAt = performance.now() + introDelayMs + INTRO_RING_LEAD_MS;
    let introRingsLeft = INTRO_RINGS;
    let nextIntroRing = introAt;
    let nextPing =
      introAt +
      (INTRO_RINGS - 1) * INTRO_RING_GAP_MS +
      RANDOM_PINGS_AFTER_INTRO_MS;

    const render = (now: number) =>
      drawFrame(ctx, {
        width,
        height,
        dots,
        pings,
        pointerX,
        pointerY,
        colors,
        now,
        ripple,
      });

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - lastFrame < FRAME_MS) return;
      lastFrame = now;
      if (introRingsLeft > 0 && now >= nextIntroRing && originRef.current) {
        const { x, y } = glyphOrigin(originRef.current, canvas);
        pings = addPingAt(pings, x, y, now, pingLimit());
        introRingsLeft--;
        nextIntroRing = now + INTRO_RING_GAP_MS;
      }
      if (now >= nextPing) {
        pings = addRandomPing(pings, dots, now, pingLimit());
        nextPing =
          now + PING_INTERVAL_MIN_MS + Math.random() * PING_INTERVAL_SPREAD_MS;
      }
      pings = dropExpiredPings(pings, now);
      render(now);
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = buildGrid(width, height, GRID_GAP);
      render(performance.now());
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = OFFSCREEN;
      pointerY = OFFSCREEN;
    };

    const onVisibilityChange = () => (document.hidden ? stop() : start());

    const onMotionChange = (event: MediaQueryListEvent) => {
      ripple = !event.matches;
      pings = [];
    };

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      render(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [canvasRef, originRef, introDelayMs]);
}
