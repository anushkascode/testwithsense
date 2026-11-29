import Image from "next/image";
import type { CSSProperties } from "react";

/** Footer scene (dot pattern) size in Figma px; bunny boxes are relative to it. */
export const SCENE = { w: 1687, h: 484 };

export type BunnyFrame = {
  /** Which hop frame (1–6) this is: bunny-1.svg … bunny-6.svg. */
  index: number;
  x: number;
  y: number;
  w: number;
  h: number;
};

/* ---------------------------------------------------------------------------
 * The six Figma bunnies are the frames of one hop (sit, rise, crouch, push off,
 * leap, land), all facing right. Repeating that cycle end to end across the
 * scene and showing one frame at a time reads as a single bunny hopping from
 * the left edge to the right edge; then it vanishes and the run starts over.
 * ------------------------------------------------------------------------- */

/** Seconds each frame owns. A frame fades in over FADE, holds, then fades out over FADE as the next fades in. */
const SLOT = 0.22;
const FADE = 0.1;
/** Empty slots after the bunny leaves the right edge, before it re-enters on the left. */
const GAP_SLOTS = 3;
/** Distance (Figma px) from frame 6 to the next cycle's frame 1: about one ordinary hop. */
const WRAP = 105;
/** Where the first frame 1 sits: just entering from the left edge. */
const START_X = -40;

/** Lay the hop cycle end to end from START_X until the bunny leaves the scene. */
function runFrames(cycle: BunnyFrame[]): BunnyFrame[] {
  const first = cycle[0].x;
  const last = cycle[cycle.length - 1];
  const stride = last.x + WRAP - first;
  const frames: BunnyFrame[] = [];
  for (let c = 0; ; c++) {
    for (const f of cycle) {
      const x = START_X + c * stride + (f.x - first);
      if (x >= SCENE.w) return frames;
      frames.push({ ...f, x });
    }
  }
}

const pct = (n: number) => `${(n * 100).toFixed(3)}%`;

function FrameImage({ frame, className, style }: { frame: BunnyFrame; className: string; style?: CSSProperties }) {
  return (
    <div
      data-animate="bunny"
      data-bunny={frame.index}
      className={`absolute ${className}`}
      style={{
        left: `${(frame.x / SCENE.w) * 100}%`,
        top: `${(frame.y / SCENE.h) * 100}%`,
        width: `${(frame.w / SCENE.w) * 100}%`,
        ...style,
      }}
    >
      <Image
        src={`/images/footer/bunny-${frame.index}.svg`}
        alt=""
        width={Math.round(frame.w)}
        height={Math.round(frame.h)}
        unoptimized
        className="h-auto w-full"
      />
    </div>
  );
}

/**
 * The hopping bunny. With motion allowed, the frames play in turn across the
 * scene on a CSS loop (no JS). With reduced motion, the six frames stand still
 * at their Figma positions.
 */
export function BunnyRun({ cycle }: { cycle: BunnyFrame[] }) {
  const frames = runFrames(cycle);
  const period = (frames.length + GAP_SLOTS) * SLOT;
  // Keyframe stops depend on the loop length, so they're generated with it.
  const keyframes = `@keyframes bunny-hop{0%{opacity:0}${pct(FADE / period)}{opacity:1}${pct(SLOT / period)}{opacity:1}${pct((SLOT + FADE) / period)}{opacity:0}100%{opacity:0}}`;

  return (
    <div data-animate="bunny-run" aria-hidden="true" className="absolute inset-0">
      {/* href + precedence: React hoists this into <head> once. */}
      <style href="bunny-hop" precedence="default">
        {keyframes}
      </style>
      {frames.map((frame, i) => (
        <FrameImage
          key={i}
          frame={frame}
          className="opacity-0 motion-reduce:hidden"
          style={{ animation: `bunny-hop ${period}s linear ${i * SLOT}s infinite both` }}
        />
      ))}
      {cycle.map((frame) => (
        <FrameImage key={`still-${frame.index}`} frame={frame} className="hidden motion-reduce:block" />
      ))}
    </div>
  );
}
