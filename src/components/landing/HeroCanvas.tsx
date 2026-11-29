"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* ---------------------------------------------------------------------------
 * Cursor-driven motion for the hero collages.
 *
 *  • Parallax  — every collage drifts with the cursor, each at its own depth.
 *  • Proximity — collages near the cursor shrink (never grow), ease away from
 *                it and fade up to full opacity.
 *  • Readability guard — each line of copy (headline, subtitle, button) gets a
 *                padded keep-out box. A collage moves freely outside those
 *                boxes, but can never push further into one than it rests.
 *
 * Runs only for fine pointers with motion allowed; otherwise the collages stay
 * static. Transforms are written straight to the DOM in one rAF loop, so React
 * never re-renders while the cursor moves.
 * ------------------------------------------------------------------------- */

const PARALLAX = 28; // px of drift at the hero's edge, for depth 1
const DEPTHS = [1.25, 0.7, 1.05, 0.85, 1.15, 0.75, 1.3, 0.9]; // per collage, cycled
const PROXIMITY_RADIUS = 280; // px within which a collage reacts to the cursor
const PUSH = 16; // px a collage eases away from the cursor at full proximity
const MIN_SCALE = 0.9; // smallest a collage gets (it never exceeds 1)
const REST_OPACITY = 0.85;
const COPY_PADDING = 24; // px kept clear around each piece of hero copy
const SMOOTHING = 9; // higher = snappier follow (per-second exponential)

type Rect = { x: number; y: number; w: number; h: number };

type Item = {
  el: HTMLElement;
  depth: number;
  base: Rect; // untransformed rect, relative to the canvas
  cur: { x: number; y: number; s: number; o: number };
};

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Signed distance between rects: the gap when apart, minus the penetration depth when overlapping. */
function signedGap(a: Rect, b: Rect) {
  const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
  const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
  return dx < 0 && dy < 0 ? Math.max(dx, dy) : Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
}

/** Clearance between a collage and the closest keep-out box (negative = inside one). */
function clearance(r: Rect, keepOut: Rect[]) {
  return keepOut.reduce((min, k) => Math.min(min, signedGap(r, k)), Infinity);
}

/** The rect a collage occupies after scaling about its centre and translating. */
function transformed(r: Rect, tx: number, ty: number, s: number): Rect {
  const w = r.w * s;
  const h = r.h * s;
  return { x: r.x + (r.w - w) / 2 + tx, y: r.y + (r.h - h) / 2 + ty, w, h };
}

export function HeroCanvas({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const motionOK = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let items: Item[] = [];
    let keepOut: Rect[] = [];
    let pointer: { x: number; y: number } | null = null; // canvas-relative
    let raf = 0;
    let last = 0;

    const measure = () => {
      const origin = canvas.getBoundingClientRect();
      const rel = (r: DOMRect): Rect => ({ x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height });

      items = [...canvas.querySelectorAll<HTMLElement>("[data-animate=overlap-image-hover]")].map((el, i) => {
        const prev = items[i]?.cur ?? { x: 0, y: 0, s: 1, o: REST_OPACITY };
        // The wrapper is never transformed, so it gives the collage's resting rect.
        return { el, depth: DEPTHS[i % DEPTHS.length], base: rel(el.parentElement!.getBoundingClientRect()), cur: prev };
      });

      // One padded keep-out box per piece of copy. Measure the text itself via a
      // Range: the headline element spans the full canvas width.
      keepOut = [...canvas.querySelectorAll<HTMLElement>("[data-animate=hero-copy] > *")].map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const r = rel(range.getBoundingClientRect());
        return { x: r.x - COPY_PADDING, y: r.y - COPY_PADDING, w: r.w + COPY_PADDING * 2, h: r.h + COPY_PADDING * 2 };
      });
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      for (const it of items) {
        it.el.style.translate = "";
        it.el.style.scale = "";
        it.el.style.opacity = "";
        it.cur = { x: 0, y: 0, s: 1, o: REST_OPACITY };
      }
    };

    const frame = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const k = 1 - Math.exp(-SMOOTHING * dt);
      const { width, height } = canvas.getBoundingClientRect();
      let moving = false;

      for (const it of items) {
        let tx = 0;
        let ty = 0;
        let ts = 1;
        let to = REST_OPACITY;

        if (pointer) {
          // Parallax: follow the cursor, normalised to [-1, 1] across the canvas.
          tx = ((pointer.x - width / 2) / (width / 2)) * PARALLAX * it.depth;
          ty = ((pointer.y - height / 2) / (height / 2)) * PARALLAX * it.depth;

          // Proximity: shrink, fade up and ease away when the cursor is close.
          const cx = it.base.x + it.base.w / 2;
          const cy = it.base.y + it.base.h / 2;
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          const reach = PROXIMITY_RADIUS + Math.max(it.base.w, it.base.h) / 2;
          const f = smoothstep(Math.max(0, 1 - dist / reach));
          ts = 1 - (1 - MIN_SCALE) * f;
          to = REST_OPACITY + (1 - REST_OPACITY) * f;
          tx += (dx / dist) * PUSH * f;
          ty += (dy / dist) * PUSH * f;

          // Readability guard: stay out of the keep-out boxes, or at least no
          // deeper in than at rest. Shrinking only ever adds clearance.
          if (keepOut.length) {
            const floor = Math.min(clearance(it.base, keepOut), 0);
            const fits = (m: number) => clearance(transformed(it.base, tx * m, ty * m, ts), keepOut) >= floor;
            if (!fits(1)) {
              let lo = 0;
              let hi = 1;
              for (let i = 0; i < 10; i++) {
                const mid = (lo + hi) / 2;
                if (fits(mid)) lo = mid;
                else hi = mid;
              }
              tx *= lo;
              ty *= lo;
            }
          }
        }

        it.cur.x += (tx - it.cur.x) * k;
        it.cur.y += (ty - it.cur.y) * k;
        it.cur.s += (ts - it.cur.s) * k;
        it.cur.o += (to - it.cur.o) * k;
        if (Math.abs(tx - it.cur.x) > 0.05 || Math.abs(ty - it.cur.y) > 0.05 || Math.abs(ts - it.cur.s) > 0.0005) {
          moving = true;
        }

        it.el.style.translate = `${it.cur.x.toFixed(2)}px ${it.cur.y.toFixed(2)}px`;
        it.el.style.scale = it.cur.s.toFixed(4);
        it.el.style.opacity = it.cur.o.toFixed(3);
      }

      // Keep running while the cursor is over the hero or anything is still settling.
      raf = pointer || moving ? requestAnimationFrame(frame) : 0;
      if (!raf) last = 0;
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    const start = () => {
      canvas.dataset.motion = "on"; // JS owns opacity now; CSS transitions step aside
      measure();
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    };
    const stop = () => {
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      pointer = null;
      reset();
      delete canvas.dataset.motion;
    };
    const sync = () => (motionOK.matches ? start() : stop());

    const resize = new ResizeObserver(() => motionOK.matches && measure());
    resize.observe(canvas);
    motionOK.addEventListener("change", sync);
    sync();

    // Fonts use `display: swap`, so the copy reflows once they arrive without the
    // canvas resizing. Re-measure then, or the keep-out boxes fit the fallback font.
    let disposed = false;
    document.fonts.ready.then(() => !disposed && motionOK.matches && measure());

    return () => {
      disposed = true;
      stop();
      resize.disconnect();
      motionOK.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={ref} data-animate="hero-canvas" className={className}>
      {children}
    </div>
  );
}
