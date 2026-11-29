"use client";

import { useEffect, useRef, useState } from "react";
import { SlackThread, threadMessages } from "./SlackThread";

const steps = [
  "Ask Sense AI what to test, who should test it and what you need to decide.",
  "A Sense AI reviewer approves a phone interview script before any tester is invited by text.",
  "Our AI interviewer holds a short voice call with vetted testers while they use your product. Each call is reviewed before it reaches you.",
  "Summaries of each call arrive to you as they finish, then the report and a spreadsheet of every session.",
];

/**
 * Scroll progress (0–1 through the track) at which each message pops in. The
 * first shows as soon as the panel pins; the rest are spread over the track.
 */
const THRESHOLDS = [0, 0.22, 0.45, 0.66, 0.84];

/**
 * Scroll-driven story: a tall track with the Slack window pinned inside it.
 * Scrolling through the track pops messages into the thread one at a time and
 * moves the step caption below it along.
 */
export function HowItWorksStory() {
  const track = useRef<HTMLDivElement>(null);
  // Everything shows before hydration (and without JS); the first scroll sync trims it.
  const [count, setCount] = useState(threadMessages.length);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;

    const sync = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 1;
      setCount(THRESHOLDS.filter((t) => progress >= t).length);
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

  const step = threadMessages[Math.max(count, 1) - 1].step;

  return (
    <div ref={track} data-animate="how-track" className="relative h-[320svh]">
      <div
        data-animate="how-pinned"
        className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col items-center justify-center gap-10 py-6 md:gap-14"
      >
        <SlackThread count={count} />

        <ol data-animate="steps" className="grid w-full max-w-[30rem] text-left text-body">
          {steps.map((text, i) => {
            const active = i + 1 === step;
            return (
              <li
                key={i}
                data-animate="step"
                aria-current={active ? "step" : undefined}
                className={`col-start-1 row-start-1 flex items-center gap-4 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  active ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <span className="font-display text-display font-bold">{String(i + 1).padStart(2, "0")}</span>
                <p className="leading-normal">{text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
