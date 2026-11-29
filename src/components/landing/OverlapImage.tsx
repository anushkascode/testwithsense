import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { desktopVars, type DesignBox } from "./canvas";

export type OverlapImageProps = {
  /** Static import, so Next reads the true pixel size (and aspect ratio) from the file. */
  src: StaticImageData;
  /** Figma position inside the hero canvas (lg and up). */
  desktop: DesignBox;
  /** Mobile placement: x and w as % of hero width; anchored to top or bottom edge. */
  mobile: { x: string; w: string; top?: string; bottom?: string };
  canvasHeight: number;
  /** Load immediately (top-row collages, visible on arrival) instead of lazily. */
  eager?: boolean;
};

/**
 * One of the torn-paper floral collages scattered around the hero copy.
 *
 * Cursor motion (parallax, shrink, fade-up) is driven by <HeroCanvas> on the
 * inner `overlap-image-hover` layer, so the outer `data-animate="overlap-image"`
 * wrapper stays free for entrance/scroll animations. Without that motion
 * (touch, reduced motion) the CSS hover only brightens the collage.
 */
export function OverlapImage({
  src,
  desktop,
  mobile,
  canvasHeight,
  eager,
}: OverlapImageProps) {
  const style = {
    ...desktopVars(desktop, canvasHeight),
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
        className="pointer-events-auto opacity-85 transition-opacity duration-500 will-change-transform hover:opacity-100 in-data-[motion=on]:transition-none"
      >
        <Image
          src={src}
          alt=""
          loading={eager ? "eager" : undefined}
          sizes="(min-width: 1024px) 20vw, 32vw"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
