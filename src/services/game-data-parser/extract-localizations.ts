import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { asRecords, child, children, parseXml, text, type XmlRecord } from "../../helpers/xml.ts";
import { OUTPUT_PATHS, SOURCE_PATHS } from "./constants.ts";

export interface Localization {
  title?: string
  giver?: string
}

export interface XmlSourceFile {
  file: string
  xml: string
}

function requiredText(entry: XmlRecord, key: string, file: string): string {
  const value = text(entry, key)?.trim();
  if (!value) throw new Error(`Missing <${key}> in an entry in ${file}.`);
  return value;
}

export function parseLocalizationFiles(files: readonly XmlSourceFile[]): Record<string, Localization> {
  const localizations = new Map<string, Localization>();

  for (const { file, xml } of files) {
    const parsed = parseXml(xml, file);
    const loctable = child(parsed, "loctable");
    const namespace = child(loctable, "namespace");
    if (!namespace) throw new Error(`Expected a <loctable><namespace> structure in ${file}.`);

    const category = file.endsWith("_organizer.xml") ? "title" : "giver";
    for (const entry of asRecords(children(namespace, "entry"))) {
      const entryId = requiredText(entry, "id", file);
      const id = category === "giver" ? entryId.replace(/=customer$/, "") : entryId;
      if (id === entryId && category === "giver") {
        throw new Error(`Customer localization ID "${entryId}" in ${file} does not end with "=customer".`);
      }

      const localization = localizations.get(id) ?? {};
      if (localization[category] !== undefined) {
        throw new Error(`Duplicate ${category} localization for "${id}" in ${file}.`);
      }

      localization[category] = requiredText(entry, "value", file);
      localizations.set(id, localization);
    }
  }

  return Object.fromEntries(localizations);
}

export async function parseGameLocalizations(): Promise<Record<string, Localization>> {
  const files = (await readdir(SOURCE_PATHS.localizations))
    .filter((file) => file.endsWith("_organizer.xml") || file.endsWith("_customer.xml"))
    .sort();
  const xmlFiles = await Promise.all(
    files.map(async (file) => ({
      file,
      xml: await readFile(resolve(SOURCE_PATHS.localizations, file), "utf8")
    }))
  );
  return parseLocalizationFiles(xmlFiles);
}

export async function extractLocalizations(): Promise<void> {
  const localizations = await parseGameLocalizations();
  await mkdir(OUTPUT_PATHS.directory, { recursive: true });
  await writeFile(OUTPUT_PATHS.localizations, `${JSON.stringify(localizations, null, 2)}\n`, "utf8");
  console.info(`Extracted localizations for ${Object.keys(localizations).length} missions to ${OUTPUT_PATHS.localizations}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  extractLocalizations().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
