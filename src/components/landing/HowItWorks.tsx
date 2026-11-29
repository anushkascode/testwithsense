import { SlackThread } from "./SlackThread";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      data-animate="how-it-works"
      className="mx-auto w-full max-w-[1728px] px-6 pt-section text-center"
    >
      <h2 data-animate="section-title" className="font-display text-display font-bold text-balance">
        From Slack message to user insights
      </h2>
      <p
        data-animate="section-subtitle"
        className="mx-auto mt-4 max-w-[36rem] text-body text-pretty text-navy/70 md:mt-6"
      >
        Request a test in Slack. Our AI interviewer talks with real, vetted testers. A person on our team reviews every
        call, and the results come back to your thread.
      </p>

      <div className="mt-12 md:mt-16">
        <SlackThread />
      </div>

      <div
        data-animate="step"
        className="mx-auto mt-16 flex max-w-[30rem] items-center gap-4 text-left text-body md:mt-24"
      >
        <span className="font-display text-display font-bold">01</span>
        <p className="leading-normal">Ask Sense AI what to test, who should test it and what you need to decide.</p>
      </div>
    </section>
  );
}
