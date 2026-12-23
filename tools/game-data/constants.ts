import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const gameDataDirectory = dirname(fileURLToPath(import.meta.url));
const gameFilesDirectory = resolve(gameDataDirectory, "game-files");
const outputDirectory = resolve(gameDataDirectory, "extracted");
const missionsDirectory = resolve(gameFilesDirectory, "Data", "Missions");
const monsterCupDirectory = resolve(gameFilesDirectory, "MonsterCup");

export const SOURCE_PATHS = {
  missions: missionsDirectory,
  localizations: resolve(missionsDirectory, "loc"),
  points: {
    mp: resolve(monsterCupDirectory, "mp.xml"),
    mpOrg: resolve(monsterCupDirectory, "mp_org.xml")
  }
} as const;

export const OUTPUT_PATHS = {
  directory: outputDirectory,
  missions: resolve(outputDirectory, "missions.json"),
  localizations: resolve(outputDirectory, "localizations.json"),
  points: resolve(outputDirectory, "points.json"),
  manifest: resolve(gameDataDirectory, "manifest.json")
} as const;
