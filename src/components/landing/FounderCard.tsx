import Image from "next/image";

/** Figma size of each portrait; decoration coordinates are relative to its top-left. */
const PHOTO = { w: 314, h: 345 };
const pctX = (n: number) => `${(n / PHOTO.w) * 100}%`;
const pctY = (n: number) => `${(n / PHOTO.h) * 100}%`;

export type Decoration = {
  src: string;
  /** Position and size in Figma px relative to the photo's top-left corner. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Render underneath the photo instead of on top. */
  behind?: boolean;
  /** Rotation in degrees (CSS direction). Rotated decorations use the raw, transparent
   *  source image sized to its unrotated box (x/y/w/h) and rotate around their centre. */
  rotate?: number;
};

export type FounderCardProps = {
  name: string;
  photo: string;
  /** Name-tag tilt (deg) and horizontal nudge (Figma px). The figure reserves bottom padding for the overhanging tag. */
  tagRotate: number;
  tagOffset?: number;
  decorations?: Decoration[];
};

/** Portrait with a tilted butter name tag and scrapbook bits (clips, tape, sparkles). */
export function FounderCard({ name, photo, tagRotate, tagOffset = 0, decorations = [] }: FounderCardProps) {
  return (
    <figure data-animate="founder-card" className="relative w-[min(72vw,314px)] shrink-0 pb-[20%] lg:w-[18.17vw] lg:max-w-[314px]">
      <div className="relative aspect-[314/345]">
        {decorations.map((d) => (
          <div
            key={d.src + d.x}
            data-animate="founder-decoration"
            aria-hidden="true"
            className={`pointer-events-none absolute ${d.behind ? "z-0" : "z-20"}`}
            style={{
              left: pctX(d.x),
              top: pctY(d.y),
              width: pctX(d.w),
              height: d.rotate !== undefined ? pctY(d.h) : undefined,
              transform: d.rotate !== undefined ? `rotate(${d.rotate}deg)` : undefined,
            }}
          >
            {d.rotate !== undefined ? (
              <Image src={d.src} alt="" fill sizes="10vw" className="object-cover" />
            ) : (
              <Image
                src={d.src}
                alt=""
                width={Math.round(d.w)}
                height={Math.round(d.h)}
                unoptimized={d.src.endsWith(".svg")}
                sizes="15vw"
                className="h-auto w-full"
              />
            )}
          </div>
        ))}

        <Image
          data-animate="founder-photo"
          src={photo}
          alt={`Portrait of ${name}`}
          fill
          sizes="(min-width: 1024px) 18vw, 72vw"
          className="relative z-10 object-cover transition-[rotate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-2 motion-reduce:transition-none"
        />

        <figcaption
          data-animate="founder-name"
          className="absolute z-10 w-[95.5%] bg-butter px-[0.5em] py-[0.444em] text-center font-display text-name whitespace-nowrap text-plum italic lg:text-[min(2.083vw,2.25rem)]"
          style={{
            left: `calc(50% + ${pctX(tagOffset)})`,
            top: pctY(334.5),
            transform: `translateX(-50%) rotate(${tagRotate}deg)`,
          }}
        >
          {name}
        </figcaption>
      </div>
    </figure>
  );
}
