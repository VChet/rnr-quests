export const MARKER_SIZE = 42;
export const MARKER_HALF_SIZE = MARKER_SIZE / 2;

export const MARKER_TRIANGLE_PATH = [
  `M ${-MARKER_HALF_SIZE} ${-MARKER_SIZE / 4}`,
  `L ${MARKER_HALF_SIZE} ${-MARKER_SIZE / 4}`,
  `L 0 ${MARKER_HALF_SIZE}`,
  "Z"
].join(" ");

const unionHalfSize = MARKER_HALF_SIZE;
const unionCutSize = MARKER_SIZE * (3.3 / 16);
export const MARKER_UNION_POINTS = [
  [-unionCutSize, -unionHalfSize],
  [unionCutSize, -unionHalfSize],
  [unionHalfSize, -unionCutSize],
  [unionHalfSize, unionCutSize],
  [unionCutSize, unionHalfSize],
  [-unionCutSize, unionHalfSize],
  [-unionHalfSize, unionCutSize],
  [-unionHalfSize, -unionCutSize]
].map(([x, y]) => `${x},${y}`).join(" ");
