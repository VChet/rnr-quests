import type { QuestGroup } from "@/types/quests";

export const STORY_QUESTS_ID = "story";
export const SIDE_QUESTS_ID = "side";

const questGroups: QuestGroup[] = [
  { id: STORY_QUESTS_ID, title: "Сюжетные задания" },
  { id: SIDE_QUESTS_ID, title: "Побочные задания" },
  { id: "monster-cup", title: "Большие гонки" },
  { id: "trans-tijuana", title: `"Trans Tijuana"` },
  { id: "rainbow-ltd", title: `"Rainbow LTD" · Виктор Колмен, Билл Уолкер` },
  { id: "reno-electronics", title: "Магазин электроники в Рино · Джозеф Фернандез" },
  { id: "glamour-boutiques", title: `Бутики "Гламур" · Лаура Роуз` },
  { id: "trixy", title: "Трикси" },
  { id: "south-sf-airport", title: "Южный аэропорт Сан-Франциско · Дебора Дженкинс" },
  { id: "majestic-13", title: `"Маджестик-13"` },
  { id: "ca-daylight", title: `Телекомпания "CA daylight" · Марта Вашингтон` },
  { id: "new-el-rancho", title: `Казино "New El Rancho" · Сьюзен Брукс` },
  { id: "mitchells-apple", title: `"Mitchell's Apple" · Кевин Митчел` },
  { id: "oakland-port", title: "Морской порт Окленда" },
  { id: "reddings-builders", title: `"Redding's Builders" · Строители из Реддинга` },
  { id: "manteca-auto-repair", title: "Автосервис в Мантике · Ловкий Чарли" },
  { id: "colonel-alan-bennet", title: "Полковник Алан Беннет" },
  { id: "dorothy-oleary", title: "Дороти О'Лири" }
];

export default questGroups;
