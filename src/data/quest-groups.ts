import type { QuestGroup } from "@/types";

const questChains: QuestGroup[] = [
  { id: "non-serial", title: "Несерийные задания" },
  { id: "bolshie-gonki", title: "Большие гонки" },
  {
    id: "trans-tijuana",
    title: `"Транс Тихуана"`,
    description: `"Добрые" конкуренты, которые отдают Нику срочные "горящие" задания. Большинство квестов не связаны в цепочку.`
  },
  {
    id: "rainbow-ltd",
    title: `Виктор Колмен, "Rainbow LTD", Билл Уокер`,
    description: "Самая большая и сложная цепочка несюжетных квестов."
  },
  { id: "dzhozef-fernandez", title: "Джозеф Фернандез. Магазин электроники в Рино" },
  { id: "laura-rouz", title: "Лаура Роуз. Бутики Гламур" },
  { id: "triksi", title: "Трикси" },
  { id: "debora-dzhenkins", title: "Дебора Дженкинс. Южный аэропорт Сан-Франциско" },
  { id: "madzhestik-13", title: "Маджестик-13" },
  { id: "marta-vashington", title: `Марта Вашингтон. Телекомпания "CA daylight"` },
  { id: "syuzan-bruks", title: `Сьюзан Брукс. Казино "New El Rancho" в Сан-Диего` },
  { id: "kevin-mitchel", title: `Кевин Митчел. "Mitchell's Apple"` },
  {
    id: "morskoy-port-oklenda",
    title: "Морской порт Окленда",
    description: `С начальником смены порта Джеффри Девисом мы знакомимся выполняя задание "Контрафакт" от департамента полиции Сан-Хосе.`
  },
  { id: "reddings-builders", title: "Redding's Builders. Строители из Реддинга" },
  { id: "lovkiy-charli", title: "Ловкий Чарли. Автосервис в Мантике" },
  { id: "polkovnik-alan-bennet", title: "Полковник Алан Беннет" },
  { id: "doroti-o-liri", title: "Дороти О'Лири" }
];

export default questChains;
