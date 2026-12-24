import { SpsvDecodeError } from "./errors";
import { parseSaveXml } from "./xml-parser";
import type { DecodedSave, SpsvSectionInfo } from "./types";

const HEADER_MAGIC = "HEAD";
const TASK_MAGIC = "TASK";
const SAVE_SECTION = "C3PO";
const SAVE_WRAPPER_MAGIC = "SCRS";
const JAVA_STREAM_MAGIC = [0xAC, 0xED, 0x00, 0x05] as const;
const MAX_FILE_SIZE = 256 * 1024 * 1024;

/** Decode a browser File/Blob or an already-read byte buffer. */
export async function decodeSpsv(input: Blob | ArrayBuffer | Uint8Array): Promise<DecodedSave> {
  if (input instanceof Blob) return decodeSpsvBuffer(await input.arrayBuffer());
  return decodeSpsvBuffer(input);
}

/** Synchronous decoder for callers that already have the file bytes. */
export function decodeSpsvBuffer(input: ArrayBuffer | Uint8Array): DecodedSave {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.byteLength > MAX_FILE_SIZE) {
    throw new SpsvDecodeError(`File is too large (${bytes.byteLength} bytes). Limit: ${MAX_FILE_SIZE} bytes.`);
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  assertRange(0, 8, bytes.byteLength, "SPSV header");
  if (readAscii(bytes, 0, 4) !== HEADER_MAGIC) throw new SpsvDecodeError("Invalid save: HEAD signature not found.");

  const headerPayloadLength = view.getUint32(4, true);
  const headerEnd = 8 + headerPayloadLength;
  assertRange(8, headerPayloadLength, bytes.byteLength, "SPSV section directory");

  const sections: SpsvSectionInfo[] = [];
  let cursor = 8;
  while (cursor < headerEnd) {
    assertRange(cursor, 8, headerEnd, "TASK directory entry");
    if (readAscii(bytes, cursor, 4) !== TASK_MAGIC) {
      throw new SpsvDecodeError(`Invalid section directory at byte ${cursor}: TASK signature not found.`);
    }

    const recordLength = view.getUint32(cursor + 4, true);
    if (recordLength !== 12) {
      throw new SpsvDecodeError(`Unsupported TASK record length ${recordLength} at byte ${cursor}.`);
    }
    assertRange(cursor + 8, recordLength, headerEnd, "TASK directory record");

    const name = readAscii(bytes, cursor + 8, 4);
    const offset = view.getUint32(cursor + 12, true);
    const flags = view.getUint32(cursor + 16, true);
    sections.push({ name, offset, flags, byteLength: 0 });
    cursor += 8 + recordLength;
  }

  if (cursor !== headerEnd || sections.length === 0) {
    throw new SpsvDecodeError("The SPSV section directory is incomplete or malformed.");
  }

  for (let index = 0; index < sections.length; index += 1) {
    const section = sections[index]!;
    const next = sections[index + 1];
    const end = next?.offset ?? bytes.byteLength;
    if (section.offset < headerEnd || section.offset >= bytes.byteLength || end < section.offset || end > bytes.byteLength) {
      throw new SpsvDecodeError(`Invalid byte range for section ${section.name}.`);
    }
    section.byteLength = end - section.offset;
  }

  const saveSection = sections.find((section) => section.name === SAVE_SECTION);
  if (!saveSection) {
    throw new SpsvDecodeError(`Required ${SAVE_SECTION} save section was not found.`);
  }

  const sectionBytes = bytes.subarray(saveSection.offset, saveSection.offset + saveSection.byteLength);
  const xmlBytes = extractSerializedXml(sectionBytes);
  const xml = new TextDecoder("windows-1252").decode(xmlBytes);

  if (!/<RnRSave(?:\s|>)/.test(xml)) {
    throw new SpsvDecodeError("The serialized C3PO payload does not contain an RnRSave XML document.");
  }

  return parseSaveXml(xml, bytes.byteLength, sections);
}

function extractSerializedXml(section: Uint8Array): Uint8Array {
  if (readAscii(section, 0, 4) !== SAVE_WRAPPER_MAGIC) {
    throw new SpsvDecodeError(`The ${SAVE_SECTION} section does not start with ${SAVE_WRAPPER_MAGIC}.`);
  }

  const view = new DataView(section.buffer, section.byteOffset, section.byteLength);
  const payloadLength = view.getUint32(4, true);
  assertRange(8, payloadLength, section.byteLength, "SCRS payload");

  let cursor = 8;
  assertRange(cursor, 4, 8 + payloadLength, "Java serialization header");
  for (const expected of JAVA_STREAM_MAGIC) {
    if (section[cursor] !== expected) {
      throw new SpsvDecodeError("Unsupported C3PO payload: Java serialization header does not match the known format.");
    }
    cursor += 1;
  }

  // Java Object Serialization: TC_ARRAY, TC_CLASSDESC, class name `[B`.
  if (section[cursor] !== 0x75 || section[cursor + 1] !== 0x72) {
    throw new SpsvDecodeError("Unsupported C3PO payload: expected a serialized Java byte array.");
  }
  cursor += 2;

  const classNameLength = readUint16BE(view, cursor, section.byteLength);
  cursor += 2;
  assertRange(cursor, classNameLength + 8 + 1 + 2 + 2 + 4, 8 + payloadLength, "Java byte-array descriptor");
  const className = readAscii(section, cursor, classNameLength);
  cursor += classNameLength;
  if (className !== "[B") {
    throw new SpsvDecodeError(`Unsupported Java serialized type: ${className}. Expected [B.`);
  }

  // serialVersionUID, flags, field count, TC_ENDBLOCKDATA, TC_NULL.
  cursor += 8;
  cursor += 1;
  const fieldCount = readUint16BE(view, cursor, section.byteLength);
  cursor += 2;
  if (fieldCount !== 0 || section[cursor] !== 0x78 || section[cursor + 1] !== 0x70) {
    throw new SpsvDecodeError("Unsupported Java byte-array descriptor layout.");
  }
  cursor += 2;

  const arrayLength = view.getInt32(cursor, false);
  cursor += 4;
  if (arrayLength < 0) {
    throw new SpsvDecodeError("Invalid Java byte-array length.");
  }
  assertRange(cursor, arrayLength, 8 + payloadLength, "serialized XML byte array");

  return section.subarray(cursor, cursor + arrayLength);
}

function readAscii(bytes: Uint8Array, offset: number, length: number): string {
  assertRange(offset, length, bytes.byteLength, "ASCII field");
  let result = "";
  for (let index = offset; index < offset + length; index += 1) {
    result += String.fromCharCode(bytes[index]!);
  }
  return result;
}

function readUint16BE(view: DataView, offset: number, limit: number): number {
  assertRange(offset, 2, limit, "16-bit field");
  return view.getUint16(offset, false);
}

function assertRange(offset: number, length: number, limit: number, label: string): void {
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) || offset < 0 || length < 0 || offset + length > limit) {
    throw new SpsvDecodeError(`${label} points outside the available data.`);
  }
}
