import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { parse, resolve } from "node:path";
import process from "node:process";
import { OUTPUT_PATHS } from "./constants.ts";
import { extractLocalizations } from "./extract-localizations.ts";
import { extractMissions } from "./extract-missions.ts";

async function sha256(filePath: string): Promise<string> {
  const contents = await readFile(filePath);
  return `sha256:${createHash("sha256").update(contents).digest("hex")}`;
}

async function main(): Promise<void> {
  await extractMissions();
  await extractLocalizations();

  const dirContents = await readdir(OUTPUT_PATHS.directory, { withFileTypes: true });
  const files = dirContents
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  const entries = await Promise.all(
    files.map(async (file) => [parse(file).name, await sha256(resolve(OUTPUT_PATHS.directory, file))] as const)
  );
  const manifest = Object.fromEntries(entries);
  if (Object.keys(manifest).length !== entries.length) throw new Error("Cannot create manifest: files share a name without extensions.");

  await writeFile(OUTPUT_PATHS.manifest, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.info(`Wrote manifest to ${OUTPUT_PATHS.manifest}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
