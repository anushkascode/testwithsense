"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** A run of text; `strong` runs render bold and full-strength navy. */
export type Segment = string | { strong: string };

export type ScrollWordsParagraph = { className?: string; segments: Segment[] };

/** Opacity of a word that hasn't been reached yet. */
const GHOST = 0.12;
/** Reveal starts when the block's top crosses this fraction of the viewport… */
const START = 0.85;
/** …and finishes when its bottom crosses this one. */
const END = 0.5;

/**
 * Paragraphs whose words light up one by one as the block scrolls through the
 * viewport. JS only writes one variable (`--p`, 0–1) per frame; each word's
 * opacity is derived from it in CSS. Without JS `--p` stays 1, so text shows.
 */
export function ScrollWords({ paragraphs, className }: { paragraphs: ScrollWordsParagraph[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const sync = () => {
      raf = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = height + vh * (START - END);
      const p = Math.min(Math.max((vh * START - top) / span, 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Number every word across all paragraphs so they reveal as one sequence.
  let index = 0;
  const rendered = paragraphs.map((para) =>
    para.segments.flatMap((seg, s) => {
      const strong = typeof seg !== "string";
      const text = strong ? seg.strong : seg;
      return text.split(/(\s+)/).map((part, w) => {
        if (!part || /^\s+$/.test(part)) return part;
        const i = index++;
        return (
          <span
            key={`${s}-${w}`}
            data-animate="scroll-word"
            className={strong ? "font-bold text-navy" : undefined}
            style={{ opacity: `clamp(${GHOST}, calc(var(--p) * var(--n) - ${i}), 1)` }}
          >
            {part}
          </span>
        );
      });
    }),
  );

  return (
    <div ref={ref} className={className} style={{ "--p": 1, "--n": index } as CSSProperties}>
      {paragraphs.map((para, i) => (
        <p key={i} className={para.className}>
          {rendered[i]}
        </p>
      ))}
    </div>
  );
}
