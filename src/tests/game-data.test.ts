import { describe, expect, it } from "vitest";
import quests from "@/data/quests";
import localizationsJson from "../../tools/game-data/extracted/localizations.json";
import { isRecord } from "../../tools/game-data/utils";
import type { Quest } from "@/types";

type TextField = "title" | "giver";

interface QuestTextOverride {
  field: TextField
  formatted: string
  inGame: string
}

const questTextOverrides = [
  // Titles
  { field: "title", formatted: "Лесозаготовки, часть 2", inGame: "Лесозаготовки" },
  { field: "title", formatted: "Цветы для старины Билла, часть 2", inGame: "Цветы для старины Билла" },
  { field: "title", formatted: "Яблочный Кевин, часть 2", inGame: "Яблочный Кевин" },
  { field: "title", formatted: "Плодовое вино, часть 2", inGame: "Плодовое вино" },
  { field: "title", formatted: "УФО-эвакуация", inGame: "Уфо-эвакуация." },
  { field: "title", formatted: `Заказ для "Маджестик-13"`, inGame: `Заказ для "Маджестик-13".` },
  { field: "title", formatted: `Знакомство с "Маджестик-13"`, inGame: `Знакомство с "Маджестик-13".` },
  { field: "title", formatted: "Hendelson Katapulten, GmbH", inGame: "Hendelson Katapulten, HmbH" },
  { field: "title", formatted: "Мобильная лаборатория", inGame: "Мобильная лаборатория." },
  { field: "title", formatted: "Наскальная живопись", inGame: "Наскальная живопись." },
  { field: "title", formatted: "Научный прибор", inGame: "Научный прибор." },
  { field: "title", formatted: "Неопознанный материал", inGame: "Неопознанный материал." },
  { field: "title", formatted: "НЛО", inGame: "НЛО." },
  { field: "title", formatted: "Подозрительный грунт", inGame: "Подозрительный грунт." },
  { field: "title", formatted: `Сейф для "New El Rancho"`, inGame: `Сейф для "New El Rancho".` },
  { field: "title", formatted: "Список Шелдона", inGame: "Список Шелдона." },
  { field: "title", formatted: "УФО-овцы", inGame: "УФО-овцы." },
  { field: "title", formatted: "Шпионский шар", inGame: "Шпионский шар." },
  // Givers
  { field: "giver", formatted: "Shasta Festival", inGame: "Компания Shasta Festival" },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик 13".` },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик-13 ".` },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик-13".` },
  { field: "giver", formatted: `"CA daylight"`, inGame: `"CA daylight".` },
  { field: "giver", formatted: "Николас Перепелов", inGame: "Николай Перепелов" },
  { field: "giver", formatted: "Николас Перепелов", inGame: "Я" },
  { field: "giver", formatted: "Hendelson Katapulten, GmbH", inGame: "Hendelson Katapulten, HmbH" },
  { field: "giver", formatted: "Очень специальная доставка", inGame: `"Очень специальная доставка".` },
  { field: "giver", formatted: "Полицейский департамент Сан-Хосе", inGame: `"Полицейский департамент Сан-Хосе".` },
  { field: "giver", formatted: "Полицейский департамент Сан-Хосе", inGame: `"Полицейский департамент Сан-Хосе."` },
  { field: "giver", formatted: "Rainbow LTD", inGame: `"Rainbow LTD".` },
  { field: "giver", formatted: `Rainbow LTD"."Rainbow LTD`, inGame: `"Rainbow LTD"."Rainbow LTD".` },
  { field: "giver", formatted: `"Redding's Builders"`, inGame: `"Redding's builders"` },
  { field: "giver", formatted: `"New El Rancho"`, inGame: `"New El Rancho".` },
  { field: "giver", formatted: "SF South Airport", inGame: `"SF South Airport".` },
  { field: "giver", formatted: "Trans Tijuana", inGame: `"Trans Tijuana".` },
  { field: "giver", formatted: "Mitchell's Apple", inGame: `"Mitchell's Apple".` }
] as const satisfies readonly QuestTextOverride[];

function normalizeText(value: string): string {
  const normalized = value.trim();
  return normalized.startsWith('"') && normalized.endsWith('"') ?
    normalized.slice(1, -1).trim() :
    normalized;
}

function getOverrideKey({ field, formatted, inGame }: { field: TextField, formatted: string, inGame: string }): string {
  return JSON.stringify([field, normalizeText(formatted), normalizeText(inGame)]);
}

const overridesByKey = new Map(questTextOverrides.map((override) => [getOverrideKey(override), override]));

interface TextComparison {
  questId: Quest["id"]
  field: TextField
  formatted: string
  inGame: string
}
const comparisons: TextComparison[] = [];

interface Localization {
  title?: string
  giver?: string
}
const localizations: Record<string, Localization> = localizationsJson;

for (const quest of quests) {
  const localization = localizations[quest.id];
  if (localization === undefined) continue;

  if (!isRecord(localization)) {
    throw new TypeError(`Expected localization object for quest "${quest.id}".`);
  }

  const fields = ["title", "giver"] as const satisfies readonly TextField[];
  for (const field of fields) {
    const extractedValue = localization[field];
    if (extractedValue === undefined) continue;

    if (typeof extractedValue !== "string") {
      throw new TypeError(`Expected "${field}" to be a string for quest "${quest.id}".`);
    }

    comparisons.push({
      questId: quest.id,
      field,
      formatted: normalizeText(quest[field]),
      inGame: normalizeText(extractedValue)
    });
  }
}
const usedOverrideKeys = new Set(
  comparisons
    .filter(({ formatted, inGame }) => formatted !== inGame)
    .map(getOverrideKey)
    .filter((key) => overridesByKey.has(key))
);

describe("game data localizations", () => {
  it("uses unique override entries", () => {
    expect(new Set(questTextOverrides.map(getOverrideKey)).size).toBe(questTextOverrides.length);
  });

  it("uses all override entries", () => {
    const unused = questTextOverrides.filter((override) => !usedOverrideKeys.has(getOverrideKey(override)));
    expect(unused, "Unused text overrides found").toEqual([]);
  });

  it("matches all quest localizations", () => {
    const unexpected = comparisons.filter(({ field, formatted, inGame }) => {
      if (formatted === inGame) return false;
      return !overridesByKey.has(getOverrideKey({ field, formatted, inGame }));
    });

    const payload = unexpected.map(
      ({ questId, field, formatted: expected, inGame: actual }) => ({ questId, field, expected, actual })
    );
    expect(payload, "Unexpected localization differences found").toEqual([]);
  });
});
