import { desktopVars, type DesignBox } from "./canvas";
import { InfoCard, layoutClipBottom, layoutClipTop } from "./InfoCard";
import { NodePath } from "./NodePath";

/** Figma canvas for this section: from the dot field (y=2257) to the summary box (y=4172). */
const CANVAS_H = 1915;

/** Desktop: absolutely placed on the canvas. Mobile: stacked in a column. */
const placed = "lg:absolute lg:left-(--dx) lg:top-(--dy) lg:w-(--dw)";

const dotFields = [
  { src: "/images/how/dots-left.svg", width: 824, height: 333, box: { x: 30, y: 15, w: 824 } },
  { src: "/images/how/dots-right.svg", width: 824, height: 342, box: { x: 874, y: 0, w: 824 } },
];

/** Orange node trails, in Figma order. `mobile` paths stay visible between stacked cards. */
const paths: { src: string; width: number; height: number; box: DesignBox; mobileOrder?: string }[] = [
  { src: "/images/what/path-1.svg", width: 287, height: 421, box: { x: 1186, y: 349, w: 287 }, mobileOrder: "order-3" },
  { src: "/images/what/path-2.svg", width: 645, height: 621, box: { x: 702, y: 347, w: 645 } },
  { src: "/images/what/path-3.svg", width: 444, height: 357, box: { x: 513, y: 988, w: 444 } },
  { src: "/images/what/path-4.svg", width: 317, height: 426, box: { x: 178, y: 1058, w: 317 } },
  { src: "/images/what/path-5.svg", width: 448, height: 366, box: { x: 353, y: 1506, w: 448 } },
  { src: "/images/what/path-6.svg", width: 367, height: 306, box: { x: 821, y: 1574, w: 367 } },
  { src: "/images/what/path-7.svg", width: 263, height: 395, box: { x: 1161, y: 1734, w: 263 }, mobileOrder: "order-5" },
];

/** Card centre + width in Figma px (the first card is drawn ~7% larger). */
const cardBox = (cx: number, cy: number, w: number): DesignBox => ({
  x: cx - w / 2,
  y: cy - (w * 316.12) / 447.08 / 2,
  w,
});

export function WhatComesBack() {
  return (
    <section id="what-comes-back" data-animate="what-comes-back" className="mx-auto w-full max-w-[1728px]">
      <div
        data-animate="node-canvas"
        className="relative mt-6 flex flex-col items-center gap-12 px-6 lg:block lg:aspect-[1728/1915] lg:px-0"
      >
        <div className="order-1 -mx-6 flex w-[calc(100%+3rem)] lg:contents">
          {dotFields.map((dots) => (
            <NodePath
              key={dots.src}
              src={dots.src}
              width={dots.width}
              height={dots.height}
              style={desktopVars(dots.box, CANVAS_H)}
              className={`w-1/2 ${placed}`}
            />
          ))}
        </div>

        {paths.map((path) => (
          <NodePath
            key={path.src}
            src={path.src}
            width={path.width}
            height={path.height}
            style={desktopVars(path.box, CANVAS_H)}
            className={
              path.mobileOrder
                ? `${path.mobileOrder} w-[45%] max-w-[13rem] ${placed}`
                : `hidden lg:block ${placed}`
            }
          />
        ))}

        <InfoCard
          tone="sky"
          title="A card for every call"
          body="Each call posts as soon as it's reviewed: how long it ran and what happened, in plain words."
          bodyClassName="text-navy"
          rotate={-11.25}
          layout={{ ...layoutClipTop, body: { left: 34.6, top: 121, width: 396, align: "left", size: 28 } }}
          style={desktopVars(cardBox(515.9, 712.6, 478.29), CANVAS_H)}
          className={`order-2 z-10 w-[min(100%,26rem)] ${placed}`}
        />
        <InfoCard
          tone="plum"
          title="Every session, raw"
          body="A spreadsheet with a row per call: minutes, time on screen, the longest pause and the tester's own words."
          bodyClassName="text-cream/80"
          rotate={8.69}
          layout={{ ...layoutClipBottom, body: { right: 28, top: 100, width: 398, align: "right", size: 30 } }}
          style={desktopVars(cardBox(1246.3, 1296.5, 447.08), CANVAS_H)}
          className={`order-4 z-10 w-[min(100%,26rem)] ${placed}`}
        />
        <InfoCard
          tone="cobalt"
          title="The report"
          body="A written report as PDF and Markdown, built from every reviewed call, ready to paste into a doc or a prompt."
          bodyClassName="text-cream/80"
          rotate={-3.52}
          layout={{ ...layoutClipBottom, body: { left: 37, top: 90, width: 382, align: "left", size: 30 } }}
          style={desktopVars(cardBox(518.3, 1630.8, 447.08), CANVAS_H)}
          className={`order-6 z-10 w-[min(100%,26rem)] ${placed}`}
        />
      </div>

      <div className="px-6 lg:px-0">
        {/* Solid cream panel also masks the tail of the last node path on desktop. */}
        <div
          data-animate="summary"
          className="relative z-[5] mx-auto mt-16 flex w-full max-w-[1156px] justify-center rounded-xl bg-cream py-6 lg:mt-0 lg:w-[66.9vw]"
        >
          <div className="max-w-[44rem] text-lead text-pretty">
            <p>
              Not a dashboard of opinions: the calls, the report and every session, so you can check the work
              yourself.
            </p>
            <p className="mt-6 text-body text-navy/75">
              Sense AI is the user <strong className="font-bold text-navy">research partner</strong> for teams
              building AI products. Instead of asking founders to organize research themselves or rely on simulated
              users, Sense runs the test with <strong className="font-bold text-navy">real people</strong> and
              returns <strong className="font-bold text-navy">human-reviewed findings</strong> directly to the
              workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
