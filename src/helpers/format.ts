export function round(value: number, decimalPlaces = 2): number {
  const factor = 10 ** decimalPlaces;
  return Math.round(value * factor) / factor;
}

export function convertToMs(value: number, unit: "seconds" | "minutes" | "hours"): number {
  const unitToMs = {
    seconds: 1000,
    minutes: 60 * 1000,
    hours: 60 * 60 * 1000
  };
  return value * unitToMs[unit];
}
