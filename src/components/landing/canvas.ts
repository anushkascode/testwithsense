import type { CSSProperties } from "react";

/** Width of the Figma frame every desktop coordinate is measured against. */
export const DESIGN_WIDTH = 1728;

export const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

/** A rectangle in Figma pixels, relative to the top-left of its section canvas. */
export type DesignBox = { x: number; y: number; w: number };

/**
 * CSS variables consumed by `lg:left-(--dx) lg:top-(--dy) lg:w-(--dw)` so an
 * element sits exactly where it does in Figma inside a section canvas
 * of `canvasHeight` design pixels.
 */
export function desktopVars(box: DesignBox, canvasHeight: number): CSSProperties {
  return {
    "--dx": pct(box.x, DESIGN_WIDTH),
    "--dy": pct(box.y, canvasHeight),
    "--dw": pct(box.w, DESIGN_WIDTH),
  } as CSSProperties;
}
