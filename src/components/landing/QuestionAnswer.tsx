import Image from "next/image";

export type QuestionAnswerProps = {
  question: string;
  /** Questions without an answer yet render as a static row (no disclosure). */
  answer?: string;
  defaultOpen?: boolean;
};

function Dot({ active }: { active?: boolean }) {
  return (
    <Image
      src={active ? "/images/faq/dot-active.svg" : "/images/faq/dot.svg"}
      alt=""
      width={37}
      height={37}
      unoptimized
      className="mt-[0.15em] size-[0.95em] shrink-0"
    />
  );
}

const rowClass = "flex items-start gap-[0.6em] text-title font-bold";

/** FAQ row: orange dot + answer when open, grey dot when closed. Uses native <details>. */
export function QuestionAnswer({ question, answer, defaultOpen }: QuestionAnswerProps) {
  if (!answer) {
    return (
      <div data-animate="faq-item" className={rowClass}>
        <Dot />
        <h3>{question}</h3>
      </div>
    );
  }

  return (
    <details data-animate="faq-item" open={defaultOpen} className="group">
      <summary className={`${rowClass} cursor-pointer list-none transition-colors hover:text-navy/80 [&::-webkit-details-marker]:hidden`}>
        <span className="contents group-open:hidden">
          <Dot />
        </span>
        <span className="hidden group-open:contents">
          <Dot active />
        </span>
        <h3>{question}</h3>
      </summary>
      <p
        data-animate="faq-answer"
        className="mt-3 max-w-[65ch] pl-[calc(var(--text-title)*1.55)] text-body text-pretty text-navy/70"
      >
        {answer}
      </p>
    </details>
  );
}
