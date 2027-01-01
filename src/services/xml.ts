import { XMLParser, XMLValidator, type validationOptions, type X2jOptions } from "fast-xml-parser";
import { XmlParseError } from "@/classes/XmlParseError";
import { toArray } from "@/helpers/format";

const ATTRIBUTE_PREFIX = "@_";

type XmlRecord = Record<string, unknown>;

const parserOptions = {
  ignoreAttributes: false,
  ignoreDeclaration: true,
  attributeNamePrefix: ATTRIBUTE_PREFIX,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: false
} as const satisfies X2jOptions;

const xmlParser = new XMLParser(parserOptions);

function validateXml(xml: string, options: validationOptions = {}) {
  return XMLValidator.validate(xml, { allowBooleanAttributes: true, ...options }); // eslint-disable-line ts/no-deprecated
}

function isRecord(value: unknown): value is XmlRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asRecords(value: unknown): XmlRecord[] {
  return toArray(value).filter(isRecord);
}

export function child(parent: unknown, name: string): unknown | null {
  if (!isRecord(parent)) return null;
  const value = parent[name];
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export function children(parent: unknown, name: string): unknown[] {
  if (!isRecord(parent)) return [];
  return toArray(parent[name] as unknown);
}

export function attribute(parent: unknown, name: string): string | null {
  if (!isRecord(parent)) return null;
  const value = parent[`${ATTRIBUTE_PREFIX}${name}`];
  return typeof value === "string" ? decodeString(value) : null;
}

export function attributes(parent: unknown): Record<string, string> {
  if (!isRecord(parent)) return {};
  return Object.fromEntries(
    Object.entries(parent)
      .filter(([key, value]) => key.startsWith(ATTRIBUTE_PREFIX) && typeof value === "string")
      .map(([key, value]) => [key.slice(ATTRIBUTE_PREFIX.length), decodeString(value as string)])
  );
}

export function decodeString(payload: string): string {
  return payload.replace(
    /&#(?:x([0-9a-f]+)|(\d+));/gi,
    (_, hex, dec) => String.fromCodePoint(Number.parseInt(hex ?? dec, hex ? 16 : 10))
  );
}

/** Return an element's text, whether fast-xml-parser represented it as a string or #text. */
export function text(parent: unknown, name?: string): string | undefined {
  const value = name === undefined ? parent : child(parent, name);
  if (typeof value === "string") return decodeString(value);
  if (!isRecord(value)) return undefined;
  const textValue = value["#text"];
  return typeof textValue === "string" ? decodeString(textValue) : undefined;
}

export function firstChild(parent: unknown): unknown | null {
  if (!isRecord(parent)) return null;
  for (const [name, value] of Object.entries(parent)) {
    if (name.startsWith(ATTRIBUTE_PREFIX) || name === "#text") continue;
    return Array.isArray(value) ? value[0] ?? null : value ?? null;
  }
  return null;
}

export function parseNumber(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseBoolean(value: string | null | undefined): boolean | undefined {
  if (value === null || value === undefined) return undefined;
  switch (value.trim().toLowerCase()) {
    case "true":
    case "1":
    case "yes":
      return true;
    case "false":
    case "0":
    case "no":
      return false;
    default:
      return undefined;
  }
}

export function parseXml(xml: string, source = "<input>"): XmlRecord {
  // Some shipped localization files start with `?xml` instead of the valid `<?xml` declaration.
  // Keep this narrow compatibility repair here so every caller validates and parses the same normalized source.
  const normalizedXml = xml
    .replace(/^\uFEFF/, "")
    .replace(/^\s+(?=(?:<\?)?xml\s)/, "")
    .replace(/^\?xml(?=\s)/, "<?xml");
  const validation = validateXml(normalizedXml);
  if (validation !== true) {
    const { msg, line, col } = validation.err;
    throw new XmlParseError(`Invalid XML in ${source}: ${msg} (line ${line}, column ${col}).`);
  }

  try {
    const parsed: unknown = xmlParser.parse(normalizedXml);
    if (!isRecord(parsed)) throw new XmlParseError(`Expected an XML root element in ${source}.`);
    const rootNames = Object.keys(parsed).filter((name) => name !== "?xml");
    if (rootNames.length !== 1) {
      throw new XmlParseError(`Expected exactly one XML root element in ${source}, found ${rootNames.length}.`);
    }
    return parsed;
  } catch (error) {
    if (error instanceof XmlParseError) throw error;
    throw new XmlParseError(`Could not parse XML in ${source}.`, { cause: error });
  }
}
