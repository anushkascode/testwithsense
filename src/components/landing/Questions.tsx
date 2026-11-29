import { QuestionAnswer, type QuestionAnswerProps } from "./QuestionAnswer";

const faqs: QuestionAnswerProps[] = [
  {
    question: "What is Sense AI?",
    answer:
      "Sense AI runs user tests for AI products with real people, never synthetic users. An AI interviewer holds a short voice interview with each tester while they try your product, and a Sense AI reviewer checks every call before it reaches you.",
    defaultOpen: true,
  },
  { question: "How do I request a test?" },
  { question: "What do I get back?" },
  { question: "Who are the Testers?" },
  { question: "Do you use synthetic users or AI personas?" },
  { question: "How much does it cost?" },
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
