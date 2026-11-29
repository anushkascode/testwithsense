import type { CSSProperties } from "react";
import type { TrailSvg } from "./trailPieces";
import { routePosition } from "./trailRoute";

/**
 * One orange trail, drawn inline so each dot and link can light up on its own.
 * Every piece carries `--t`, its position (0–1) along the route; <TrailCanvas>
 * moves `--head` along the route and `trail-piece` in globals.css does the rest.
 */
export function TrailPath({ trail, className = "", style }: { trail: TrailSvg; className?: string; style?: CSSProperties }) {
  const ts = trail.pieces.map((p) => routePosition(p.cx, p.cy));
  return (
    <svg
      data-animate="node-path"
      data-tmin={Math.min(...ts).toFixed(4)}
      data-tmax={Math.max(...ts).toFixed(4)}
      aria-hidden="true"
      viewBox={`0 0 ${trail.width} ${trail.height}`}
      width={trail.width}
      height={trail.height}
      fill="#FB8723"
      style={style}
      className={`pointer-events-none h-auto overflow-visible ${className}`}
    >
      {trail.pieces.map((p, i) => (
        <path
          key={i}
          d={p.d}
          data-animate="trail-piece"
          data-cx={p.cx}
          data-cy={p.cy}
          className="trail-piece"
          style={{ "--t": ts[i].toFixed(4) } as CSSProperties}
        />
      ))}
    </svg>
  );
}
