"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { routeReach } from "./trailRoute";

/* ---------------------------------------------------------------------------
 * Drives the What Comes Back trail.
 *
 *  • Scroll   — a reading line sits at READ_LINE of the viewport. On desktop the
 *               trail lights up along its route as far as the line has reached
 *               (`--head` on the canvas, eased so horizontal runs sweep rather
 *               than pop). On mobile, where the trails sit between stacked cards,
 *               each visible trail lights top to bottom on its own.
 *  • Cards    — a card waits faded and tilted below the fold, then settles into
 *               its designed spot once its top passes CARD_LINE. Settled cards
 *               stay fully readable; hover straightens one (CSS, in InfoCard).
 *  • Cursor   — on desktop with a mouse, pieces near the pointer brighten and
 *               swell (`--near` per piece), so you can trace the path by hand.
 *
 * With reduced motion nothing is driven: the trail shows fully lit and every
 * card sits in place. Without JS, the same.
 * ------------------------------------------------------------------------- */

const DESIGN_WIDTH = 1728;
const READ_LINE = 0.62;
const CARD_LINE = 0.78;
/** Route ends (Figma y) — before the first and after the last waypoint. */
const ROUTE_TOP = 340;
const ROUTE_BOTTOM = 2087;
const EASE = 5; // per-second exponential follow for the head
const NEAR_RADIUS = 140; // px

type Piece = { el: SVGElement; cx: number; cy: number; near: number };

export function TrailCanvas({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const trails = [...canvas.querySelectorAll<SVGSVGElement>("[data-animate=node-path]")];
    const cards = [...canvas.querySelectorAll<HTMLElement>("[data-animate=info-card]")];
    const pieces: Piece[] = [...canvas.querySelectorAll<SVGElement>("[data-animate=trail-piece]")].map((el) => ({
      el,
      cx: Number(el.dataset.cx),
      cy: Number(el.dataset.cy),
      near: 0,
    }));

    let head = -0.05;
    let pointer: { x: number; y: number } | null = null; // viewport coords
    let raf = 0;
    let last = 0;

    const clearAll = () => {
      canvas.style.removeProperty("--head");
      for (const t of trails) t.style.removeProperty("--head");
      for (const c of cards) delete c.dataset.state;
      for (const p of pieces) {
        p.near = 0;
        p.el.style.removeProperty("--near");
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (reduce.matches) return clearAll();

      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const vh = window.innerHeight;
      const line = vh * READ_LINE;
      const rect = canvas.getBoundingClientRect();
      let settling = false;

      if (desktop.matches) {
        // Where the reading line falls on the Figma canvas, and how far along the route that is.
        const scale = rect.width / DESIGN_WIDTH;
        const y = (line - rect.top) / scale;
        const target = y < ROUTE_TOP ? -0.05 : y > ROUTE_BOTTOM ? 1.1 : routeReach(y);
        head += (target - head) * (1 - Math.exp(-EASE * dt));
        if (Math.abs(target - head) > 0.0005) settling = true;
        else head = target;
        canvas.style.setProperty("--head", head.toFixed(4));
        for (const t of trails) t.style.removeProperty("--head");

        // Cursor: brighten and swell pieces near the pointer.
        for (const p of pieces) {
          let near = 0;
          if (pointer) {
            const d = Math.hypot(rect.left + p.cx * scale - pointer.x, rect.top + p.cy * scale - pointer.y);
            const f = Math.max(0, 1 - d / NEAR_RADIUS);
            near = f * f * (3 - 2 * f);
          }
          near = Math.round(near * 100) / 100;
          if (near !== p.near) {
            p.near = near;
            if (near) p.el.style.setProperty("--near", String(near));
            else p.el.style.removeProperty("--near");
          }
        }
      } else {
        canvas.style.removeProperty("--head");
        for (const t of trails) {
          const r = t.getBoundingClientRect();
          if (!r.height) continue; // hidden on mobile
          const tmin = Number(t.dataset.tmin);
          const tmax = Number(t.dataset.tmax);
          const progress = Math.min(Math.max((line - r.top) / r.height, 0), 1);
          const local = progress >= 1 ? tmax + 0.1 : progress <= 0 ? tmin - 0.05 : tmin + progress * (tmax - tmin);
          t.style.setProperty("--head", local.toFixed(4));
        }
      }

      for (const c of cards) {
        const ahead = c.getBoundingClientRect().top > vh * CARD_LINE;
        if (ahead) c.dataset.state = "ahead";
        else delete c.dataset.state;
      }

      if (settling) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer.matches) return;
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    // Start where the page already is (e.g. a reload mid-section), without easing in.
    if (!reduce.matches && desktop.matches) {
      const rect = canvas.getBoundingClientRect();
      const y = (window.innerHeight * READ_LINE - rect.top) / (rect.width / DESIGN_WIDTH);
      head = y < ROUTE_TOP ? -0.05 : y > ROUTE_BOTTOM ? 1.1 : routeReach(y);
    }
    kick();

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", kick);
    desktop.addEventListener("change", kick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", kick);
      desktop.removeEventListener("change", kick);
      clearAll();
    };
  }, []);

  return (
    <div ref={ref} data-animate="node-canvas" className={className}>
      {children}
    </div>
  );
}
