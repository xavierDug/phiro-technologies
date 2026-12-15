"use client";

import { useEffect, useRef } from "react";

import { useLiteMotion } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

/** Where ambient pings spawn, as fractions of width and height: [x0, y0, x1, y1]. */
export type PingArea = [number, number, number, number];

interface SonarGridProps {
  /** Keep it on the side away from the copy. */
  area?: PingArea;
  /** `hero` masks the field off the headline side and fades it out before the section edge; `panel` sits top right in an enclosed panel; `center` fades out from the middle. */
  variant?: "hero" | "panel" | "center";
  /** Colour of the wavefront dots. Gold by default; a partner page may pass its own. */
  signal?: string;
  className?: string;
}

interface Ring {
  x: number;
  y: number;
  born: number;
}

const SPACING = 26;
const DOT = 1.3;
const REST_ALPHA = 0.2;
const PING_EVERY = 3000;
const SPEED = 220; // px per second
const RING_WIDTH = 70;
const AMPLITUDE = 1.7;
const MAX_RINGS = 4;
const TAU = Math.PI * 2;
const REST = "#f6f4ef";
const SIGNAL = "#f5c843";

/**
 * The site's one background, adapted from Sonar Grid by n1m4mz on 21st.dev
 * (https://21st.dev/@n1m4mz/components/sonar-grid): a neutral dot field where
 * rings of gold dots ripple out from an ambient ping every three seconds, or
 * from a click. Used only in page heroes and the closing CTA panel.
 *
 * Canvas 2D, not WebGL. It sleeps between pings, stops off screen and in
 * hidden tabs, and on the lite tier (reduced motion, touch, modest hardware)
 * it draws the still grid once. The canvas is decorative and ignores the
 * pointer; clicks are read from its parent, which must be positioned and clip
 * its overflow.
 */
export function SonarGrid({ area = [0.55, 0.15, 0.95, 0.75], variant = "hero", signal = SIGNAL, className }: SonarGridProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const lite = useLiteMotion();
  const [x0, y0, x1, y1] = area;

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let timer = 0;
    let visible = true;
    let rings: Ring[] = [];
    let nextPing = performance.now() + PING_EVERY;

    const addRing = (x: number, y: number, born: number) => {
      rings.push({ x, y, born });
      if (rings.length > MAX_RINGS) rings.shift();
    };

    const draw = (now: number) => {
      const life = (Math.hypot(width, height) + RING_WIDTH) / SPEED;
      rings = rings.filter((r) => (now - r.born) / 1000 < life);
      const live = rings.map((r) => {
        const age = (now - r.born) / 1000;
        const radius = age * SPEED;
        return { x: r.x, y: r.y, radius, reach: radius + RING_WIDTH, fade: 1 - age / life };
      });

      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;
      const hot: number[] = [];

      // Every resting dot in one path and one fill; only wavefront dots draw alone.
      ctx.fillStyle = REST;
      ctx.globalAlpha = REST_ALPHA;
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        const cx = offsetX + i * SPACING;
        for (let j = 0; j < rows; j++) {
          const cy = offsetY + j * SPACING;
          let energy = 0;
          for (const r of live) {
            if (Math.abs(cx - r.x) > r.reach || Math.abs(cy - r.y) > r.reach) continue;
            const dist = Math.abs(Math.hypot(cx - r.x, cy - r.y) - r.radius);
            if (dist >= RING_WIDTH) continue;
            const t = 1 - dist / RING_WIDTH;
            energy = Math.max(energy, t * t * (3 - 2 * t) * r.fade);
          }
          if (energy < 0.01) {
            ctx.moveTo(cx + DOT, cy);
            ctx.arc(cx, cy, DOT, 0, TAU);
          } else {
            hot.push(cx, cy, energy);
          }
        }
      }
      ctx.fill();

      ctx.fillStyle = signal;
      for (let k = 0; k < hot.length; k += 3) {
        const energy = hot[k + 2];
        ctx.globalAlpha = 0.25 + 0.65 * energy;
        ctx.beginPath();
        ctx.arc(hot[k], hot[k + 1], DOT * (1 + AMPLITUDE * energy), 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      width = Math.max(1, canvas.offsetWidth);
      height = Math.max(1, canvas.offsetHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const sleep = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => tick(performance.now()), Math.max(16, ms));
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now >= nextPing) {
        addRing(width * (x0 + Math.random() * (x1 - x0)), height * (y0 + Math.random() * (y1 - y0)), now);
        nextPing = now + PING_EVERY;
      }
      draw(now);
      if (rings.length) raf = requestAnimationFrame(tick);
      else sleep(nextPing - now);
    };

    const wake = () => {
      if (raf) return;
      window.clearTimeout(timer);
      raf = requestAnimationFrame(tick);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (lite) return () => ro.disconnect();

    // One ring already in flight, so the first frame shows the idea.
    addRing(width * (x0 + (x1 - x0) * 0.6), height * (y0 + (y1 - y0) * 0.35), performance.now() - 600);

    const onDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height * 0.8) return;
      addRing(x, y, performance.now());
      wake();
    };
    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) wake();
    });

    io.observe(canvas);
    host.addEventListener("pointerdown", onDown);
    document.addEventListener("visibilitychange", onVisibility);
    wake();

    return () => {
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [lite, x0, y0, x1, y1, signal]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("sonar pointer-events-none absolute inset-0 -z-10 size-full", variant === "panel" && "sonar--panel", variant === "center" && "sonar--center", className)}
    />
  );
}
