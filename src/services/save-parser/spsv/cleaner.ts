import { SPSVDecodeError } from "@/classes/SPSVDecodeError";
import { decodeSPSV } from "../decoder";
import { assertRange, readSerializedByteArray } from "./binary";
import type { SPSVSectionInfo } from "@/types/save-parser";

type CleanupRangeType = "order" | "journal";

interface CleanupRange {
  start: number
  end: number
  type: CleanupRangeType
}

interface SaveCleanupReport {
  orders: {
    total: number
    removable: number
  }
  journal: {
    total: number
    delivery: number
    removable: number
  }
}

export interface SaveCleanupPlan {
  sourceSize: number
  ranges: CleanupRange[]
  report: SaveCleanupReport
}

interface XmlElement {
  name: string
  attributes: Record<string, string>
  start: number
  end: number
  children: XmlElement[]
  text: string[]
}

const EXCLUDED_SIGNATURES = new Set([
  "true", "false", "null", "none", "base delivery", "basedelivery",
  "executed mission", "executedmission", "pending mission", "pendingmission",
  "active mission", "delivery", "start", "finish", "journal"
]);

function findTagEnd(xml: string, start: number): number {
  let quote = "";
  for (let index = start + 1; index < xml.length; index += 1) {
    const character = xml[index]!;
    if (quote) {
      if (character === quote) quote = "";
    } else if (character === "\"" || character === "'") {
      quote = character;
    } else if (character === ">") {
      return index;
    }
  }
  throw new SPSVDecodeError("Malformed XML tag in save data.");
}

function parseAttributes(source: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  const pattern = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of source.matchAll(pattern)) {
    attributes[match[1]!] = match[2] ?? match[3] ?? "";
  }
  return attributes;
}

function scanXml(xml: string): XmlElement[] {
  const roots: XmlElement[] = [];
  const stack: XmlElement[] = [];
  let cursor = 0;

  while (cursor < xml.length) {
    const tagStart = xml.indexOf("<", cursor);
    if (tagStart < 0) {
      if (stack.length) stack[stack.length - 1]!.text.push(xml.slice(cursor));
      break;
    }
    if (tagStart > cursor && stack.length) {
      stack[stack.length - 1]!.text.push(xml.slice(cursor, tagStart));
    }

    if (xml.startsWith("<!--", tagStart)) {
      const end = xml.indexOf("-->", tagStart + 4);
      if (end < 0) throw new SPSVDecodeError("Unterminated XML comment in save data.");
      cursor = end + 3;
      continue;
    }
    if (xml.startsWith("<![CDATA[", tagStart)) {
      const end = xml.indexOf("]]>", tagStart + 9);
      if (end < 0) throw new SPSVDecodeError("Unterminated CDATA section in save data.");
      if (stack.length) stack[stack.length - 1]!.text.push(xml.slice(tagStart + 9, end));
      cursor = end + 3;
      continue;
    }
    if (xml.startsWith("<?", tagStart)) {
      const end = xml.indexOf("?>", tagStart + 2);
      if (end < 0) throw new SPSVDecodeError("Unterminated XML processing instruction.");
      cursor = end + 2;
      continue;
    }
    if (xml.startsWith("<!", tagStart)) throw new SPSVDecodeError("Unsupported XML declaration in save data.");

    const tagEnd = findTagEnd(xml, tagStart);
    const rawTag = xml.slice(tagStart, tagEnd + 1);
    const closing = /^<\/\s*([^\s>]+)\s*>$/.exec(rawTag);
    if (closing) {
      const element = stack.pop();
      if (!element || element.name !== closing[1]) {
        throw new SPSVDecodeError("Mismatched XML closing tag in save data.");
      }
      element.end = tagEnd + 1;
      cursor = tagEnd + 1;
      continue;
    }

    const opening = /^<([^\s/>]+)/.exec(rawTag);
    if (!opening) throw new SPSVDecodeError("Invalid XML element in save data.");
    const name = opening[1]!;
    const selfClosing = /\/\s*>$/.test(rawTag);
    const attributesStart = 1 + name.length;
    const attributesEnd = rawTag.length - (selfClosing ? 2 : 1);
    const element: XmlElement = {
      name,
      attributes: parseAttributes(rawTag.slice(attributesStart, attributesEnd)),
      start: tagStart,
      end: selfClosing ? tagEnd + 1 : -1,
      children: [],
      text: []
    };

    const parent = stack[stack.length - 1];
    if (parent) parent.children.push(element);
    else roots.push(element);
    if (!selfClosing) stack.push(element);
    cursor = tagEnd + 1;
  }

  if (stack.length) throw new SPSVDecodeError("Unclosed XML element in save data.");
  return roots;
}

function descendants(element: XmlElement): XmlElement[] {
  return element.children.flatMap((child) => [child, ...descendants(child)]);
}

function allValues(element: XmlElement): string[] {
  return descendants(element)
    .flatMap((node) => [...Object.values(node.attributes), ...node.text])
    .concat([...Object.values(element.attributes), ...element.text]);
}

