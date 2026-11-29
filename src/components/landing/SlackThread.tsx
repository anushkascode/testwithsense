"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

type Author = "you" | "sense";

export type ThreadMessage = {
  id: string;
  /** The How It Works step (1–4) this message illustrates. */
  step: number;
  author: Author;
  text: string;
  attachment?: ReactNode;
};

const authors: Record<Author, { name: string; app?: boolean; avatar: ReactNode }> = {
  you: {
    name: "You",
    avatar: (
      <Image src="/images/how/avatar-default.svg" alt="" width={40} height={40} unoptimized className="size-full rounded-md" />
    ),
  },
  sense: {
    name: "Sense AI",
    app: true,
    avatar: (
      <span className="flex size-full items-center justify-center rounded-md bg-cream-dark">
        <Image src="/images/brand/logo-mark.svg" alt="" width={23} height={36} unoptimized className="h-[62%] w-auto" />
      </span>
    ),
  },
};

function SlackMessage({ author, text, attachment }: ThreadMessage) {
  const a = authors[author];
  return (
    <li
      data-animate="slack-message"
      className="flex animate-message-in items-start gap-3 motion-reduce:animate-none sm:gap-4"
    >
      <div className="size-9 shrink-0 sm:size-10">{a.avatar}</div>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 leading-snug font-bold text-navy">
          {a.name}
          {a.app && (
            <span className="rounded-sm bg-navy/8 px-1 py-px text-[0.6875rem] leading-tight font-bold tracking-wide text-navy/60">
              APP
            </span>
          )}
        </p>
        <p className="mt-1 leading-normal text-navy/75">{text}</p>
        {attachment}
      </div>
    </li>
  );
}

/* ---- Attachments ------------------------------------------------------- */

const scriptQuestions = [
  "Walk me through signing up...",
  "What do you expect this costs?",
  "Where did you get stuck?",
  "...",
];

const ScriptCard = (
  <div
    data-animate="slack-script"
    className="mt-3 flex flex-col gap-3 rounded-lg bg-cream-light p-4 text-list text-navy sm:flex-row sm:items-end sm:justify-between"
  >
    <ol className="list-decimal pl-5">
      {scriptQuestions.map((q) => (
        <li key={q}>{q}</li>
      ))}
    </ol>
    <p
      data-animate="slack-badge"
      className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-mint px-2.5 py-1 text-caption font-bold text-forest sm:self-end"
    >
      <Image src="/images/how/check.svg" alt="" width={17} height={17} unoptimized className="size-4" />
      Script approved
    </p>
  </div>
);

const calls = [
  { tester: "Tester 1", status: "Reviewed", done: true },
  { tester: "Tester 2", status: "Reviewed", done: true },
  { tester: "Tester 3", status: "In review", done: false },
  { tester: "Tester 4", status: "On a call", done: false },
  { tester: "Tester 5", status: "Scheduled", done: false },
];

const CallStatus = (
  <ul data-animate="slack-calls" className="mt-3 divide-y divide-navy/8 rounded-lg bg-cream-light px-4 text-list text-navy">
    {calls.map((c) => (
      <li key={c.tester} className="flex items-center justify-between gap-3 py-2">
        <span>{c.tester}</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-caption font-bold ${
            c.done ? "bg-mint text-forest" : "bg-navy/6 text-navy/60"
          }`}
        >
          {c.done && <Image src="/images/how/check.svg" alt="" width={17} height={17} unoptimized className="size-3.5" />}
          {c.status}
        </span>
      </li>
    ))}
  </ul>
);

const CallSummary = (
  <div data-animate="slack-summary" className="mt-3 rounded-lg border-l-4 border-orange bg-cream-light p-4 text-list text-navy">
    <p className="font-bold">Ops lead, 120-person company</p>
    <p className="mt-1 text-navy/75">
      Would pick the Team plan. Expected it to cost more than it does, and got stuck comparing seat limits in the plan
      table.
    </p>
  </div>
);

const files = [
  { kind: "PDF", name: "Pricing page findings.pdf", meta: "Report", tone: "bg-orange" },
  { kind: "XLS", name: "Sessions.xlsx", meta: "5 sessions", tone: "bg-forest" },
];

const Files = (
  <ul data-animate="slack-files" className="mt-3 flex flex-col gap-2 sm:flex-row">
    {files.map((f) => (
      <li key={f.name} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-navy/12 bg-white p-3">
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-md text-[0.625rem] font-bold text-white ${f.tone}`}
        >
          {f.kind}
        </span>
        <span className="min-w-0 text-list leading-tight">
          <span className="block truncate font-bold text-navy">{f.name}</span>
          <span className="text-caption text-navy/60">{f.meta}</span>
        </span>
      </li>
    ))}
  </ul>
);

/** The mocked Slack thread, in the order its messages pop in. */
export const threadMessages: ThreadMessage[] = [
  {
    id: "request",
    step: 1,
    author: "you",
    text: "@SenseAI, test our new pricing page with 5 ops leads at 50–200 person companies. Would they pick the Team plan or stick with the free tier?",
  },
  {
    id: "script",
    step: 2,
    author: "sense",
    text: "Draft script ready. A Sense AI reviewer approved it, and 5 matching testers are invited by text.",
    attachment: ScriptCard,
  },
  {
    id: "calls",
    step: 3,
    author: "sense",
    text: "Calls are underway. Our AI interviewer talks with each tester while they use your pricing page, and every call is reviewed before it reaches you.",
    attachment: CallStatus,
  },
  {
    id: "summary",
    step: 4,
    author: "sense",
    text: "Call 1 summary is in.",
    attachment: CallSummary,
  },
  {
    id: "report",
    step: 4,
    author: "sense",
    text: "All 5 calls are done. Here's the report and a spreadsheet of every session.",
    attachment: Files,
  },
];

/**
 * A Slack thread in a fixed-height, scrollable window.
 * Shows the first `count` messages; the window follows the newest one.
 */
export function SlackThread({ count }: { count: number }) {
  const scroller = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [count]);

  return (
    <div data-animate="slack-thread" className="relative mx-auto w-full max-w-[40rem]">
      <div className="relative flex h-[min(30rem,calc(100svh-19rem))] min-h-[18rem] flex-col overflow-hidden rounded-xl bg-white text-left text-body shadow-[0_1px_3px_rgba(0,28,136,0.08),0_6px_14px_rgba(0,28,136,0.12)]">
        <div className="flex shrink-0 items-center justify-between border-b border-navy/10 px-5 py-3 sm:px-8">
          <p className="font-bold text-navy">Thread</p>
          <p className="text-caption text-navy/60"># product-feedback</p>
        </div>
        <ol
          ref={scroller}
          aria-label="Example Slack thread with Sense AI"
          className="flex flex-1 flex-col gap-8 overflow-y-auto p-5 sm:p-8"
        >
          {threadMessages.slice(0, count).map((m) => (
            <SlackMessage key={m.id} {...m} />
          ))}
        </ol>
      </div>
    </div>
  );
}
