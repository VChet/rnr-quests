import { decodeSPSVContainer } from "./spsv/decoder";
import { parseSaveXML } from "./xml-parser";
import type { DecodedSave } from "@/types/save-parser";

export async function decodeSPSV(input: Blob | ArrayBuffer | Uint8Array): Promise<DecodedSave> {
  let bytes: Uint8Array<ArrayBufferLike>;
  if (input instanceof Blob) {
    bytes = new Uint8Array(await input.arrayBuffer());
  } else if (input instanceof Uint8Array) {
    bytes = input;
  } else {
    bytes = new Uint8Array(input);
  }
  const { xml, sections } = decodeSPSVContainer(bytes);
  return parseSaveXML(xml, bytes.byteLength, sections);
}
