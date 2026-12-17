import quests from "../data/quests.ts";

const missingLocations = quests.flatMap((quest) =>
  Object.entries(quest.locations).flatMap(([locationType, locations]) =>
    locations
      .filter(({ description, mapPoint }) => description && description !== "В любой точке карты" && !mapPoint)
      .map(({ description }) => ({
        questId: quest.id,
        title: quest.title,
        locationType,
        description
      }))
  )
);

if (missingLocations.length) {
  console.table(missingLocations);
} else {
  console.info("Все локации отмечены на карте");
}
