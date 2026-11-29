import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * Card geometry, in Figma pixels of the base 447.08 × 316.12 card. Every length is
 * rendered as `calc(var(--u) * n)` where --u = 1/447 of the card's width, so a
 * card keeps its proportions at any size (container query units).
 */
const PAPER = { w: 389.2, h: 472.24 };
const CLIP = { w: 73.94, h: 123.6 };

const u = (n: number) => `calc(var(--u) * ${n})`;

type TextBox = { top: number; width: number; left?: number; right?: number; align: "left" | "right" };

export type InfoCardLayout = {
  /** Centre of the torn paper backing; paper sits rotated 90° behind the card. */
  paper: { cx: number; cy: number };
  /** Centre and rotation (deg) of the paperclip. */
  clip: { cx: number; cy: number; rotate: number };
  title: TextBox;
  body: TextBox & { size: number };
};

/** "A card for every call": paper trails off to the right, clip top-left, title at the bottom. */
export const layoutClipTop: Omit<InfoCardLayout, "body"> = {
  paper: { cx: 261, cy: 153 },
  clip: { cx: 66.7, cy: 49.6, rotate: -31.4 },
  title: { left: 39.3, top: 230.5, width: 408, align: "left" },
};

/** "Every session, raw" / "The report": paper below-left, clip bottom-left, title top-right. */
export const layoutClipBottom: Omit<InfoCardLayout, "body"> = {
  paper: { cx: 201.2, cy: 193.4 },
  clip: { cx: 5.6, cy: 230.4, rotate: -156.8 },
  title: { right: 36, top: 26.3, width: 408, align: "right" },
};

const tones = {
  sky: "bg-sky",
  plum: "bg-plum",
  cobalt: "bg-cobalt",
} as const;

export type InfoCardProps = {
  title: string;
  body: string;
  tone: keyof typeof tones;
  layout: InfoCardLayout;
  /** Tailwind text colour class for the body copy. */
  bodyClassName: string;
  /** Card tilt in degrees (CSS direction). */
  rotate: number;
  className?: string;
  style?: CSSProperties;
};

function textBoxStyle(box: TextBox): CSSProperties {
  return {
    top: u(box.top),
    width: u(box.width),
    left: box.left !== undefined ? u(box.left) : undefined,
    right: box.right !== undefined ? u(box.right) : undefined,
    textAlign: box.align,
  };
}

/**
 * Card states, driven by <TrailCanvas> through `data-state`:
 *  • ahead (still below the fold): faded, lower and tilted further than designed;
 *  • reached (no state): settles into its designed spot and tilt — fully readable;
 *  • hover: straightens out (--tilt-k: 0) and lifts above its neighbours.
 * The tilt layer scales its rotation by --tilt-k. Without JS a card is "reached".
 */
const cardMotion = [
  "[--tilt-k:1]",
  "[transition:opacity_700ms_cubic-bezier(0.22,1,0.36,1),translate_700ms_cubic-bezier(0.22,1,0.36,1),scale_300ms_cubic-bezier(0.22,1,0.36,1)]",
  "data-[state=ahead]:translate-y-12 data-[state=ahead]:opacity-25 data-[state=ahead]:[--tilt-k:1.8]",
  "hover:z-30 hover:scale-[1.03] hover:[--tilt-k:0]",
  "motion-reduce:transition-none",
].join(" ");

/** Coloured card on a torn paper backing with a paperclip — the "what comes back" deliverables. */
export function InfoCard({ title, body, tone, layout, bodyClassName, rotate, className = "", style }: InfoCardProps) {
  return (
    <article
      data-animate="info-card"
      style={style}
      className={`@container relative aspect-[447.08/316.12] [--u:calc(100cqw/447.08)] ${cardMotion} ${className}`}
    >
      <div
        data-animate="info-card-tilt"
        className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `rotate(calc(var(--tilt-k, 1) * ${rotate}deg))` }}
      >
        {/* Torn paper backing */}
        <div
          data-animate="info-card-paper"
          aria-hidden="true"
          className="absolute overflow-hidden"
          style={{
            width: u(PAPER.w),
            height: u(PAPER.h),
            left: u(layout.paper.cx - PAPER.w / 2),
            top: u(layout.paper.cy - PAPER.h / 2),
            transform: "rotate(90deg)",
          }}
        >
          <Image
            src="/images/what/ripped-paper.png"
            alt=""
            width={736}
            height={1308}
            sizes="(min-width: 1024px) 26vw, 90vw"
            className="absolute top-[-26.2%] left-0 h-[146.47%] w-full max-w-none"
          />
        </div>

        {/* Card face */}
        <div
          data-animate="info-card-face"
          className={`absolute inset-0 ${tones[tone]}`}
          style={{ borderRadius: u(40.57), boxShadow: "0 3.25px 3.25px rgba(0,0,0,0.25)" }}
        />

        <h3
          data-animate="info-card-title"
          className="absolute font-display font-normal text-cream"
          style={{ ...textBoxStyle(layout.title), fontSize: u(38.95), lineHeight: 1.333 }}
        >
          {title}
        </h3>
        <p
          data-animate="info-card-body"
          className={`absolute ${bodyClassName}`}
          style={{ ...textBoxStyle(layout.body), fontSize: u(layout.body.size), lineHeight: 1.2 }}
        >
          {body}
        </p>

        {/* Paperclip */}
        <div
          data-animate="info-card-clip"
          aria-hidden="true"
          className="absolute"
          style={{
            width: u(CLIP.w),
            height: u(CLIP.h),
            left: u(layout.clip.cx - CLIP.w / 2),
            top: u(layout.clip.cy - CLIP.h / 2),
            transform: `rotate(${layout.clip.rotate}deg)`,
          }}
        >
          <Image
            src="/images/what/paperclip.png"
            alt=""
            width={871}
            height={1456}
            sizes="80px"
            className="size-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}

