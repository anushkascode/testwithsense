/**
 * The route the orange trail takes down the What Comes Back canvas, traced
 * through the centres of its link pieces (Figma px, canvas 1728 wide). It starts
 * under the dot field on the right, runs left past "A card for every call", down
 * the middle, left past "The report", back right along the bottom and ends under
 * the summary.
 */
const ROUTE: [number, number][] = [
  [1217, 340], [1217, 380], [1280, 443], [1343, 506], [1343, 576], [1284, 639], [1217, 701],
  [1128, 708], [1037, 701], [951, 699], [898, 746], [894, 835], [890, 923],
  [860, 1027], [820, 1107], [780, 1186], [712, 1207], [634, 1170], [554, 1126],
  [458, 1131], [381, 1180], [311, 1231], [298, 1301], [348, 1374], [398, 1447],
  [458, 1547], [495, 1630], [534, 1707], [600, 1731], [680, 1694], [761, 1655],
  [860, 1659], [933, 1713], [1006, 1759], [1076, 1746], [1130, 1707],
  [1205, 1766], [1266, 1831], [1326, 1896], [1324, 1967], [1262, 2027], [1193, 2087],
];

/** Cumulative length at each waypoint, normalised so the route runs 0 → 1. */
const AT = (() => {
  const acc = [0];
  for (let i = 1; i < ROUTE.length; i++) {
    const [ax, ay] = ROUTE[i - 1];
    const [bx, by] = ROUTE[i];
    acc.push(acc[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  const total = acc[acc.length - 1];
  return acc.map((l) => l / total);
})();

/** How far along the route (0–1) the point nearest to (x, y) is. */
export function routePosition(x: number, y: number): number {
  let best = Infinity;
  let at = 0;
  for (let i = 1; i < ROUTE.length; i++) {
    const [ax, ay] = ROUTE[i - 1];
    const [bx, by] = ROUTE[i];
    const dx = bx - ax;
    const dy = by - ay;
    const k = Math.min(Math.max(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0), 1);
    const d = Math.hypot(ax + dx * k - x, ay + dy * k - y);
    if (d < best) {
      best = d;
      at = AT[i - 1] + (AT[i] - AT[i - 1]) * k;
    }
  }
  return at;
}

/**
 * How far along the route (0–1) a reader has got once the reading line sits at
 * canvas height `y`: the furthest point on the route at or above the line.
 * Past the end of the route it returns 1.
 */
export function routeReach(y: number): number {
  let reach = 0;
  for (let i = 1; i < ROUTE.length; i++) {
    const [, ay] = ROUTE[i - 1];
    const [, by] = ROUTE[i];
    if (ay <= y && by <= y) reach = AT[i];
    else if (ay <= y) {
      // Leg heads down across the line: reach the crossing point.
      reach = AT[i - 1] + (AT[i] - AT[i - 1]) * ((y - ay) / (by - ay));
    } else if (by <= y) {
      // Leg climbs back up across the line: its end is above it.
      reach = AT[i];
    }
  }
  return reach;
}
