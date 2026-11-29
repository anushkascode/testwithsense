import Image from "next/image";
import type { CSSProperties } from "react";
import { DESIGN_WIDTH, desktopVars, type DesignBox } from "./canvas";

export type OverlapImageProps = {
  src: string;
  /** Intrinsic export size (1x), used for aspect ratio. */
  width: number;
  height: number;
  /** Figma position inside the hero canvas (lg and up). */
  desktop: DesignBox;
  /** Mobile placement: x and w as % of hero width; anchored to top or bottom edge. */
  mobile: { x: string; w: string; top?: string; bottom?: string };
  canvasHeight: number;
  priority?: boolean;
};

/** How far (px) a collage drifts on hover, away from the centre of the hero copy. */
const HOVER_SHIFT = 10;

/** Unit vector from the hero canvas centre to this collage's centre, scaled to HOVER_SHIFT. */
function hoverShift(box: DesignBox, width: number, height: number, canvasHeight: number) {
  const cx = box.x + box.w / 2;
  const cy = box.y + (box.w * height) / width / 2;
  const dx = cx - DESIGN_WIDTH / 2;
  const dy = cy - canvasHeight / 2;
  const len = Math.hypot(dx, dy) || 1;
  return {
    "--hx": `${((dx / len) * HOVER_SHIFT).toFixed(1)}px`,
    "--hy": `${((dy / len) * HOVER_SHIFT).toFixed(1)}px`,
  };
}

/**
 * One of the torn-paper floral collages scattered around the hero copy.
 *
 * Hover (pointer devices only): grows slightly, fades up to full opacity and
 * drifts outward. The motion lives on the inner layer so the outer
 * `data-animate="overlap-image"` wrapper stays free for entrance/scroll animations.
 */
export function OverlapImage({
  src,
  width,
  height,
  desktop,
  mobile,
  canvasHeight,
  priority,
}: OverlapImageProps) {
  const style = {
    ...desktopVars(desktop, canvasHeight),
    ...hoverShift(desktop, width, height, canvasHeight),
    "--mx": mobile.x,
    "--mw": mobile.w,
    "--mt": mobile.top ?? "auto",
    "--mb": mobile.bottom ?? "auto",
  } as CSSProperties;

  return (
    <div
      data-animate="overlap-image"
      style={style}
      className="pointer-events-none absolute top-(--mt) bottom-(--mb) left-(--mx) w-(--mw) hover:z-[5] lg:top-(--dy) lg:bottom-auto lg:left-(--dx) lg:w-(--dw)"
    >
      <div
        data-animate="overlap-image-hover"
        className="pointer-events-auto opacity-85 transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:translate-x-(--hx) hover:translate-y-(--hy) hover:scale-106 hover:opacity-100 motion-reduce:hover:translate-none motion-reduce:hover:scale-100"
      >
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          priority={priority}
          sizes="(min-width: 1024px) 20vw, 32vw"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
