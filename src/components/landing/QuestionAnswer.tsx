"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";

export type QuestionAnswerProps = {
  question: string;
  /** Questions without an answer yet render as a static row. */
  answer?: ReactNode;
};

function Dot({ active }: { active?: boolean }) {
  return (
    <Image
      src={active ? "/images/faq/dot-active.svg" : "/images/faq/dot.svg"}
      alt=""
      width={37}
      height={37}
      unoptimized
      className="size-full"
    />
  );
}

const rowClass = "flex items-start gap-[0.6em] text-title font-bold";

/**
 * FAQ row. The answer opens while the row is hovered (mouse) or holds focus
 * (keyboard); on touch, where there's no hover, tapping the question toggles it.
 * Grey dot when closed, orange when open.
 */
export function QuestionAnswer({ question, answer }: QuestionAnswerProps) {
  const [pinned, setPinned] = useState(false);
  const answerId = useId();

  if (!answer) {
    return (
      <div data-animate="faq-item" className={rowClass}>
        <span className="mt-[0.15em] size-[0.95em] shrink-0">
          <Dot />
        </span>
        <h3>{question}</h3>
      </div>
    );
  }

  // `open` covers hover, keyboard focus (not mouse-click focus) and a tap-pinned row.
  const open = "group-hover:grid-rows-[1fr] group-has-[:focus-visible]:grid-rows-[1fr] group-data-[pinned=true]:grid-rows-[1fr]";
  const shown = "group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 group-data-[pinned=true]:opacity-100";
  const hidden = "group-hover:opacity-0 group-has-[:focus-visible]:opacity-0 group-data-[pinned=true]:opacity-0";

  return (
    <div data-animate="faq-item" data-pinned={pinned} className="group">
      <h3>
        <button
          type="button"
          aria-expanded={pinned}
          aria-controls={answerId}
          onClick={() => setPinned((p) => !p)}
          className={`${rowClass} w-full cursor-pointer text-left transition-colors hover:text-navy/80`}
        >
          <span className="relative mt-[0.15em] size-[0.95em] shrink-0">
            <span className={`absolute inset-0 transition-opacity duration-300 ${hidden}`}>
              <Dot />
            </span>
            <span className={`absolute inset-0 opacity-0 transition-opacity duration-300 ${shown}`}>
              <Dot active />
            </span>
          </span>
          {question}
        </button>
      </h3>
      <div
        id={answerId}
        data-animate="faq-answer"
        className={`grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open}`}
      >
        <div className="overflow-hidden">
          <p
            className={`max-w-[65ch] pt-3 pl-[calc(var(--text-title)*1.55)] text-body text-pretty text-navy/70 opacity-0 transition-opacity duration-300 ${shown}`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
