import Image from "next/image";

const links = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#what-comes-back", label: "What Comes Back" },
  { href: "#questions", label: "Questions" },
];

/** Sticky top bar: translucent cream with a hairline so content reads cleanly beneath it. */
export function Navbar() {
  return (
    <header
      data-animate="navbar"
      className="sticky top-0 z-50 w-full bg-cream/90 shadow-[0_1px_0_rgba(0,28,136,0.08)] backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-[1728px] items-center justify-between px-nav-x py-3 md:py-4">
        <div className="flex items-center gap-10 lg:gap-12">
          <a href="#top" aria-label="Sense AI home" data-animate="navbar-logo" className="flex items-center gap-2.5">
            <Image src="/images/brand/logo-mark.svg" alt="" width={23} height={36} unoptimized className="h-7 w-auto md:h-8" />
            <Image
              src="/images/brand/wordmark.svg"
              alt="Sense AI"
              width={153}
              height={31}
              unoptimized
              className="h-6 w-auto md:h-[1.6875rem]"
            />
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 text-body whitespace-nowrap">
              {links.map((link) => (
                <li key={link.href} data-animate="navbar-link">
                  <a
                    href={link.href}
                    className="text-navy/80 underline-offset-4 transition-colors hover:text-navy hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <a
          href="#contact"
          data-animate="navbar-cta"
          className="inline-flex min-h-11 items-center rounded-lg bg-orange px-5 text-body leading-none font-bold whitespace-nowrap text-white shadow-[0_1px_2px_rgba(0,0,0,0.2),0_2px_6px_rgba(250,115,0,0.25)] transition-colors hover:bg-orange/90"
        >
          Book A Demo
        </a>
      </div>
    </header>
  );
}
