import Image from "next/image";

type MessageProps = { author: string; text: string; children?: React.ReactNode };

/** Avatar + author + message; `children` render as attachments under the text column. */
function SlackMessage({ author, text, children }: MessageProps) {
  return (
    <div data-animate="slack-message" className="flex items-start gap-3 sm:gap-4">
      <div className="w-8 shrink-0 pt-1 sm:w-10">
        <Image src="/images/how/slack-avatar.svg" alt="" width={41} height={27} unoptimized className="h-auto w-full" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="leading-snug font-bold text-navy">{author}</p>
        <p className="mt-1 leading-normal text-navy/75">{text}</p>
        {children}
      </div>
    </div>
  );
}

const scriptQuestions = [
  "Walk me through signing up...",
  "What do you expect this costs?",
  "Where did you get stuck?",
  "...",
];

/** The mocked Slack exchange: a request to @SenseAI and the approved draft script. */
export function SlackThread() {
  return (
    <div
      data-animate="slack-thread"
      className="mx-auto flex w-full max-w-[40rem] flex-col gap-8 rounded-xl bg-white p-5 text-left text-body shadow-[0_1px_3px_rgba(0,28,136,0.06),0_8px_24px_rgba(0,28,136,0.08)] sm:p-8"
    >
      <SlackMessage
        author="You"
        text="@SenseAI, test our new pricing page with 5 ops leads at 50–200 person companies. Would they pick the Team plan or stick with the free tier?"
      />

      <SlackMessage
        author="Sense"
        text="Draft script ready. A Sense AI reviewer approved it, and 5 matching testers are invited by text."
      >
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
      </SlackMessage>
    </div>
  );
}
