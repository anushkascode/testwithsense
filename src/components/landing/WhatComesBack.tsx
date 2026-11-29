import { desktopVars, type DesignBox } from "./canvas";
import { InfoCard, layoutClipBottom, layoutClipTop } from "./InfoCard";
import { NodePath } from "./NodePath";
import { TrailCanvas } from "./TrailCanvas";
import { TrailPath } from "./TrailPath";
import { trailSvgs } from "./trailPieces";
import { ScrollWords } from "./ScrollWords";

/** Figma canvas for this section: from the dot field (y=2257) to the summary box (y=4172). */
const CANVAS_H = 1915;

/** Desktop: absolutely placed on the canvas. Mobile: stacked in a column. */
const placed = "lg:absolute lg:left-(--dx) lg:top-(--dy) lg:w-(--dw)";

const dotFields = [
  { src: "/images/how/dots-left.svg", width: 824, height: 333, box: { x: 30, y: 15, w: 824 } },
  { src: "/images/how/dots-right.svg", width: 824, height: 342, box: { x: 874, y: 0, w: 824 } },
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
      <TrailCanvas className="relative mt-6 flex flex-col items-center gap-12 px-6 lg:block lg:aspect-[1728/1915] lg:px-0">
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

        {/* The orange trail: a path to follow down past each card. Lights up as you scroll. */}
        {trailSvgs.map((trail) => (
          <TrailPath
            key={`${trail.x},${trail.y}`}
            trail={trail}
            style={desktopVars({ x: trail.x, y: trail.y, w: trail.width }, CANVAS_H)}
            className={
              trail.mobileOrder
                ? `${trail.mobileOrder} w-[45%] max-w-[13rem] ${placed}`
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
      </TrailCanvas>

      <div className="px-6 lg:px-0">
        {/* Solid cream panel also masks the tail of the last node path on desktop. */}
        <div
          data-animate="summary"
          className="relative z-[5] mx-auto mt-16 flex w-full max-w-[1156px] justify-center rounded-xl bg-cream py-6 lg:mt-0 lg:w-[66.9vw]"
        >
          <ScrollWords
            className="max-w-[44rem] text-lead text-pretty"
            paragraphs={[
              {
                segments: [
                  "Not a dashboard of opinions: the calls, the report and every session, so you can check the work yourself.",
                ],
              },
              {
                className: "mt-6 text-body text-navy/75",
                segments: [
                  "Sense AI is the user ",
                  { strong: "research partner" },
                  " for teams building AI products. Instead of asking founders to organize research themselves or rely on simulated users, Sense runs the test with ",
                  { strong: "real people" },
                  " and returns ",
                  { strong: "human-reviewed findings" },
                  " directly to the workflow.",
                ],
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
