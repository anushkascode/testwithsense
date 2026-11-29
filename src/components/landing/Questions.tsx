import { QuestionAnswer, type QuestionAnswerProps } from "./QuestionAnswer";

const faqs: QuestionAnswerProps[] = [
  {
    question: "What is Sense AI?",
    answer:
      "Sense AI runs user tests for AI products with real people, never synthetic users. An AI interviewer holds a short voice interview with each tester while they try your product, and a Sense AI reviewer checks every call before it reaches you.",
  },
  {
    question: "How do I request a test?",
    answer:
      "In Slack. Tell Sense AI what to test, who should test it and what you need to decide. Sense AI drafts the interview script, a reviewer approves it, and matching testers are invited by text.",
  },
  { question: "What do I get back?" },
  {
    question: "Who are the testers?",
    answer: (
      <>
        Real, vetted people from Sense AI&apos;s own panel of thousands of opted-in testers, including current and
        former finance professionals recruited through{" "}
        <a
          href="https://testwithsense.com/testers"
          className="font-bold text-navy underline decoration-navy/30 underline-offset-2 transition-colors hover:decoration-navy"
        >
          testwithsense.com/testers
        </a>
        . You pick the audience; testers are paid $30 for a 30-minute call.
      </>
    ),
  },
  {
    question: "Do you use synthetic users or AI personas?",
    answer:
      "No. The interviewer is AI; every tester is a real person. AI personas can't tell you what a real user will do, so Sense AI never uses them.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Sense AI is in private beta with a waitlist. Join it through the form on this page and we'll share pricing when your spot opens.",
  },
];

export function Questions() {
  return (
    <section
      id="questions"
      data-animate="questions"
      className="mx-auto w-full max-w-[1728px] px-gutter py-section"
    >
      <h2 data-animate="section-title" className="font-display text-display font-bold text-balance">
        You ask, we answer
      </h2>
      <div className="mt-8 flex flex-col gap-5 md:mt-12 md:gap-6">
        {faqs.map((faq) => (
          <QuestionAnswer key={faq.question} {...faq} />
        ))}
      </div>
    </section>
  );
}
