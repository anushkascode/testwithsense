import collage1 from "@/public/images/hero/collage-1.png";
import collage2 from "@/public/images/hero/collage-2.png";
import collage3 from "@/public/images/hero/collage-3.png";
import collage4 from "@/public/images/hero/collage-4.png";
import collage5 from "@/public/images/hero/collage-5.png";
import collage6 from "@/public/images/hero/collage-6.png";
import collage7 from "@/public/images/hero/collage-7.png";
import collage8 from "@/public/images/hero/collage-8.png";
import { HeroCanvas } from "./HeroCanvas";
import { OverlapImage, type OverlapImageProps } from "./OverlapImage";

/** Hero canvas in Figma: from the bottom of the nav (y=125) to the last collage (y≈1100). The sticky nav sits above it. */
const HERO_CANVAS_HEIGHT = 975;

type Collage = Omit<OverlapImageProps, "canvasHeight">;

const collages: Collage[] = [
  { src: collage1, desktop: { x: 54, y: 96, w: 299 }, mobile: { x: "-6%", w: "30%", top: "1rem" } },
  { src: collage2, desktop: { x: 518, y: 128, w: 201 }, mobile: { x: "27%", w: "22%", top: "3.5rem" } },
  { src: collage3, desktop: { x: 901, y: 27, w: 299 }, mobile: { x: "50%", w: "28%", top: "0.25rem" } },
  { src: collage4, desktop: { x: 1303, y: 64, w: 344 }, mobile: { x: "77%", w: "30%", top: "2.5rem" } },
  { src: collage5, desktop: { x: 144, y: 558, w: 225 }, mobile: { x: "1%", w: "24%", bottom: "3rem" } },
  { src: collage6, desktop: { x: 483, y: 637, w: 329 }, mobile: { x: "24%", w: "32%", bottom: "0.5rem" } },
  { src: collage7, desktop: { x: 1061, y: 604, w: 274 }, mobile: { x: "56%", w: "25%", bottom: "2rem" } },
  { src: collage8, desktop: { x: 1440, y: 499, w: 243 }, mobile: { x: "80%", w: "24%", bottom: "5.5rem" } },
];

export function Hero() {
  return (
    <section id="top" data-animate="hero" className="relative mx-auto w-full max-w-[1728px]">
      <HeroCanvas className="relative overflow-hidden pt-[12.5rem] pb-[14rem] lg:aspect-[1728/975] lg:overflow-visible lg:p-0">
        {collages.map((collage, i) => (
          <OverlapImage key={collage.src.src} {...collage} canvasHeight={HERO_CANVAS_HEIGHT} eager={i < 4} />
        ))}

        <div
          data-animate="hero-copy"
          className="relative z-10 px-6 text-center lg:absolute lg:inset-x-0 lg:top-[41%] lg:px-0"
        >
          <h1
            data-animate="hero-title"
            className="font-display text-display font-bold text-balance text-orange lg:text-[min(3.7vw,4rem)] lg:whitespace-nowrap"
          >
            AI for humans, built with humans.
          </h1>
          <p
            data-animate="hero-subtitle"
            className="mx-auto mt-4 max-w-[36rem] text-body text-pretty text-navy/70"
          >
            The best companies listen to people who use their product and people who never have. Every time you ship,
            we put the right people in front of it and hand you every word they said.
          </p>
          <a
            href="#waitlist"
            data-animate="hero-cta"
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-[1.5px] border-navy/40 bg-cream px-5 text-body leading-none font-bold text-navy shadow-[0_1px_2px_rgba(0,28,136,0.12)] transition-colors hover:border-navy/70 hover:bg-navy/5"
          >
            Join The Waitlist
            <span aria-hidden="true" className="font-normal">
              →
            </span>
          </a>
        </div>
      </HeroCanvas>
    </section>
  );
}
