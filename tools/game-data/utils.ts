import { SyntaxValidator } from "fast-xml-validator";
import type { XMLParser } from "fast-xml-parser";

export type XmlRecord = Record<string, unknown>;

export function isRecord(value: unknown): value is XmlRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asRecords(value: unknown): XmlRecord[] {
  if (Array.isArray(value)) return value.filter(isRecord);
  return isRecord(value) ? [value] : [];
}

export function children(parent: XmlRecord, name: string): XmlRecord[] {
  return asRecords(parent[name]);
}

export function parseXml(xml: string, file: string, parser: XMLParser): XmlRecord {
  const sourceXml = xml.replace(/^\?xml/, "<?xml");
  try {
    SyntaxValidator.validate(sourceXml);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid XML in ${file}: ${message}`, { cause: error });
  }

  const parsed: unknown = parser.parse(sourceXml);
  if (!isRecord(parsed)) throw new Error(`Expected an XML root element in ${file}.`);

  return parsed;
}
