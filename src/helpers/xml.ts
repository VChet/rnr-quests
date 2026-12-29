import { XMLParser, XMLValidator } from "fast-xml-parser";

export const ATTRIBUTE_PREFIX = "@_";

export type XmlRecord = Record<string, unknown>;

const parserOptions = {
  ignoreAttributes: false,
  ignoreDeclaration: true,
  attributeNamePrefix: ATTRIBUTE_PREFIX,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: false
} as const;

/** Shared parser instance. Keep XML values as strings and preserve whitespace. */
export const xmlParser = new XMLParser(parserOptions);

/**
 * fast-xml-parser exposes XMLValidator as a static API, not as a constructable
 * class. This single facade is the shared validator entry point for the app.
 */
export const xmlValidator = Object.freeze({
  validate(xml: string, options: { allowBooleanAttributes?: boolean } = {}) {
    return XMLValidator.validate(xml, { allowBooleanAttributes: true, ...options }); // eslint-disable-line ts/no-deprecated
  }
});

export class XmlParseError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "XmlParseError";
  }
}

export function isRecord(value: unknown): value is XmlRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asArray<T>(value: T | readonly T[] | null | undefined): T[] {
  if (value === null || value === undefined) return [];
  return Array.isArray(value) ? [...(value as readonly T[])] : [value as T];
}

export function asRecords(value: unknown): XmlRecord[] {
  return asArray(value).filter(isRecord);
}

export function child(parent: unknown, name: string): unknown | null {
  if (!isRecord(parent)) return null;
  const value = parent[name];
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export function children(parent: unknown, name: string): unknown[] {
  if (!isRecord(parent)) return [];
  return asArray(parent[name] as unknown);
}

export function attribute(parent: unknown, name: string): string | null {
  if (!isRecord(parent)) return null;
  const value = parent[`${ATTRIBUTE_PREFIX}${name}`];
  return typeof value === "string" ? value : null;
}

export function attributes(parent: unknown): Record<string, string> {
  if (!isRecord(parent)) return {};
  return Object.fromEntries(
    Object.entries(parent)
      .filter(([key, value]) => key.startsWith(ATTRIBUTE_PREFIX) && typeof value === "string")
      .map(([key, value]) => [key.slice(ATTRIBUTE_PREFIX.length), value as string])
  );
}

/** Return an element's text, whether fast-xml-parser represented it as a string or #text. */
export function text(parent: unknown, name?: string): string | undefined {
  const value = name === undefined ? parent : child(parent, name);
  if (typeof value === "string") return value;
  if (!isRecord(value)) return undefined;
  const textValue = value["#text"];
  return typeof textValue === "string" ? textValue : undefined;
}

export function firstChild(parent: unknown): unknown | null {
  if (!isRecord(parent)) return null;
  for (const [name, value] of Object.entries(parent)) {
    if (name.startsWith(ATTRIBUTE_PREFIX) || name === "#text") continue;
    return Array.isArray(value) ? value[0] ?? null : value ?? null;
  }
  return null;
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
  // Some shipped Rig'n'Roll localization files start with `?xml` instead of
  // the valid `<?xml` declaration. Keep this narrow compatibility repair here
  // so every caller validates and parses the same normalized source.
  const normalizedXml = xml.replace(/^(\uFEFF)?\?xml(?=\s)/, "$1<?xml");
  const validation = xmlValidator.validate(normalizedXml);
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
