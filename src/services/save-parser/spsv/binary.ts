import { SPSVDecodeError } from "@/classes/SPSVDecodeError";

export function assertRange(offset: number, length: number, limit: number, label: string): void {
  if (
    !Number.isSafeInteger(offset) || !Number.isSafeInteger(length) ||
    offset < 0 || length < 0 || offset + length > limit
  ) {
    throw new SPSVDecodeError(`${label} points outside the available data.`);
  }
}

export function readAscii(bytes: Uint8Array, offset: number, length: number): string {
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

export interface SerializedByteArray {
  offset: number
  byteLength: number
  bytes: Uint8Array
}

/** Read the Java-serialized byte array stored in an SPSV SCRS section. */
export function readSerializedByteArray(section: Uint8Array): SerializedByteArray {
  if (readAscii(section, 0, 4) !== "SCRS") {
    throw new SPSVDecodeError("The C3PO section does not start with SCRS.");
  }

  const view = new DataView(section.buffer, section.byteOffset, section.byteLength);
  assertRange(4, 4, section.byteLength, "SCRS payload length");
  const payloadLength = view.getUint32(4, true);
  assertRange(8, payloadLength, section.byteLength, "SCRS payload");

  const payloadEnd = 8 + payloadLength;
  let cursor = 8;
  assertRange(cursor, 4, payloadEnd, "Java serialization header");
  if (readAscii(section, cursor, 4) !== "\xAC\xED\x00\x05") {
    throw new SPSVDecodeError("Unsupported C3PO payload: Java serialization header does not match the known format.");
  }
  cursor += 4;

  // Java Object Serialization: TC_ARRAY, TC_CLASSDESC, class name `[B`.
  assertRange(cursor, 2, payloadEnd, "Java byte-array descriptor");
  if (section[cursor] !== 0x75 || section[cursor + 1] !== 0x72) {
    throw new SPSVDecodeError("Unsupported C3PO payload: expected a serialized Java byte array.");
  }
  cursor += 2;

  const classNameLength = readUint16BE(view, cursor, payloadEnd);
  cursor += 2;
  assertRange(cursor, classNameLength + 8 + 1 + 2 + 2 + 4, payloadEnd, "Java byte-array descriptor");
  const className = readAscii(section, cursor, classNameLength);
  cursor += classNameLength;
  if (className !== "[B") {
    throw new SPSVDecodeError(`Unsupported Java serialized type: ${className}. Expected [B.`);
  }

  // serialVersionUID, flags, field count, TC_ENDBLOCKDATA, TC_NULL.
  cursor += 8;
  cursor += 1;
  const fieldCount = readUint16BE(view, cursor, payloadEnd);
  cursor += 2;
  if (fieldCount !== 0 || section[cursor] !== 0x78 || section[cursor + 1] !== 0x70) {
    throw new SPSVDecodeError("Unsupported Java byte-array descriptor layout.");
  }
  cursor += 2;

  assertRange(cursor, 4, payloadEnd, "Serialized XML length");
  const arrayLength = view.getInt32(cursor, false);
  cursor += 4;
  if (arrayLength < 0) throw new SPSVDecodeError("Invalid Java byte-array length.");
  assertRange(cursor, arrayLength, payloadEnd, "serialized XML byte array");

  return {
    offset: cursor,
    byteLength: arrayLength,
    bytes: section.subarray(cursor, cursor + arrayLength)
  };
}