function normalizeSignature(value: string): string {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, "\"")
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function signatures(element: XmlElement): Set<string> {
  return new Set(allValues(element)
    .map(normalizeSignature)
    .filter((value) => value.length >= 3 && !/^\d+$/.test(value) && !EXCLUDED_SIGNATURES.has(value)));
}

function isDeliveryJournalEntry(element: XmlElement): boolean {
  const words = new Set(allValues(element).map(normalizeSignature).join(" ").split(" "));
  const hasDelivery = words.has("delivery") || words.has("freight") || words.has("cargo");
  const hasAction = words.has("start") || words.has("finish") || words.has("finished");
  return hasDelivery && hasAction;
}

function findOrganizerItems(root: XmlElement): XmlElement | undefined {
  const organiser = root.children.find((element) => element.name === "organiser");
  return organiser?.children.find((element) => element.name === "items");
}

function hasBaseDelivery(element: XmlElement): boolean {
  return descendants(element).some((node) =>
    (node.name === "organisernode" || node.name === "warehouseorder") &&
    node.attributes.type === "baseDelivery"
  );
}

function isCompletedBaseDelivery(element: XmlElement): boolean {
  return descendants(element).some((node) =>
    (node.name === "organisernode" || node.name === "warehouseorder") &&
    node.attributes.type === "baseDelivery" &&
    node.attributes.status === "executedMission"
  );
}

function createByteRange(xmlOffset: number, element: XmlElement, type: CleanupRangeType): CleanupRange {
  return { start: xmlOffset + element.start, end: xmlOffset + element.end, type };
}

export function createSaveCleanupPlan(input: Uint8Array, sections: readonly SPSVSectionInfo[]): SaveCleanupPlan {
  const saveSection = sections.find((section) => section.name === "C3PO");
  if (!saveSection) throw new SPSVDecodeError("Required C3PO save section was not found.");

  const sectionBytes = input.subarray(saveSection.offset, saveSection.offset + saveSection.byteLength);
  const serializedXml = readSerializedByteArray(sectionBytes);
  const xmlOffset = saveSection.offset + serializedXml.offset;
  const xml = new TextDecoder("windows-1252").decode(serializedXml.bytes);
  if (!/<RnRSave(?:\s|>)/.test(xml)) {
    throw new SPSVDecodeError("The serialized C3PO payload does not contain an RnRSave XML document.");
  }

  const roots = scanXml(xml);
  const root = roots.find((element) => element.name === "RnRSave");
  if (!root) throw new SPSVDecodeError("The embedded RnRSave XML root was not found.");

  const items = findOrganizerItems(root);
  const orderEntries = items?.children.filter((element) => element.name === "element") ?? [];
  const baseDeliveryEntries = orderEntries.filter(hasBaseDelivery);
  const removableOrders = baseDeliveryEntries.filter(isCompletedBaseDelivery);
  const orderSignatures = removableOrders.map((element) => signatures(element));

  const journal = root.children.find((element) => element.name === "journal");
  const journalEntries = journal?.children.filter((element) => element.name === "journalElement") ?? [];
  const deliveryJournalEntries = journalEntries.filter(isDeliveryJournalEntry);
  const removableJournalEntries = deliveryJournalEntries.filter((entry) => {
    const entrySignatures = signatures(entry);
    const matches = orderSignatures.filter((order) => {
      let sharedValues = 0;
      for (const value of entrySignatures) {
        if (order.has(value) && ++sharedValues >= 2) return true;
      }
      return false;
    });
    return matches.length === 1;
  });

  const ranges = [
    ...removableOrders.map((element) => createByteRange(xmlOffset, element, "order")),
    ...removableJournalEntries.map((element) => createByteRange(xmlOffset, element, "journal"))
  ].sort((a, b) => a.start - b.start);

  for (let index = 0; index < ranges.length; index += 1) {
    const range = ranges[index]!;
    assertRange(range.start, range.end - range.start, input.byteLength, "Cleanup range");
    if (index > 0 && ranges[index - 1]!.end > range.start) {
      throw new SPSVDecodeError("Overlapping XML cleanup ranges were detected.");
    }
  }

  return {
    sourceSize: input.byteLength,
    ranges,
    report: {
      orders: {
        total: baseDeliveryEntries.length,
        removable: removableOrders.length
      },
      journal: {
        total: journalEntries.length,
        delivery: deliveryJournalEntries.length,
        removable: removableJournalEntries.length
      }
    }
  };
}

export async function applySaveCleanup(input: Uint8Array, plan: SaveCleanupPlan): Promise<Uint8Array> {
  if (input.byteLength !== plan.sourceSize) {
    throw new SPSVDecodeError("The selected save file changed after the cleanup preview was created. Please load it again.");
  }

  const output = Uint8Array.from(input);
  for (const range of plan.ranges) {
    assertRange(range.start, range.end - range.start, output.byteLength, "Cleanup range");
    output.fill(0x20, range.start, range.end);
  }

  const verified = await decodeSPSV(output);
  if (verified.fileSize !== input.byteLength) {
    throw new SPSVDecodeError("The cleaned save failed its size verification.");
  }
  return output;
}
