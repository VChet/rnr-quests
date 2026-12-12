export function convertToMs(value: number, unit: "seconds" | "minutes" | "hours"): number {
  const unitToMs = {
    seconds: 1000,
    minutes: 60 * 1000,
    hours: 60 * 60 * 1000
  };
  return value * unitToMs[unit];
}
