import Image from "next/image";
import { Bunny, SCENE, type BunnyProps } from "./Bunny";

/** Bunny boxes in Figma px, relative to the footer dot pattern's top-left. */
const bunnies: BunnyProps[] = [
  { index: 1, x: 126.3, y: 337.1, w: 89.9, h: 94.09 },
  { index: 2, x: 227, y: 337.1, w: 94.09, h: 94.09 },
  { index: 3, x: 331.8, y: 345.4, w: 94.09, h: 89.9 },
  { index: 4, x: 428.3, y: 320.3, w: 94.09, h: 106.68 },
  { index: 5, x: 524.8, y: 299.3, w: 136.04, h: 102.48 },
  { index: 6, x: 663.2, y: 337.1, w: 115.07, h: 89.9 },
];

const contact = ["1234 Address Way, City, State", "hello@testwithsenseai.com", "123-456-7890"];
const more = [
  { label: "About Us", href: "#team" },
  { label: "Join Mailing List", href: "#waitlist" },
  { label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      data-animate="footer"
      className="relative w-full overflow-hidden bg-navy-deep text-cream-dark"
    >
      <div className="relative mx-auto w-full max-w-[1728px] lg:aspect-[1728/799]">
        <div className="relative z-10 grid gap-10 px-gutter pt-16 lg:grid-cols-2 lg:gap-0 lg:pt-24">
          <Image
            data-animate="footer-logo"
            src="/images/footer/logo.svg"
            alt="Sense AI"
            width={472}
            height={89}
            unoptimized
            className="h-auto w-[min(100%,16rem)] lg:col-span-2 lg:w-[22rem]"
          />

          <address data-animate="footer-contact" className="not-italic lg:mt-14">
            <h2 className="text-xl font-bold">Contact Us</h2>
            <ul className="mt-4 flex flex-col gap-2 text-body text-cream-dark/85">
              {contact.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </address>

          <nav aria-label="More" data-animate="footer-more" className="lg:mt-14 lg:text-right">
            <h2 className="text-xl font-bold">More</h2>
            <ul className="mt-4 flex flex-col gap-2 text-body">
              {more.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-cream-dark/85 underline-offset-4 transition-colors hover:text-cream-dark hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          data-animate="footer-scene"
          className="relative mt-12 w-[200%] lg:absolute lg:top-[37.17%] lg:left-[1.215%] lg:mt-0 lg:w-[97.63%]"
          style={{ aspectRatio: `${SCENE.w} / ${SCENE.h}` }}
        >
          <Image
            data-animate="footer-pattern"
            src="/images/footer/pattern.svg"
            alt=""
            width={SCENE.w}
            height={SCENE.h}
            unoptimized
            className="absolute inset-0 size-full"
          />
          {bunnies.map((bunny) => (
            <Bunny key={bunny.index} {...bunny} />
          ))}
        </div>
      </div>
    </footer>
  );
}
