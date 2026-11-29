import { FounderCard, type FounderCardProps } from "./FounderCard";

/** Same transparent paperclip used on the info cards. */
const PAPERCLIP = "/images/what/paperclip.png";

const founders: FounderCardProps[] = [
  {
    name: "Val Whitten",
    photo: "/images/team/val-whitten.png",
    tagRotate: -7,
    decorations: [
      // Paperclip: Figma centre (32.6, 68.4) rel. photo, 107.27 × 179.31, rotated -32.73°
      { src: PAPERCLIP, x: 32.6 - 53.63, y: 68.4 - 89.66, w: 107.27, h: 179.31, rotate: -32.73 },
      { src: "/images/team/sparkle-left.svg", x: -63, y: 202, w: 57, h: 58 },
      { src: "/images/team/star-orange.svg", x: -45, y: 242, w: 78, h: 78 },
    ],
  },
  {
    name: "Manuela Berrio",
    photo: "/images/team/manuela-berrio.png",
    tagRotate: 5,
    tagOffset: 4,
    decorations: [{ src: "/images/team/stitches.svg", x: -66, y: 184, w: 89, h: 189, behind: true }],
  },
  {
    name: "Dong Yeop Lee",
    photo: "/images/team/dong-yeop-lee.png",
    tagRotate: -3,
    tagOffset: -4.5,
    decorations: [
      { src: "/images/team/tape.svg", x: 92, y: -54, w: 301, h: 138 },
      // Paperclip: Figma centre (270.4, 285.2) rel. photo, rotated 134.79°
      { src: PAPERCLIP, x: 270.4 - 53.63, y: 285.2 - 89.66, w: 107.27, h: 179.31, rotate: 134.79 },
      { src: "/images/team/sparkle-right.svg", x: 291, y: 276, w: 101, h: 101 },
    ],
  },
];

export function FoundingTeam() {
  return (
    <section
      id="team"
      data-animate="founding-team"
      className="mx-auto w-full max-w-[1728px] px-6 pt-section text-center"
    >
      <h2 data-animate="section-title" className="font-display text-display font-bold text-balance">
        Founding team
      </h2>
      <div className="mt-12 flex flex-col md:mt-16 items-center gap-16 lg:flex-row lg:justify-center lg:gap-[5.03vw]">
        {founders.map((founder) => (
          <FounderCard key={founder.name} {...founder} />
        ))}
      </div>
    </section>
  );
}
