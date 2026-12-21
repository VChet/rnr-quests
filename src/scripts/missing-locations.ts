import quests from "../data/quests.ts";

let totalLocations = 0;
const missingLocations = [];

for (const quest of quests) {
  for (const [pointType, locations] of Object.entries(quest.locations)) {
    for (const location of locations) {
      totalLocations++;

      const { description, mapPoint } = location;
      if (description && description !== "В любой точке карты" && description !== "В любом баре" && !mapPoint) {
        missingLocations.push({ type: pointType, title: quest.title, description });
      }
    }
  }
}

if (missingLocations.length) {
  console.table(missingLocations);
  const markedLocations = totalLocations - missingLocations.length;
  console.info(`Локации: ${totalLocations}. Не отмечено: ${missingLocations.length}. Отмечено: ${markedLocations}`);
} else {
  console.info(`Все локации (${totalLocations}) отмечены на карте`);
}
