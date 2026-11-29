import Image from "next/image";
import type { CSSProperties } from "react";

export type NodePathProps = {
  src: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
};

/** One orange molecule-style trail (or dot field) — exported straight from Figma as SVG. */
export function NodePath({ src, width, height, className = "", style }: NodePathProps) {
  return (
    <div data-animate="node-path" aria-hidden="true" style={style} className={`pointer-events-none ${className}`}>
      <Image src={src} alt="" width={width} height={height} unoptimized className="h-auto w-full" />
    </div>
  );
}
