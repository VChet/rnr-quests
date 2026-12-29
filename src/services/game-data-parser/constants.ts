import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const gameDataDirectory = dirname(fileURLToPath(import.meta.url));
const gameFilesDirectory = resolve(gameDataDirectory, "game-files");
const outputDirectory = resolve(gameDataDirectory, "extracted");
const missionsDirectory = resolve(gameFilesDirectory, "Data", "Missions");
export const SOURCE_PATHS = {
  missions: missionsDirectory,
  localizations: resolve(missionsDirectory, "loc")
} as const;

export const OUTPUT_PATHS = {
  directory: outputDirectory,
  missions: resolve(outputDirectory, "missions.json"),
  infoMissionIds: resolve(outputDirectory, "info-mission-ids.json"),
  localizations: resolve(outputDirectory, "localizations.json"),
  manifest: resolve(gameDataDirectory, "manifest.json")
} as const;
