export const NumberFormatter = new Intl.NumberFormat("ru-RU");
export const PercentFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
export const ByteFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });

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

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  const units = ["КБ", "МБ", "ГБ"];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${ByteFormatter.format(value)} ${units[unitIndex]}`;
}

export function toArray<T>(payload: T | T[]): T[] {
  if (payload === null || payload === undefined) return [];
  return Array.isArray(payload) ? payload : [payload];
}
