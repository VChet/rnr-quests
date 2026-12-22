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
