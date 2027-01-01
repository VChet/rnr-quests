import { SPSVDecodeError } from "@/classes/SPSVDecodeError";
import { assertRange, readAscii, readSerializedByteArray } from "./binary";
import type { SPSVSectionInfo } from "@/types/save-parser";

const HEADER_MAGIC = "HEAD";
const TASK_MAGIC = "TASK";
const SAVE_SECTION = "C3PO";
const MAX_FILE_SIZE = 256 * 1024 * 1024;

export interface DecodedSPSVContainer {
  xml: string
  sections: SPSVSectionInfo[]
}

export function decodeSPSVContainer(input: ArrayBuffer | Uint8Array): DecodedSPSVContainer {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.byteLength > MAX_FILE_SIZE) {
    throw new SPSVDecodeError(`File is too large (${bytes.byteLength} bytes). Limit: ${MAX_FILE_SIZE} bytes.`);
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  assertRange(0, 8, bytes.byteLength, "SPSV header");
  if (readAscii(bytes, 0, 4) !== HEADER_MAGIC) {
    throw new SPSVDecodeError("Invalid save: HEAD signature not found.");
  }

  const headerPayloadLength = view.getUint32(4, true);
  const headerEnd = 8 + headerPayloadLength;
  assertRange(8, headerPayloadLength, bytes.byteLength, "SPSV section directory");

  const sections: SPSVSectionInfo[] = [];
  let cursor = 8;
  while (cursor < headerEnd) {
    assertRange(cursor, 8, headerEnd, "TASK directory entry");
    if (readAscii(bytes, cursor, 4) !== TASK_MAGIC) {
      throw new SPSVDecodeError(`Invalid section directory at byte ${cursor}: TASK signature not found.`);
    }

    const recordLength = view.getUint32(cursor + 4, true);
    if (recordLength !== 12) {
      throw new SPSVDecodeError(`Unsupported TASK record length ${recordLength} at byte ${cursor}.`);
    }
    assertRange(cursor + 8, recordLength, headerEnd, "TASK directory record");

    const name = readAscii(bytes, cursor + 8, 4);
    const offset = view.getUint32(cursor + 12, true);
    const flags = view.getUint32(cursor + 16, true);
    sections.push({ name, offset, flags, byteLength: 0 });
    cursor += 8 + recordLength;
  }

  if (cursor !== headerEnd || sections.length === 0) {
    throw new SPSVDecodeError("The SPSV section directory is incomplete or malformed.");
  }

  for (let index = 0; index < sections.length; index += 1) {
    const section = sections[index]!;
    const next = sections[index + 1];
    const end = next?.offset ?? bytes.byteLength;
    if (
      section.offset < headerEnd || section.offset >= bytes.byteLength ||
      end < section.offset || end > bytes.byteLength
    ) {
      throw new SPSVDecodeError(`Invalid byte range for section ${section.name}.`);
    }
    section.byteLength = end - section.offset;
  }

  const saveSection = sections.find((section) => section.name === SAVE_SECTION);
  if (!saveSection) throw new SPSVDecodeError(`Required ${SAVE_SECTION} save section was not found.`);

  const sectionBytes = bytes.subarray(saveSection.offset, saveSection.offset + saveSection.byteLength);
  const serializedXml = readSerializedByteArray(sectionBytes);
  const xml = new TextDecoder("windows-1252").decode(serializedXml.bytes);

  if (!/<RnRSave(?:\s|>)/.test(xml)) {
    throw new SPSVDecodeError("The serialized C3PO payload does not contain an RnRSave XML document.");
  }

  return { xml, sections };
}
