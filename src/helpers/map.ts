export const MARKER_SIZE = 42;

export function composeCrossPath(size = MARKER_SIZE): string {
  const half = size / 2;
  return [
    `M ${-half} 0`,
    `H ${half}`,
    `M 0 ${-half}`,
    `V ${half}`
  ].join("");
}

export function composeTrianglePath(size = MARKER_SIZE): string {
  const half = size / 2;
  return [
    `M ${-half} ${-MARKER_SIZE / 4}`,
    `L ${half} ${-MARKER_SIZE / 4}`,
    `L 0 ${half}`,
    "Z"
  ].join(" ");
}
