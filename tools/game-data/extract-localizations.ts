import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { XMLParser } from "fast-xml-parser";
import { OUTPUT_PATHS, SOURCE_PATHS } from "./constants.ts";
import { isRecord, parseXml, type XmlRecord } from "./utils.ts";

interface Localization {
  title?: string
  giver?: string
}

const parser = new XMLParser({ trimValues: true });

function entries(value: unknown): XmlRecord[] {
  if (Array.isArray(value)) {
    return value.filter(isRecord);
  }

  return isRecord(value) ? [value] : [];
}

function text(entry: XmlRecord, key: string, file: string): string {
  const value = entry[key];
  if (typeof value !== "string" || !value) throw new Error(`Missing <${key}> in an entry in ${file}.`);

  return value;
}

export async function extractLocalizations(): Promise<void> {
  const files = (await readdir(SOURCE_PATHS.localizations))
    .filter((file) => file.endsWith("_organizer.xml") || file.endsWith("_customer.xml"))
    .sort();
  const xmlFiles = await Promise.all(
    files.map(async (file) => ({
      file,
      xml: await readFile(resolve(SOURCE_PATHS.localizations, file), "utf8")
    }))
  );
  const localizations = new Map<string, Localization>();

  for (const { file, xml } of xmlFiles) {
    const parsed = parseXml(xml, file, parser);
    if (!isRecord(parsed) || !isRecord(parsed.loctable)) throw new Error(`Expected a <loctable><namespace> structure in ${file}.`);

    const { loctable } = parsed;
    if (!isRecord(loctable.namespace)) throw new Error(`Expected a <loctable><namespace> structure in ${file}.`);

    const { namespace } = loctable;
    const category = file.endsWith("_organizer.xml") ? "title" : "giver";
    for (const entry of entries(namespace.entry)) {
      const entryId = text(entry, "id", file);
      const id = category === "giver" ?
        entryId.replace(/=customer$/, "") :
        entryId;
      if (id === entryId && category === "giver") {
        throw new Error(`Customer localization ID "${entryId}" in ${file} does not end with "=customer".`);
      }

      const localization = localizations.get(id) ?? {};
      if (localization[category] !== undefined) {
        throw new Error(`Duplicate ${category} localization for "${id}" in ${file}.`);
      }

      localization[category] = text(entry, "value", file);
      localizations.set(id, localization);
    }
  }

  await mkdir(OUTPUT_PATHS.directory, { recursive: true });
  await writeFile(OUTPUT_PATHS.localizations, `${JSON.stringify(Object.fromEntries(localizations), null, 2)}\n`, "utf8");
  console.info(`Extracted localizations for ${localizations.size} missions from ${files.length} files to ${OUTPUT_PATHS.localizations}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  extractLocalizations().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
