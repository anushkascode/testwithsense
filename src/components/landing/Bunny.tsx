import Image from "next/image";

/** Footer scene (dot pattern) size in Figma px; bunny boxes are relative to it. */
export const SCENE = { w: 1687, h: 484 };

export type BunnyProps = {
  index: number;
  x: number;
  y: number;
  w: number;
  h: number;
};

/** One pixel-art bunny, exported individually so each can hop on its own later. */
export function Bunny({ index, x, y, w, h }: BunnyProps) {
  return (
    <div
      data-animate="bunny"
      data-bunny={index}
      aria-hidden="true"
      className="absolute"
      style={{
        left: `${(x / SCENE.w) * 100}%`,
        top: `${(y / SCENE.h) * 100}%`,
        width: `${(w / SCENE.w) * 100}%`,
      }}
    >
      <Image
        src={`/images/footer/bunny-${index}.svg`}
        alt=""
        width={Math.round(w)}
        height={Math.round(h)}
        unoptimized
        className="h-auto w-full"
      />
    </div>
  );
}
