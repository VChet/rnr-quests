/* eslint-disable max-lines */
import locations from "../constants/map.ts";
import type { Quest } from "@/types";

const quests: Quest[] = [
  {
    id: "spasti-doroti",
    title: "Спасти Дороти",
    type: "passenger",
    giver: "Мэтью Тирсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Окснард, южный въезд в город", mapPoint: locations.Oxnard }],
      start: [{ description: "Окснард, бар", mapPoint: locations.Oxnard }],
      finish: [{ description: "В любой точке карты" }]
    },
    groupId: "storyline",
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Необязательное сюжетное задание. При согласии возможна отмена текущего заказа. Можно отказаться без последствий для основной сюжетной линии. Если принять и не успеть забрать Дороти или проиграть погоню, Ник погибает."
  },
  {
    id: "priekhat-v-politsiyu",
    title: "Приехать в полицию",
    type: "other",
    giver: "Марк Мецгер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, северное ответвление, полицейский участок", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "storyline",
    notes: "Первое посещение полицейского участка в сюжетной линии. Отказ от сотрудничества останавливает развитие сюжета."
  },
  {
    id: "vstretitsya-s-neznakomtsem",
    title: "Встретиться с незнакомцем",
    type: "other",
    giver: "Джон До",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Окснард, северный въезд в город, бар", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "storyline",
    blockers: ["priekhat-v-politsiyu"],
    notes: "Джон До появляется в баре вечером; приезжать слишком рано не стоит."
  },
  {
    id: "vstretitsya-s-penom",
    title: "Встретиться с Пеном",
    type: "other",
    giver: "Джон До",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Окснард, северный въезд в город, бар", mapPoint: locations.OxnardNorthTruckStop }],
      start: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }],
      finish: [{ description: "Атаскадеро, конечная точка гонки", mapPoint: locations.Atascadero }]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-neznakomtsem"],
    notes: "При первом посещении Питера Пена не окажется на месте. Бандиты посоветуют приехать на следующий вечер."
  },
  {
    id: "vstretitsya-s-topo",
    title: "Встретиться с Топо",
    type: "other",
    giver: "Николас Перепелов",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Атаскадеро, конечная точка гонки", mapPoint: locations.Atascadero }],
      start: [],
      finish: [{ description: "Окснард, офис компании Flat Sole", mapPoint: locations.Oxnard }
      ]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-penom"]
  },
  {
    id: "dostavka-spetsgruza",
    title: "Доставка спецгруза",
    type: "trailer",
    giver: "Спирос Топокинаки",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Окснард, офис компании Flat Sole", mapPoint: locations.Oxnard }],
      start: [{ description: "Окснард, полуприцеп перед офисом Flat Sole", mapPoint: locations.Oxnard }],
      finish: [{ description: "Палмдейл, шоссе 14, возле припаркованного чёрного грузовика", mapPoint: { x: 1369, y: 2184 } }]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-topo"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Во время задания маршрут несколько раз меняется по указанию заказчика через СВ-радио. Сохранение недоступно."
  },
  {
    id: "priekhat-v-politsiyu-2",
    title: "Приехать в полицию",
    type: "other",
    giver: "Марк Мецгер",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, полицейский участок", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "storyline",
    blockers: ["dostavka-spetsgruza"]
  },
  {
    id: "vstretitsya-s-kanningom",
    title: "Встретиться с Каннингом",
    type: "other",
    giver: "Памела Рассел",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "storyline",
    blockers: ["priekhat-v-politsiyu-2"]
  },
  {
    id: "vstretitsya-s-dakotoy",
    title: "Встретиться с Дакотой",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-kanningom"]
  },
  {
    id: "vstretitsya-s-metyu",
    title: "Встретиться с Мэтью",
    type: "other",
    giver: "Мэтью Тирсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Red Rock Canyon, шоссе 14 между Мохаве и Лон-Пайн", mapPoint: locations.RedRockCanyon }]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-dakotoy"],
    notes: "Встреча необязательная. При согласии возможна отмена текущего заказа."
  },
  {
    id: "vstrecha-na-trakstope",
    title: "Встреча на тракстопе",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Тракстоп севернее Бриджпорта, возле пересечения шоссе 395 и дороги 108 в сторону Миндена", mapPoint: locations.BridgeportTruckStop }]
    },
    groupId: "storyline",
    blockers: ["vstretitsya-s-metyu"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "На встречу отводится около 5 минут. Лучше заранее подъехать поближе, но не заезжать на территорию стоянки до получения задания."
  },
  {
    id: "vstrecha-v-uschele",
    title: "Встреча в ущелье",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Тракстоп севернее Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      start: [{ description: "База в горах возле Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "storyline",
    blockers: ["vstrecha-na-trakstope"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Финальное сюжетное задание. Сохранение недоступно."
  },
  {
    id: "poezd-zaderzhivaetsya",
    title: "Поезд задерживается",
    type: "other",
    giver: "Грегори Ривера",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Окснард, на выезде из города в сторону Санта-Барбары", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом", mapPoint: locations.OxnardNorthExit }]
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "poezd-zaderzhivaetsya-2",
    title: "Поезд задерживается, часть 2",
    type: "passenger",
    giver: "Грегори Ривера",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом", mapPoint: locations.OxnardNorthExit }],
      start: [],
      finish: [{ description: "Севернее Санта-Барбары, выезд с ближайшего разворота в сторону Окснарда", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["poezd-zaderzhivaetsya"]
  },
  {
    id: "poputchitsa-do-santa-barbary",
    title: "Попутчица до Санта-Барбары",
    type: "passenger",
    giver: "Аманда Петерсон",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе в Окснарде", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    walkthrough: "https://www.youtube.com/watch?v=FOAfOnB1KZI"
  },
  {
    id: "tsenniy-tovar-bez-prismotra",
    title: "Ценный товар без присмотра",
    type: "other",
    giver: "Джон Ли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Санта-Барбарой и Атаскадеро", mapPoint: { x: 840, y: 2143 } }],
      start: [],
      finish: [{ description: "Южнее Атаскадеро у закрытого поворота (в сторону Санта-Барбары)", mapPoint: { x: 796, y: 2063 } }]
    },
    notes: "По прибытии помощь уже не понадобится и задание успешно завершится."
  },
  {
    id: "poputchik-do-lebeka",
    title: "Попутчик до Лебека",
    type: "passenger",
    giver: "Рональд Финли",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, северное ответвление, около АЗС", mapPoint: locations.OxnardPacificHwy }],
      start: [],
      finish: [{ description: "Лебек, небольшой домик между тракстопом и базой", mapPoint: locations.Lebec }]
    },
    walkthrough: "https://www.youtube.com/watch?v=R7KRSAPWhEg"
  },
  {
    id: "pomosch-kollege",
    title: "Помощь коллеге",
    type: "other",
    giver: "Хосе Рамирез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }],
      start: [],
      finish: [{ description: "Немного восточнее Ми-Вук-Виллидж (со стороны Бриджпорта)", mapPoint: { x: 1083, y: 1086 } }]
    },
    notes: "По прибытии помощь уже не понадобится и задание успешно завершится."
  },
  {
    id: "intervyu-v-doline-smerti",
    title: "Интервью в Долине Смерти",
    type: "passenger",
    giver: "Джек Ален",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Не доезжая базы Бриджпорт, со стороны Ми-Вук-Виллидж", mapPoint: { x: 1233, y: 1020 } }],
      start: [],
      finish: [{ description: "Бишоп, у офиса", mapPoint: locations.Bishop }]
    },
    walkthrough: "https://www.youtube.com/watch?v=bmQ-le4-ryk"
  },
  {
    id: "grubiyan",
    title: "Грубиян",
    type: "passenger",
    giver: "Чарльз Лэвис",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "На разделительной между Рино и Колфаксом, не доезжая тракстопа", mapPoint: { x: 1032, y: 579 } }],
      start: [],
      finish: [{ description: "Сакраменто, напротив базы, у съезда в сторону Колфакса", mapPoint: { x: 819, y: 857 } }]
    },
    walkthrough: "https://www.youtube.com/watch?v=a5-vMPBnOHo"
  },
  {
    id: "chyornaya-marka",
    title: "Чёрная марка",
    type: "parcel",
    giver: `"Очень специальная доставка"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Рино и Колфаксом, при подъезде к Колфаксу", mapPoint: { x: 1001, y: 608 } }],
      start: [],
      finish: [{ description: "Колфакс, ближе к выезду с базы, у церкви", mapPoint: locations.Colfax }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Очень мало времени на доставку.",
    walkthrough: "https://www.youtube.com/watch?v=3rfkzpRSrKA"
  },
  {
    id: "otkhody-iz-stendisha",
    title: "Отходы из Стэндиша",
    type: "trailer",
    giver: null,
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: `Бар около Колфакса: "Вывоз бытового мусора"`, mapPoint: locations.Colfax },
        { description: `Бар около Стэндиша: "Вывоз бытового мусора"`, mapPoint: locations.Standish }
      ],
      start: [{ description: "Стэндиш, напротив заправки", mapPoint: locations.Standish }],
      finish: [{ description: "Колфакс, около выезда с базы", mapPoint: locations.Colfax }]
    }
  },
  {
    id: "chelovek-udachi",
    title: "Человек удачи",
    type: "passenger",
    giver: "Майкл Миллер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "На полпути от Стэндиша к Рино, не доезжая до тракстопа" }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    walkthrough: "https://www.youtube.com/watch?v=cPo8TdgrzOw"
  },
  {
    id: "opasnaya-doroga",
    title: "Опасная дорога",
    type: "other",
    giver: "Кеннет Дженкинс",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сразу после базы Альтурас (из Стэндиша)", mapPoint: locations.Alturas },
        { description: "Около Берни", mapPoint: locations.Burney }
      ],
      start: [],
      finish: [{ description: "Между Альтурасом и Берни, между тракстопами, у горы", mapPoint: { x: 1079, y: 165 } }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Очень мало времени на выполнение. Легче выполнить при движении из Берни, чем из Стэндиша.",
    walkthrough: "https://www.youtube.com/watch?v=tk5n532DoQQ"
  },
  {
    id: "besplatnoe-morozhenoe",
    title: "Бесплатное мороженое",
    type: "other",
    giver: "Ник",
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "При подъезде к базе Альтурас (из Стэндиша)", mapPoint: locations.Alturas },
        { description: "При подъезде к Берни (из Реддинга)", mapPoint: locations.Burney }
      ],
      start: [],
      finish: [{ description: "Со стороны базы Альтурас, ближе к городу", mapPoint: locations.Alturas }]
    },
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию не более минуты (около 40 сек.), затем автоматический отказ. Легче выполнить при движении из Берни, чем из Стэндиша."
  },
  {
    id: "uvidet-nlo",
    title: "Увидеть НЛО!",
    type: "other",
    giver: "Ник",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Между Мохаве и Палмдейлом", mapPoint: { x: 1435, y: 2120 } }],
      start: [],
      finish: [{ description: "Южнее Палмдейла", mapPoint: locations.Palmdale }]
    }
  },
  {
    id: "poputchik-bryus",
    title: "Попутчик Брюс",
    type: "passenger",
    giver: "Брюс Лэнгли",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар, около Берни, между Берни и Альтурасом", mapPoint: locations.BurneyBar }],
      start: [],
      finish: [{ description: "Альтурас, центр города", mapPoint: locations.Alturas }]
    },
    walkthrough: "https://www.youtube.com/watch?v=QBTqStF7NLM"
  },
  {
    id: "lesozagotovki",
    title: "Лесозаготовки",
    type: "other",
    giver: "Антонио Мартинез",
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "Напротив базы Сакраменто на пути от Колфакса", mapPoint: locations.Sacramento },
        { description: "Паттерсон, при движении от базы к офису", mapPoint: locations.Patterson },
        { description: "Тракстоп у Орленда при выезде с него", mapPoint: locations.Orland },
        { description: "Около базы Берни", mapPoint: locations.Burney },
        { description: "Тракстоп у Сан-Хосе при заезде на него", mapPoint: locations.SanJose },
        { description: "Тракстоп Юкайи при заезде", mapPoint: locations.Ukiah }
      ],
      start: [],
      finish: [{ description: "Бар тракстопа между Юрикой и Легеттом", mapPoint: locations.LeggettTruckStop }]
    },
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию не более минуты (около 40 сек.), затем автоматический отказ. По прибытии даётся продолжение задания."
  },
  {
    id: "lesozagotovki-2",
    title: "Лесозаготовки, часть 2",
    type: "trailer",
    giver: "Антонио Мартинез",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар тракстопа между Юрикой и Легеттом", mapPoint: locations.LeggettTruckStop }],
      start: [{ description: "Напротив базы Легетт", mapPoint: locations.Leggett }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    blockers: ["lesozagotovki"]
  },
  {
    id: "super-trak-musor",
    title: "Супер-трак мусор",
    type: "trailer",
    giver: "Мэрия г. Рино",
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бар, около Колфакса", mapPoint: locations.Colfax },
        { description: "Бар, около Стэндиша", mapPoint: locations.Standish }
      ],
      start: [{ description: "На разъезде у базы Рино, при подъезде со стороны Колфакса", mapPoint: locations.Reno }],
      finish: [{ description: "Колфакс, около выезда с базы", mapPoint: locations.Colfax }]
    },
    walkthrough: "https://www.youtube.com/watch?v=fAtyONU9kfE"
  },
  {
    id: "nelovkaya-situatsiya",
    title: "Неловкая ситуация",
    type: "trailer",
    giver: "CWA",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Окленд, на стоянке порта", mapPoint: locations.OaklandPort }],
      start: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Гринфилд, не доезжая до базы с севера, по правой стороне, за домами", mapPoint: locations.Greenfield }]
    },
    walkthrough: "https://www.youtube.com/watch?v=EFbdnC24V2g"
  },
  {
    id: "vzaimovyruchka",
    title: "Взаимовыручка",
    type: "other",
    giver: `"Paloma Post"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, на выезде с базы", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "На строящейся дороге между Кетлмен-Сити и Фресно, у развязки", mapPoint: { x: 1079, y: 1717 } }]
    },
    notes: "По прибытии помощь уже не понадобится и задание успешно завершится.",
    walkthrough: "https://www.youtube.com/watch?v=j6iGrVEdAjM"
  },
  {
    id: "petushinye-boi",
    title: "Петушиные бои",
    type: "trailer",
    giver: "Департамент полиции Сан-Хосе",
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "Если отъехать от порта Окленда в сторону Сакраменто", mapPoint: locations.Oakland },
        { description: "Если отъехать от порта Окленда в сторону Мантики", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Севернее Сан-Хосе, напротив АЗС", mapPoint: locations.SanJose }],
      finish: [{ description: "Южнее Фресно, у тракстопа напротив строящийся дороги", mapPoint: locations.Fresno }]
    },
    blockers: ["gumanitarnaya-pomosch"],
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию около игровых суток."
  },
  {
    id: "perevozka-kombayna",
    title: "Перевозка комбайна",
    type: "trailer",
    giver: "Дэвид Перез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около поворота от Фресно к Кетлмен-Сити", mapPoint: { x: 1114, y: 1623 } }],
      start: [{ description: "На повороте от Фресно к Кетлмен-Сити, около АЗС", mapPoint: { x: 1114, y: 1623 } }],
      finish: [{ description: "Кетлмен-Сити, напротив заправки", mapPoint: locations.KettlemanCity }]
    },
    notes: "Место подбора груза не указано на карте, сразу даётся конечная точка. Комбайн обнаруживаем чисто визуально.",
    walkthrough: "https://www.youtube.com/watch?v=FuapAljF3vg"
  },
  {
    id: "dobrovolnaya-pomosch-politsii",
    title: "Добровольная помощь полиции",
    type: "other",
    giver: "Ларри Шепард",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На развороте-развязке при подъезде к Окленду южнее тракстопа (со стороны Мантики)", mapPoint: { x: 587, y: 1226 } },
        { description: "Напротив тракстопа (со стороны Окленда к Мантике)", mapPoint: locations.OaklandTruckStop }
      ],
      start: [],
      finish: [{ description: "У въезда на разворот-развязку со стороны Окленда", mapPoint: { x: 557, y: 1212 } }]
    },
    notes: "Удобнее выполнять при движении от Окленда к Мантике. По прибытии помощь уже не понадобится и задание успешно завершится.",
    walkthrough: "https://www.youtube.com/watch?v=E0REC7xLmB4"
  },
  {
    id: "passazhir-do-fresno",
    title: "Пассажир до Фресно",
    type: "passenger",
    giver: "Рут Батлер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Чуть восточнее выезда с базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Мотель на тракстопе у Мерседа", mapPoint: locations.Merced }]
    },
    walkthrough: "https://www.youtube.com/watch?v=VSxv7DUTpmg"
  },
  {
    id: "chistaya-voda",
    title: "Чистая вода",
    type: "trailer",
    giver: `"Hedelson Katapulten"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При въезде на тракстоп Мантики", mapPoint: locations.Manteca },
        { description: "При движении от Мантики к Паттерсону", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Склад напротив тракстопа Паттерсона", mapPoint: locations.Patterson }],
      finish: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }]
    },
    walkthrough: "https://www.youtube.com/watch?v=ogvofGjGh8I"
  },
  {
    id: "avtorskie-ekzemplyary",
    title: "Авторские экземпляры",
    type: "parcel",
    giver: "Кевин Верн",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Чуть севернее Орленда", mapPoint: locations.Orland },
        { description: "При подъезде к Реддингу со стороны Уивервилла", mapPoint: locations.Redding }
      ],
      start: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      finish: [{ description: "Около Реддинга, немного в сторону Берни", mapPoint: locations.Redding }]
    },
    blockers: ["pivo-klientam"],
    flags: {
      persistentObject: true
    },
    notes: "При получении задания в районе Орленда времени даётся гораздо больше, хватает на обходные пути и выполнение других заданий."
  },
  {
    id: "golubinaya-pochta",
    title: "Голубиная почта",
    type: "parcel",
    giver: `"Paloma Post"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом", mapPoint: { x: 498, y: 429 } }],
      start: [],
      finish: [{ description: "Бар в Уивервилле", mapPoint: locations.Weaverville }]
    },
    walkthrough: "https://www.youtube.com/watch?v=7kcZd3yNwbY"
  },
  {
    id: "svezhaya-rybka",
    title: "Свежая рыбка",
    type: "parcel",
    giver: "Кеннет Робинсон",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У базы Берни между въездом и выездом", mapPoint: locations.Burney }],
      start: [],
      finish: [{ description: "Бар около Альтураса", mapPoint: locations.AlturasTruckStop }]
    },
    walkthrough: "https://www.youtube.com/watch?v=-Cty6m8fBFs"
  },
  {
    id: "krasiviy-vid",
    title: "Красивый вид",
    type: "other",
    giver: "Ник",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бары в окрестностях Берни", mapPoint: locations.Burney }],
      start: [],
      finish: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }]
    },
    notes: `Чтобы посмотреть, берем "О вреде алкоголя".`,
    walkthrough: "https://www.youtube.com/watch?v=9OoWfUFFCuI"
  },
  {
    id: "poputchik-v-port",
    title: "Попутчик в порт",
    type: "passenger",
    giver: "Джеффри Гилмор",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Орлендом и поворотом на Сакраменто" }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    walkthrough: "https://www.youtube.com/watch?v=FX6zmQgBrRY"
  },
  {
    id: "glaz-v-nebo",
    title: "Глаз в небо",
    type: "trailer",
    giver: `"Caltrak"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Оклендом и Сакраменто, чуть восточнее тракстопа", mapPoint: { x: 605, y: 961 } }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Юкайя, заправка на тракстопе", mapPoint: locations.Ukiah }]
    },
    walkthrough: "https://www.youtube.com/watch?v=qGVDxrKJYFs"
  },
  {
    id: "do-uivervillya",
    title: "До Уивервилля",
    type: "passenger",
    giver: "Рут Рассел",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом" }],
      start: [],
      finish: [{ description: "На въезде в Уивервилл", mapPoint: locations.Weaverville }]
    },
    blockers: ["golubinaya-pochta"]
  },
  {
    id: "kazyonniy-benzin",
    title: "Казённый бензин",
    type: "trailer",
    giver: "Джек Монтойя",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На полпути между Реддингом и Уивервиллем", mapPoint: locations.Redding },
        { description: "Около Юрики со стороны Уивервилла", mapPoint: locations.Eureka }
      ],
      start: [{ description: "Уивервилл, центр города", mapPoint: locations.Weaverville }],
      finish: [{ description: "Не доезжая Легетта, площадка с медведем перед кемпингом", mapPoint: locations.Leggett }]
    },
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Очень мало времени на взятие груза, особенно при получении задания около Юрики."
  },
  {
    id: "polnaya-avtomatizatsiya",
    title: "Полная автоматизация",
    type: "trailer",
    giver: `"Caltrak"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мохаве", mapPoint: { x: 1392, y: 1999 } }],
      start: [{ description: "Мохаве, тракстоп", mapPoint: { x: 1376, y: 1897 } }],
      finish: [{ description: "Тракстоп между Лебеком и ЛА, у СТО", mapPoint: locations.LebecSouthTruckStop }]
    }
  },
  {
    id: "bystraya-dostavka",
    title: "Быстрая доставка",
    type: "trailer",
    giver: "Хуан Лонг",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Севернее Палмдейла, у разворота где офис", mapPoint: { x: 1428, y: 2106 } }],
      start: [{ description: "Склад напротив тракстопа в Палмдейле", mapPoint: { x: 1439, y: 2154 } }],
      finish: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }]
    },
    notes: "При движении к Мохаве следует притормозить у разворота чтобы воспользоваться им, дабы не уехать достаточно далеко пока идёт диалог.",
    walkthrough: "https://www.youtube.com/watch?v=JjdZ_d3lk4U"
  },
  {
    id: "poligon",
    title: "Полигон",
    type: "other",
    giver: `"Bred Motors Bild"`,
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Севернее Мохаве", mapPoint: locations.RedRockCanyon }],
      start: [],
      finish: [{ description: "Напротив въезда на базу Мохаве", mapPoint: locations.Mojave }]
    },
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию около игровых суток. По прибытии получаем продолжение задания."
  },
  {
    id: "zemlya-sektantam",
    title: "Земля сектантам",
    type: "trailer",
    giver: `"Bred Motors Bild"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Напротив въезда на базу Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон", mapPoint: locations.Mojave }],
      finish: [{ description: "Между Оклендом и Сакраменто, чуть восточнее тракстопа", mapPoint: { x: 605, y: 961 } }]
    },
    blockers: ["poligon"]
  },
  {
    id: "poputchik",
    title: "Попутчик",
    type: "passenger",
    giver: "Элизабет Паркер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив заправки у базы Палмдейл", mapPoint: locations.Palmdale }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    notes: "Чтобы взять пассажирку, следует немного завернуть на площадку перед домиком, где она стоит.",
    walkthrough: "https://www.youtube.com/watch?v=SeVuSt-_YmI"
  },
  {
    id: "it-khoryok",
    title: "IT-хорёк",
    type: "parcel",
    giver: "Грегори Ривера",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Не доезжая базы Мерсед из Фресно", mapPoint: { x: 1000, y: 1461 } }],
      start: [],
      finish: [{ description: "Сан-Хосе, около заправки рядом с базой", mapPoint: locations.SanJose }]
    },
    walkthrough: "https://www.youtube.com/watch?v=fdcNqhM-GF8"
  },
  {
    id: "igrayut-vse",
    title: "Играют все",
    type: "trailer",
    giver: "Джон Ли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от пересечения Окснард - Санта-Барбара - Лебек", mapPoint: { x: 1099, y: 2265 } }],
      start: [{ description: "Окснард, рядом с базой, напротив офиса", mapPoint: locations.Oxnard }],
      finish: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу", mapPoint: locations.Atascadero }]
    },
    blockers: ["tsenniy-tovar-bez-prismotra"],
    walkthrough: "https://www.youtube.com/watch?v=EaChT8veT6A"
  },
  {
    id: "vazhnaya-vesch",
    title: "Важная вещь",
    type: "passenger",
    giver: `"Очень специальная доставка"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, у дальней заправки", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Между Оклендом и Сакраменто, чуть восточнее тракстопа", mapPoint: { x: 605, y: 961 } }]
    }
  },
  {
    id: "uvolnitelnaya",
    title: "Увольнительная",
    type: "passenger",
    giver: "Хуан Лонг",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Небольшая площадка между Бриджпортом и Ми-Вук-Виллидж около посёлка в горах", mapPoint: { x: 1127, y: 1064 } }],
      start: [],
      finish: [{ description: "Ми-Вук-Виллидж, напротив базы", mapPoint: locations.MiWukVillage }]
    },
    flags: {
      shortDeliveryTimer: true
    }
  },
  {
    id: "otpusknik-iz-pattersona",
    title: "Отпускник из Паттерсона",
    type: "passenger",
    giver: "Рональд Кембл",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Паттерсон, под мостом на дополнительной дороге между базой и офисом", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Оклендом и Мантикой", mapPoint: locations.OaklandTruckStop }]
    },
    walkthrough: "https://www.youtube.com/watch?v=d5JBhh79QIM"
  },
  {
    id: "ochen-srochnaya-dostavka",
    title: `"Очень Срочная Доставка"`,
    type: "passenger",
    giver: "Сара Барнес",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Бриджпортом и Бишопом", mapPoint: { x: 1322, y: 1202 } }],
      start: [],
      finish: [{ description: "Бишоп, центр города, напротив кафе", mapPoint: locations.BishopCity }]
    },
    walkthrough: "https://www.youtube.com/watch?v=004b3EKB6dQ"
  },
  {
    id: "moloko-ekspress",
    title: "Молоко-экспресс",
    type: "trailer",
    giver: "Тимоти Стаут",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Не доезжая тракстопа из Мохаве в Лон-Пайн (Red Rock Canyon)", mapPoint: locations.RedRockCanyon }],
      start: [],
      finish: [{ description: "Бишоп, около базы", mapPoint: locations.Bishop }]
    },
    walkthrough: "https://www.youtube.com/watch?v=u3t6cdXa3eM"
  },
  {
    id: "bolshoy-dzho",
    title: "Большой Джо",
    type: "passenger",
    giver: "Майкл Долтон",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Около выезда из Сан-Диего в сторону ЛА", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "У тракстопа между ЛА и Сан-Клементе", mapPoint: { x: 1538, y: 2541 } }]
    },
    walkthrough: "https://www.youtube.com/watch?v=pykdIzRvegw"
  },
  {
    id: "zvezda-indii",
    title: "Звезда Индии",
    type: "other",
    giver: "Ник",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бары около Сан-Диего", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Набережная Сан-Диего", mapPoint: { x: 1623, y: 2788 } }]
    },
    notes: `Необходимо прочитать в баре объявление "Звезда Индии" и после этого принять задание в журнале.`,
    walkthrough: "https://www.youtube.com/watch?v=5AHALREDnyY"
  },
  {
    id: "urozhayniy-god",
    title: "Урожайный год",
    type: "parcel",
    giver: "Джозеф Васкез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Сан-Диего и Темекьюлой", mapPoint: { x: 1685, y: 2584 } }],
      start: [],
      finish: [{ description: "Бар между Сан-Диего и Сан-Клементе", mapPoint: { x: 1607, y: 2712 } }]
    },
    walkthrough: "https://www.youtube.com/watch?v=8H0b1H0llxI"
  },
  {
    id: "avtovozvrat",
    title: "Автовозврат",
    type: "other",
    giver: `"Capital Motors"`,
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "Около тракстопа Темекьюлы", mapPoint: locations.Temecula },
        { description: "Недалеко от Мохаве", mapPoint: locations.Mojave }
      ],
      start: [],
      finish: [{ description: "Тракстоп около Викторвилла, у мотеля", mapPoint: locations.VictorvilleTruckStop }]
    }
  },
  {
    id: "avtovozvrat-2",
    title: "Автовозврат, часть 2",
    type: "trailer",
    giver: `"Capital Motors"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Тракстоп около Викторвилла, у мотеля", mapPoint: locations.VictorvilleTruckStop }],
      start: [{ description: "Стоянка на тракстопе Викторвилла", mapPoint: locations.VictorvilleTruckStop }],
      finish: [
        { description: "Сан-Диего, центр города, выезд на набережную (не доезжая казино)", mapPoint: locations.SanDiego }
      ]
    },
    blockers: ["avtovozvrat"]
  },
  {
    id: "tsvety-zla",
    title: "Цветы зла",
    type: "trailer",
    giver: "Кеннет Дженкинс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Викторвилла", mapPoint: locations.Victorville }],
      start: [{ description: "У самого въезда на базу Барстоу", mapPoint: locations.Barstow }],
      finish: [{ description: "Заправка напротив базы Викторвилл", mapPoint: locations.Victorville }]
    }
  },
  {
    id: "govyadina-billa",
    title: "Говядина Билла",
    type: "trailer",
    giver: "Билл Рассел",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Барстоу и Мохаве", mapPoint: { x: 1570, y: 2021 } }],
      start: [],
      finish: [{ description: "Тракстоп чуть южнее Фресно, бар", mapPoint: { x: 1178, y: 1639 } }]
    },
    walkthrough: "https://www.youtube.com/watch?v=KHN1yzvjw0I"
  },
  {
    id: "den-mula",
    title: "День мула",
    type: "passenger",
    giver: "Роберт Сойер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Бишопом и Лон-Пайн", mapPoint: locations.LonePineTruckStop }],
      start: [],
      finish: [{ description: "Бишоп, центр города, напротив кафе", mapPoint: locations.BishopCity }]
    },
    blockers: ["muly"],
    walkthrough: "https://www.youtube.com/watch?v=TjqztGir350"
  },
  {
    id: "kristina",
    title: "Кристина",
    type: "passenger",
    giver: "Кристин Стэнтон",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У въезда на базу Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }],
      start: [],
      finish: [{ description: "Бриджпорт, в городе, около выезда с базы", mapPoint: locations.Bridgeport }]
    }
  },
  {
    id: "starye-pokryshki",
    title: "Старые покрышки",
    type: "trailer",
    giver: "Роберт Джонсон",
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бар около Бишопа", mapPoint: locations.Bishop },
        { description: "Бар около Бриджпорта", mapPoint: locations.Bridgeport }
      ],
      start: [{ description: "Тракстоп между Бишопом и Бриджпортом", mapPoint: { x: 1301, y: 1147 } }],
      finish: [{ description: "У въезда на базу Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }]
    },
    notes: `Если не получается сдать груз, берем попутчика по заданию "Кристина".`
  },
  {
    id: "dostavka-aviazapchastey",
    title: "Доставка авиазапчастей",
    type: "trailer",
    giver: "Аэропорт Сан-Хосе",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Окленд, при проезде мимо стоянки порта", mapPoint: locations.OaklandPort }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Сан-Хосе, севернее базы, не доезжая тракстопа, рядом со зданием аэропорта", mapPoint: locations.SanJose }]
    },
    blockers: ["beton-dlya-poseydona"]
  },
  {
    id: "pristegnite-remni",
    title: "Пристегните ремни",
    type: "passenger",
    giver: "Томас Батлер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Кетлмен-Сити и Паттерсоном" }],
      start: [],
      finish: [{ description: "Тракстоп южнее Паттерсона, мотель", mapPoint: locations.Patterson }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Времени на выполнение мало, при этом клиент стоит со стороны противоположной той, куда ехать и называет Кетлмен-Сити. Не слушаем его и не смотрим на навигатор, едем сразу в сторону Паттерсона.",
    walkthrough: "https://www.youtube.com/watch?v=_3iwEJ7bptM"
  },
  {
    id: "passazhir-do-pattersona",
    title: "Пассажир до Паттерсона",
    type: "passenger",
    giver: "Билл МакКензи",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У южного въезда на тракстоп между Кетлмен-Сити и Паттерсоном", mapPoint: { x: 933, y: 1704 } }],
      start: [],
      finish: [{ description: "Паттерсон, напротив базы, под мостом", mapPoint: locations.Patterson }]
    },
    walkthrough: "https://www.youtube.com/watch?v=e0MNaaSz2xc"
  },
  {
    id: "vsyo-luchshee-detyam",
    title: "Всё лучшее детям",
    type: "passenger",
    giver: "Мэри Рамирез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от Мантики в сторону Сакраменто, чуть в стороне от трассы", mapPoint: locations.MantecaSacramento }],
      start: [],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    notes: "Это задание активирует цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=HNoS7fx_hb4"
  },
  {
    id: "poputchik-do-uivervilla",
    title: "Попутчик до Уивервилла",
    type: "passenger",
    giver: "Дебора Хьюз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом" }],
      start: [],
      finish: [{ description: "Бар в городе Уивервилл", mapPoint: locations.Weaverville }]
    },
    blockers: ["do-uivervillya"]
  },
  {
    id: "tovar-ili-zhizn",
    title: "Товар или жизнь",
    type: "passenger",
    giver: "Роберт Симонс",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Под мостом на разъезде Фресно-тракстоп-ремонтируемая дорога", mapPoint: locations.Fresno }],
      start: [],
      finish: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }]
    },
    walkthrough: "https://www.youtube.com/watch?v=lXy-uuB7qE8"
  },
  {
    id: "rezkiy-paren",
    title: "Резкий парень",
    type: "passenger",
    giver: "Майкл Фостер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "ЛА, у выезда с базы", mapPoint: locations.LosAngeles }],
      start: [],
      finish: [{ description: "Бар на тракстопе между ЛА и Сан-Клементе" }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Мало времени на выполнение."
  },
  {
    id: "amerikanskie-suveniry",
    title: "Американские сувениры",
    type: "trailer",
    giver: "Рут Рассел",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к стоянке порта Окленда", mapPoint: locations.OaklandPort }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Уивервилл, у въезда в город (со стороны Реддинга)", mapPoint: locations.Weaverville }]
    },
    walkthrough: "https://www.youtube.com/watch?v=llLyW71vDjc"
  },
  {
    id: "poputchik-do-orlenda",
    title: "Попутчик до Орленда",
    type: "passenger",
    giver: "Карлос Веласкез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от поворота от Сакраменто (в сторону Орленда)", mapPoint: locations.Sacramento }],
      start: [],
      finish: [{ description: "Бар на тракстопе Орленда", mapPoint: locations.Orland }]
    }
  },
  {
    id: "osminog",
    title: "Осьминог",
    type: "trailer",
    giver: "Брюс Симонс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к мосту около Юкайи", mapPoint: { x: 167, y: 889 } }],
      start: [{ description: "У моста на выезде из Юкайи", mapPoint: { x: 167, y: 889 } }],
      finish: [{ description: "Сан-Хосе, около заправки рядом с базой", mapPoint: locations.SanJose }]
    },
    notes: "Через некоторое время после доставки появляются новости о безобразиях осьминога в бассейне. Точка взятия груза не указана, прицеп ищем сами.",
    walkthrough: "https://www.youtube.com/watch?v=vfMMhqtI2mk"
  },
  {
    id: "skoroportyaschiesya-produkty",
    title: "Скоропортящиеся продукты",
    type: "trailer",
    giver: "Хосе Рамирез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от Кетлмен-Сити (из Фресно)", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Лебек, в середине тракстопа, около мотеля", mapPoint: locations.Lebec }]
    },
    notes: " Возможно несанкционированное перемещение прицепа с начальной точки.",
    walkthrough: "https://www.youtube.com/watch?v=XlE_uB8jtwY"
  },
  {
    id: "sluchayniy-passazhir",
    title: "Случайный пассажир",
    type: "passenger",
    giver: "Анжела Рассел",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }],
      start: [],
      finish: [{ description: "Мотель на тракстопе Окснарда", mapPoint: locations.Oxnard }]
    },
    walkthrough: "https://www.youtube.com/watch?v=Emxzaq4jFaI"
  },
  {
    id: "kitoboy",
    title: "Китобой",
    type: "other",
    giver: "Джанет Гриффин",
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "По дороге к Санта-Барбаре", mapPoint: locations.SantaBarbaraBoatStation },
        { description: "У базы Лебека", mapPoint: locations.Lebec }
      ],
      start: [],
      finish: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }]
    },
    blockers: ["sluchayniy-passazhir"],
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию около игровых суток.",
    walkthrough: "https://www.youtube.com/watch?v=Lz_7PVXALaY"
  },
  {
    id: "kitoboy-2",
    title: "Китобой, часть 2",
    type: "trailer",
    giver: "Джанет Гриффин",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }],
      start: [],
      finish: [{ description: "Лебек, за тракстопом, в глубине за деревьями и складом (мясокомбинат)", mapPoint: { x: 1238, y: 2048 } }]
    },
    blockers: ["kitoboy"]
  },
  {
    id: "batler-v-korobke",
    title: "Батлер в коробке",
    type: "other",
    giver: "Фред Батлер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }],
      start: [],
      finish: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }]
    },
    notes: "По прибытии получаем продолжение задания.",
    walkthrough: "https://www.youtube.com/watch?v=UN8h-Isymk0"
  },
  {
    id: "dengi-dlya-levisa",
    title: "Деньги для Лэвиса",
    type: "parcel",
    giver: "Чарльз Лэвис",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      start: [],
      finish: [{ description: "Фресно, не доезжая базы, на разделительной полосе около поворота на Кетлмен-Сити", mapPoint: locations.Fresno }]
    },
    blockers: ["batler-v-korobke"]
  },
  {
    id: "smert-rezkogo-parnya",
    title: "Смерть резкого парня",
    type: "other",
    giver: "Тимоти Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [
        { description: "Между Мохаве и Берни" },
        { description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills },
        { description: "Между Мохаве и Лон-Пайн" },
        { description: "Между Палмдейлом и Мохаве (на разделительной)" },
        { description: "Напротив поворота к базе Палмдейла", mapPoint: locations.Palmdale }
      ],
      start: [],
      finish: [{ description: "Тракстоп в Мохаве, в баре", mapPoint: locations.Mojave }]
    }
  },
  {
    id: "chyorniy-brat",
    title: "Чёрный брат",
    type: "passenger",
    giver: "Тимоти Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Сан-Клементе и Сан-Диего", mapPoint: { x: 1579, y: 2713 } }],
      start: [],
      finish: [{ description: "Напротив набережной Сан-Диего", mapPoint: { x: 1626, y: 2815 } }]
    },
    notes: "До выполнения этого задания цепочка от казино продолжаться не будет.",
    walkthrough: "https://www.youtube.com/watch?v=kuXLqrb_x-I"
  },
  {
    id: "passazhir-do-mantiki",
    title: "Пассажир до Мантики",
    type: "passenger",
    giver: "Сьюзан Хьюитт",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Ми-Вук-Виллидж, напротив заправки", mapPoint: locations.MiWukVillage }],
      start: [],
      finish: [{ description: "Мантика, перед заправкой, не доезжая базы", mapPoint: locations.Manteca }]
    },
    walkthrough: "https://www.youtube.com/watch?v=MFOAcDLaBdQ"
  },
  {
    id: "avtostop",
    title: "Автостоп",
    type: "passenger",
    giver: "Марта Брайт",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Бриджпорт, заправка у базы", mapPoint: locations.Bridgeport }]
    },
    notes: "Открывает цепочку заданий от Mitchel Apple."
  },
  {
    id: "poputchik-do-la",
    title: "Попутчик до ЛА (BGPlus: По Сан-Диего)",
    type: "passenger",
    giver: "Джейсон Нэш",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Темекьюлой и Сан-Диего" }],
      start: [],
      finish: [{ description: "Сан-Диего, около поворота с набережной (у казино)", mapPoint: { x: 1633, y: 2828 } }]
    },
    notes: "Открывает цепочку заданий от Казино.",
    walkthrough: "https://www.youtube.com/watch?v=JL89I84oBBI"
  },
  {
    id: "doroga-k-oskaru",
    title: `Дорога к "Оскару"`,
    type: "passenger",
    giver: "Сара Вуд",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      start: [],
      finish: [{ description: "У разъезда ЛА-Темекьюла-Окснард" }]
    }
  },
  {
    id: "muly",
    title: "Мулы",
    type: "trailer",
    giver: "Карлос Торрез",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар Сан-Клементе", mapPoint: locations.SanClemente }],
      start: [{ description: "У въезда на базу Сан-Клементе", mapPoint: locations.SanClemente }],
      finish: [{ description: "Бишоп, центр города, около гостиницы", mapPoint: locations.BishopCity }]
    },
    blockers: ["poputchik-do-los-andzhelesa"],
    walkthrough: "https://www.youtube.com/watch?v=T_qcselQCHY"
  },
  {
    id: "avtostopom-po-kalifornii",
    title: "Автостопом по Калифорнии",
    type: "passenger",
    giver: "Сьюзан Хилл",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      start: [],
      finish: [{ description: "Бар между Стэндишем и Альтурасом", mapPoint: locations.StandishTruckStop }]
    },
    blockers: ["doroga-k-oskaru"],
    walkthrough: "https://www.youtube.com/watch?v=z7KHESMHAak"
  },
  {
    id: "posylka-v-bar",
    title: "Посылка в бар",
    type: "parcel",
    giver: "Маргарет Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар около Альтураса", mapPoint: locations.AlturasTruckStop }],
      start: [],
      finish: [{ description: "Бар между Стэндишем и Рино", mapPoint: { x: 1138, y: 425 } }]
    },
    blockers: ["doroga-k-oskaru"]
  },
  {
    id: "dorogi-dolzhny-katitsya",
    title: "Дороги должны катиться",
    type: "trailer",
    giver: `"Caltrak"`,
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бары около Колфакса", mapPoint: locations.Colfax },
        { description: "Бары около Стэндиша", mapPoint: locations.Standish }
      ],
      start: [{ description: "Напротив базы Орленда", mapPoint: locations.Orland }],
      finish: [{ description: "Колфакс, заправка напротив базы", mapPoint: locations.Colfax }]
    },
    notes: `Объявление в баре называется "Надёжный человек для хорошей работы".`
  },
  {
    id: "turbina-v-orlend",
    title: "Турбина в Орленд",
    type: "trailer",
    giver: "Барбара Кларк",
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бары в окрестностях Орленда", mapPoint: locations.Orland },
        { description: "Бары в окрестностях Окленда", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Орленд, напротив базы", mapPoint: locations.Orland }]
    },
    blockers: ["dorogi-dolzhny-katitsya"],
    notes: "$100 000 за доставку. Неустойка более $5 млн."
  },
  {
    id: "passazhir-do-grinfilda",
    title: "Пассажир до Гринфилда",
    type: "passenger",
    giver: "Аманда Хейз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: `Сан-Франциско, недалеко от въезда в город со стороны моста "Золотые ворота"`, mapPoint: locations.SanFrancisco }],
      start: [],
      finish: [{ description: "Гринфилд, у домов напротив базы", mapPoint: locations.Greenfield }]
    },
    walkthrough: "https://www.youtube.com/watch?v=XL5hdwIxcng"
  },
  {
    id: "tsvety-dlya-pobeditelya",
    title: "Цветы для победителя",
    type: "trailer",
    giver: "Кэрол Тейлор (L.A. Show)",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Лебека", mapPoint: locations.Lebec },
        { description: "Поворот от ЛА на Лебек из Окснарда" }
      ],
      start: [{ description: "Тракстоп между Лебеком и ЛА (у мотеля)", mapPoint: locations.LebecSouthTruckStop }],
      finish: [{ description: "У выезда с базы ЛА", mapPoint: locations.LosAngeles }]
    },
    blockers: ["chelovek-udachi"]
  },
  {
    id: "zapchasti-k-vertolyotu",
    title: "Запчасти к вертолёту",
    type: "trailer",
    giver: "Гарри Бреннан",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Рядом с выездом с базы ЛА", mapPoint: locations.LosAngeles },
        { description: "При проезде мимо базы ЛА по автостраде", mapPoint: locations.LosAngeles }
      ],
      start: [{ description: "Напротив выезда с базы ЛА", mapPoint: locations.LosAngeles }],
      finish: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }]
    },
    blockers: ["poputchik-do-los-andzhelesa"],
    notes: "Место подбора груза не указано на карте, сразу даётся конечная точка. Груз берём около базы ЛА."
  },
  {
    id: "nemnozhechko-vudu",
    title: "Немножечко вуду",
    type: "parcel",
    giver: "Дэвид Хоган",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив тракстопа в Окснарде", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["triksi"]
  },
  {
    id: "otpusk-dlya-biznesmena",
    title: "Отпуск для бизнесмена",
    type: "passenger",
    giver: "Грегори Ривера",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У въезда на базу Сан-Хосе", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    walkthrough: "https://www.youtube.com/watch?v=tFizmd0CO1U"
  },
  {
    id: "kaliforniyskiy-begun",
    title: "Калифорнийский бегун",
    type: "passenger",
    giver: "Джейсон Харрис",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Около базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Чуть далее от Кетлмен-Сити в сторону Фресно", mapPoint: locations.Fresno }],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    blockers: ["novaya-forma"]
  },
  {
    id: "vozvrat-kombayna",
    title: "Возврат комбайна",
    type: "trailer",
    giver: "Дэвид Перез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У заправки в Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "У поворота на Фресно за заправкой", mapPoint: locations.Fresno }]
    },
    blockers: ["perevozka-kombayna"]
  },
  {
    id: "posylka-rut-battler",
    title: "Посылка Рут Баттлер",
    type: "parcel",
    giver: "Рут Батлер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У самого въезда на базу Мерсед", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Тракстоп в Окленде (в сторону Мантики), бар", mapPoint: locations.Oakland }]
    },
    blockers: ["passazhir-do-fresno"],
    walkthrough: "https://www.youtube.com/watch?v=cvJdY-abUhM"
  },
  {
    id: "poputchik-do-kolfaksa",
    title: "Попутчик до Колфакса",
    type: "passenger",
    giver: "Мэри Мелендез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Мантикой и Сакраменто", mapPoint: locations.MantecaSacramento }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    blockers: ["vsyo-luchshee-detyam"],
    walkthrough: "https://www.youtube.com/watch?v=WLN1h3hgC4E"
  },
  {
    id: "zastenchivaya-posylka",
    title: "Застенчивая посылка",
    type: "parcel",
    giver: "Майкл Браун",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Сан-Хосе, севернее тракстопа", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Легетт, напротив базы", mapPoint: locations.Leggett }]
    }
  },
  {
    id: "osminog-k-sroku",
    title: "Осьминог к сроку",
    type: "trailer",
    giver: "Брюс Симонс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Сан-Хосе", mapPoint: locations.SanJose }],
      start: [{ description: "У поворота к базе Сан-Хосе (в сторону Гринфилда)", mapPoint: locations.SanJose }],
      finish: [{ description: "Между Атаскадеро и Кетлмен-Сити (не доезжая тракстопа)", mapPoint: { x: 936, y: 1923 } }]
    },
    blockers: ["osminog"]
  },
  {
    id: "pritsep-s-kivi",
    title: "Прицеп с киви",
    type: "trailer",
    giver: "Дэвид Перез, Trans Tijuana",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около кафе в Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["otpusk-dlya-biznesmena"]
  },
  {
    id: "s-tonuschego-korablya",
    title: "С тонущего корабля",
    type: "passenger",
    giver: "Хосе Паттерсон",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Кетлмен-Сити и Атаскадеро" }],
      start: [],
      finish: [{ description: "За заправкой у шоссе в Атаскадеро", mapPoint: locations.Atascadero }]
    },
    notes: "Во время выполнения первых заданий от Полковника, персонаж исчезает. Позже снова появляется."
  },
  {
    id: "televizor-dlya-babushki",
    title: "Телевизор для бабушки",
    type: "parcel",
    giver: "Элизабет Беннет",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар Миндена", mapPoint: locations.Minden }],
      start: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      finish: [{ description: "Альтурас, центр города", mapPoint: locations.Alturas }]
    },
    flags: {
      persistentObject: true
    },
    notes: "С точкой за базой Рино связано очень много заданий. Это задание может некоторое время блокировать все остальные.",
    walkthrough: "https://www.youtube.com/watch?v=4UmQaQf6AOA"
  },
  {
    id: "dengi-dlya-dochurki",
    title: "Деньги для дочурки",
    type: "parcel",
    giver: "Линда Уильямс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Рино и Стэндишем" }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    blockers: ["posylka-sestre"]
  },
  {
    id: "generator-na-fermu",
    title: "Генератор на ферму",
    type: "parcel",
    giver: "Дэниэл Роуз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Ми-Вук-Виллидж, не доезжая города, небольшая грунтовая площадка", mapPoint: locations.MiWukVillage }]
    },
    flags: {
      persistentObject: true
    }
  },
  {
    id: "prizrak-loshadi",
    title: "Призрак лошади",
    type: "other",
    giver: "Ник",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе около Сан-Диего (в сторону Темекьюлы)", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Немного не доезжая базы Темекьюла (на въезде в город)", mapPoint: locations.Temecula }]
    },
    walkthrough: "https://www.youtube.com/watch?v=zD8rsP_swew"
  },
  {
    id: "chernorabochiy",
    title: "Чернорабочий",
    type: "parcel",
    giver: "Рональд Кембл",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Кетлмен-Сити и Паттерсоном", mapPoint: locations.PattersonSouthTruckStop }],
      start: [],
      finish: [{ description: "Бар на тракстопе чуть севернее Паттерсона", mapPoint: locations.Patterson }]
    },
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=FlfGnpt0kO0"
  },
  {
    id: "raskopki",
    title: "Раскопки",
    type: "trailer",
    giver: "Дебора Хьюз",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Викторвилл, возле железнодорожных путей", mapPoint: locations.Victorville },
        { description: "Мохаве у домиков", mapPoint: locations.Mojave }
      ],
      start: [{ description: "На обочине по дороге из Мохаве в Барстоу перед 2-мя мостами" }],
      finish: [{ description: "Барстоу, у въезда на тракстоп", mapPoint: locations.Barstow }]
    },
    blockers: ["poputchik-do-uivervilla"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "hendelson-katapulten",
    title: "Hendelson Katapulten",
    type: "other",
    giver: "Бертольд Шварц",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сан-Франциско", mapPoint: locations.SanFrancisco },
        { description: "Сан-Хосе", mapPoint: locations.SanJose },
        { description: "Между Сан-Франциско и Сан-Хосе" }
      ],
      start: [{ description: "Бар на тракстопе в Сан-Хосе", mapPoint: locations.SanJose }],
      finish: [{ description: "По дороге из Сан-Хосе в Сан-Франциско за аэропортом" }]
    },
    blockers: ["tainstvennaya-posylka"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Маркер не указан. По прибытии получаем продолжение задания."
  },
  {
    id: "astralniy-segregator",
    title: "Астральный сегрегатор",
    type: "trailer",
    giver: "Джон Гонсалез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "По дороге из Сан-Хосе в Сан-Франциско за аэропортом" }],
      start: [],
      finish: [{ description: "Сан-Хосе - Гринфилд рядом с электростанцией" }]
    },
    blockers: ["hendelson-katapulten"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "svezhaya-ryba",
    title: "Свежая рыба",
    type: "trailer",
    giver: "Хосе Паттерсон",
    acquisition: "roadside",
    locations: {
      acquisition: [
        { description: "По дороге из Легетта в Юрику, возле сувенирной лавки", mapPoint: locations.LeggettTruckStop },
        { description: "Леггет, поворот к базе", mapPoint: locations.Leggett }
      ],
      start: [],
      finish: [{ description: "Поворот на тракстоп между Берни и Альтурасом", mapPoint: locations.AlturasTruckStop }]
    },
    blockers: ["poputchik-do-berni"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "generator-v-bar",
    title: "Генератор в бар",
    type: "parcel",
    giver: "Хосе Паттерсон",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Оклендом и развязкой на Сакраменто", mapPoint: { x: 591, y: 1003 } }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Сан-Хосе", mapPoint: { x: 425, y: 1378 } }]
    },
    blockers: ["svezhaya-ryba"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=wjaSMaFbnyg"
  },
  {
    id: "delo-o-razvode",
    title: "Дело о разводе",
    type: "passenger",
    giver: "Анжела Рассел",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Колфаксе", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    blockers: ["nemnozhechko-vudu"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "polomka-na-trasse",
    title: "Поломка на трассе",
    type: "passenger",
    giver: "Джессика Мерфи",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Немного севернее Окснарда, около качалки", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "СТО на тракстопе между Санта-Барбарой и Атаскадеро", mapPoint: locations.SantaBarbaraTruckStop }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "skachki-v-san-diego",
    title: "Скачки в Сан-Диего",
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Сан-Клементе и Сан-Диего" }],
      start: [{ description: "У южного выезда из Сан-Клементе, небольшая площадка у закрытого поворота", mapPoint: locations.SanClemente }],
      finish: [{ description: `Сан-Диего, центр города, около "Convention Center"`, mapPoint: locations.SanDiego }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: "Возможно несанкционированное перемещение прицепа с начальной точки."
  },
  {
    id: "vozvraschenie-loshadey",
    title: "Возвращение лошадей",
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге из Сан Диего в Темекьюлу в начале развязки, напротив площадки со стоянкой" }],
      start: [{ description: "В Сан Диего, южное направление, за Convention Center", mapPoint: locations.SanDiego }],
      finish: [{ description: "Сан-Клементе, южное направление 5, около двух перекрытых съездов", mapPoint: locations.SanClemente }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "prodazha-chernogo-dyavola",
    title: `Продажа "Черного дьявола"`,
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Сан-Клементе, южное направление 5, около двух перекрытых съездов", mapPoint: locations.SanClemente }],
      start: [],
      finish: [{ description: `Сан-Диего, север, напротив отеля "Hyatt"`, mapPoint: locations.SanDiego }]
    },
    blockers: ["vozvraschenie-loshadey"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "o-vrede-alkogolya",
    title: "О вреде алкоголя",
    type: "other",
    giver: "Брюс Грей",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }],
      start: [],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: `Берем чтобы посмотреть "Красивый вид".`,
    walkthrough: "https://www.youtube.com/watch?v=bI5I9Y61HIQ"
  },
  {
    id: "tainstvennaya-posylka",
    title: "Таинственная посылка",
    type: "parcel",
    giver: "Джессика Мерфи",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Санта-Барбарой и Атаскадеро", mapPoint: locations.SantaBarbaraTruckStop }],
      start: [],
      finish: [{ description: "Бар в Сан-Хосе", mapPoint: locations.SanJose }]
    },
    blockers: ["polomka-na-trasse"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "poputchik-do-berni",
    title: "Попутчик до Берни",
    type: "passenger",
    giver: "Патриция Грей",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Стэндишем и Рино" }],
      start: [],
      finish: [{ description: "Берни, напротив базы", mapPoint: locations.Burney }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "neobychniy-stroymaterial",
    title: "Необычный стройматериал",
    type: "trailer",
    giver: "Роберт Джонсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Ми-Вук-Виллидж, напротив базы", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Орленд, напротив базы", mapPoint: locations.Orland }]
    },
    blockers: ["passazhir-do-mantiki"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "zapasnoe-koleso",
    title: "Запасное колесо",
    type: "parcel",
    giver: "Дэниэл Хейз",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Мохаве и Барстоу" }],
      start: [],
      finish: [{ description: "Немного севернее Викторвилла", mapPoint: locations.Victorville }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "vsporotye-kolesa",
    title: "Вспоротые колеса",
    type: "other",
    giver: "Хуан Лонг",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В Уивервилле", mapPoint: locations.Weaverville }],
      start: [],
      finish: [{ description: "Миля севернее бара в Юрике" }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "peshkom-do-rino",
    title: "Пешком до Рино",
    type: "passenger",
    giver: "Роналд Росс",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Смотровая площадка южнее Рино", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "poputchik-do-los-andzhelesa",
    title: "Попутчик до Лос-Анджелеса",
    type: "passenger",
    giver: "Грегори Вилкокс",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У въезда на базу Сан-Клементе", mapPoint: locations.SanClemente }],
      start: [],
      finish: [{ description: "ЛА, у заправки рядом с базой", mapPoint: locations.LosAngeles }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "abrikosy",
    title: "Абрикосы",
    type: "trailer",
    giver: "Фред Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Окснардом и Санта-Барбарой", mapPoint: locations.OxnardNorthTruckStop }],
      start: [],
      finish: [{ description: "Лебек, между тракстопом и базой", mapPoint: locations.Lebec }]
    },
    blockers: ["poputchik"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Может быть глюк при выходе из бара."
  },
  {
    id: "besy-v-atake",
    title: "Бесы в атаке",
    type: "other",
    giver: "Фред Фукс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между мостом Bay Bridge и Сан-Хосе" }],
      start: [],
      finish: [{ description: "Гринфилд, в западной части города", mapPoint: locations.Greenfield }]
    },
    flags: {
      shortDeliveryTimer: true,
      requiresBgPlus: true
    },
    notes: "Мало времени на выполнение."
  },
  {
    id: "trudnosti-slezhki",
    title: "Трудности слежки",
    type: "passenger",
    giver: "Ф.Б.Р.К.",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рядом с озером между Уивервиллом и Реддингом" }],
      start: [],
      finish: [{ description: "Юрика, центр города, после поворота", mapPoint: locations.Eureka }]
    },
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=w2g9HkwEKas"
  },
  {
    id: "posylka-sestre",
    title: "Посылка сестре",
    type: "parcel",
    giver: "Гэри Вуд",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Кетлмен-Сити и Паттерсоном", mapPoint: locations.PattersonSouthTruckStop }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    blockers: ["moloko-ekspress"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "turist",
    title: "Турист",
    type: "passenger",
    giver: "Михаэль Хагиес",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Рино и Стэндишем" }],
      start: [],
      finish: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: "Более 900 мин на выполнение."
  },
  {
    id: "energiya-solntsa",
    title: "Энергия Солнца",
    type: "trailer",
    giver: "Фред Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между ЛА и Сан-Клементе" }],
      start: [],
      finish: [{ description: "I15 север, выезд из Викторвилла", mapPoint: locations.Victorville }]
    },
    blockers: ["zapasnoe-koleso"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "legendarniy-traker",
    title: "Легендарный тракер",
    type: "passenger",
    giver: "Ларри Бейкер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Сан-Клементе и Сан-Диего" }],
      start: [],
      finish: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    notes: `Открывает цепочку заданий дополнения "Большие Гонки".`
  },
  {
    id: "brakovannye-telefony",
    title: "Бракованные телефоны",
    type: "trailer",
    giver: "Фред Доналдсон",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Тракстоп южнее Гринфилда", mapPoint: locations.Greenfield },
        { description: "Около Атаскадеро", mapPoint: locations.Atascadero }
      ],
      start: [{ description: "Атаскадеро", mapPoint: locations.Atascadero }],
      finish: [{ description: "Сан-Симион - Санта-Круз", mapPoint: { x: 478, y: 1738 } }]
    },
    groupId: "bolshie-gonki",
    blockers: ["legendarniy-traker"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "konfiskovanniy-gruz",
    title: "Конфискованный груз",
    type: "trailer",
    giver: "Томас Байлер",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Оклендом и Мантикой" },
        { description: "В Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Тракстоп между Оклендом и развязкой Реддинг - Мантика" }],
      finish: [{ description: "Пасифика, в центре напротив АЗС", mapPoint: locations.Pacifica }]
    },
    groupId: "bolshie-gonki",
    blockers: ["brakovannye-telefony"],
    flags: {
      requiresMonsterCup: true
    },
    notes: "ВНИМАНИЕ: Невозможно сдать при включенной опции исправления машин персонажей (в моде BGPlus)."
  },
  {
    id: "pomosch-konkurentu",
    title: "Помощь конкуренту",
    type: "trailer",
    giver: "Ларри Бейкер",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от тракстопа между Минденом и Бриджпортом" },
        { description: "В Мантике на дороге к складам", mapPoint: locations.Manteca }
      ],
      start: [{ description: "Бриджпорт, напротив базы", mapPoint: locations.Bridgeport }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "bolshie-gonki",
    blockers: ["konfiskovanniy-gruz"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "novye-dvigateli",
    title: "Новые двигатели",
    type: "trailer",
    giver: "Томас Старк",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Рино, у развязки со стороны Колфакса", mapPoint: locations.Reno }],
      finish: [{ description: "Сан-Франциско, в черте города", mapPoint: locations.SanFrancisco }]
    },
    groupId: "bolshie-gonki",
    blockers: ["pomosch-konkurentu"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=4mS2n35AZt4"
  },
  {
    id: "poteryanniy-sudya",
    title: "Потерянный судья",
    type: "passenger",
    giver: "Джейсон Харрис",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Франциско и Сан-Хосе или Оклендом" }],
      start: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }],
      finish: [{ description: "Легетт, перекрёсток напротив базы", mapPoint: locations.Leggett }]
    },
    groupId: "bolshie-gonki",
    blockers: ["novye-dvigateli"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "promo-aktsiya",
    title: "Промо-акция",
    type: "trailer",
    giver: "Джейсон Харрис",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Симион и Санта-Круз" }],
      start: [{ description: "Кетлмен-Сити, напротив кафе", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Окснард, за базой", mapPoint: locations.Oxnard }]
    },
    groupId: "bolshie-gonki",
    blockers: ["poteryanniy-sudya"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "poteryanniy-treyler",
    title: "Потерянный трейлер",
    type: "trailer",
    giver: "Джейсон Харрис",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Уивервилле", mapPoint: locations.Weaverville }],
      start: [{ description: "Уивервилл, центр города", mapPoint: locations.Weaverville }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "bolshie-gonki",
    blockers: ["promo-aktsiya"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=kRkcSWtL6Pw"
  },
  {
    id: "trudnosti-perevoda",
    title: "Трудности перевода",
    type: "passenger",
    giver: "Аманда Хейз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, под мостом поворота на Колфакс", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Минден, центр города", mapPoint: locations.Minden }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=sme7nEBTfUs"
  },
  {
    id: "dosadnaya-oshibka",
    title: "Досадная ошибка",
    type: "passenger",
    giver: "Джон Гонзалес",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }],
      start: [],
      finish: [{ description: "Тракстоп между Кетлмен-Сити и Паттерсоном", mapPoint: locations.PattersonSouthTruckStop }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Можно везти пассажира по секретной дороге."
  },
  {
    id: "devushki-lyubyat-sportsmenov",
    title: "Девушки любят спортсменов",
    type: "passenger",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Минденом и Рино", mapPoint: { x: 1186, y: 659 } },
        { description: "Около Бриджпорта", mapPoint: { x: 1144, y: 1047 } }
      ],
      start: [{ description: "Севернее Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      finish: [{ description: `Бишоп, около кафе "Ok Food Service"`, mapPoint: locations.BishopCity }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=gLykegdzeoE"
  },
  {
    id: "turisticheskaya-programma",
    title: "Туристическая программа",
    type: "passenger",
    giver: "Аманда Лонг",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Колфакс, напротив базы у заправки", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Орленд, у развязки (в сторону Сакраменто)", mapPoint: locations.Orland }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=vtZww5wsQYE"
  },
  {
    id: "kuzen-roman",
    title: "Кузен Роман",
    type: "trailer",
    giver: "Рональд Роуз",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [{ description: "Атаскадеро, около тракстопа", mapPoint: locations.Atascadero }],
      finish: [{ description: "Между Гринфилдом и Сан-Хосе", mapPoint: { x: 677, y: 1601 } }]
    },
    groupId: "bolshie-gonki",
    blockers: ["turisticheskaya-programma"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=aHkEcltahf8"
  },
  {
    id: "zagadochniy-poputchik",
    title: "Загадочный попутчик",
    type: "passenger",
    giver: "Кевин Фрост",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, недалеко от офиса Топокинаки", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бейкерсфилд, севернее офиса у съезда с базы", mapPoint: locations.Bakersfield }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "kaliforniyskoe-bratstvo",
    title: "Калифорнийское братство",
    type: "passenger",
    giver: "Антонио Маркез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      start: [{ description: "Между Бишопом и Бриджпортом" }],
      finish: [{ description: "Юрика, центр города, после поворота", mapPoint: locations.Eureka }]
    },
    groupId: "bolshie-gonki",
    blockers: ["pivo-klientam"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "perevozchik",
    title: "Перевозчик",
    type: "parcel",
    giver: "Рональд Райт",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Сан-Франциско", mapPoint: locations.SanFrancisco }],
      start: [],
      finish: [{ description: "Бар между Сан-Франциско и Санта-Круз" }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "skandalniy-pevets",
    title: "Скандальный певец",
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Лебек", mapPoint: locations.Lebec }],
      start: [{ description: "Сан-Диего, напротив набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Стартовое задание в линейке про Майка (бывший Чернобыль)."
  },
  {
    id: "podgotovka-kontserta",
    title: "Подготовка концерта",
    type: "trailer",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Район Атаскадеро и ближайшие города", mapPoint: locations.Atascadero }],
      start: [{ description: "Атаскадеро, под мостом", mapPoint: locations.Atascadero }],
      finish: [{ description: "Пасифика, центр города у жилых домов", mapPoint: locations.Pacifica }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Продолжение линейки заданий про Майка.",
    walkthrough: "https://www.youtube.com/watch?v=68EaQIAO0Po"
  },
  {
    id: "vozvraschenie-mayka",
    title: "Возвращение Майка",
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Франциско", mapPoint: locations.SanFrancisco }],
      start: [{ description: "Между Сан-Франциско и Санта-Круз", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Бар в Сан-Симионе", mapPoint: locations.SanSimeon }]
    },
    groupId: "bolshie-gonki",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Окончание линейки заданий про Майка.",
    walkthrough: "https://www.youtube.com/watch?v=NUPKNpSFYD8"
  },
  {
    id: "evakuatsiya",
    title: "Эвакуация",
    type: "other",
    giver: `"Trans Tijuana"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Окленд, стоянка порта, выезд", mapPoint: locations.OaklandPort },
        { description: "Между Гринфилдом и Сан-Хосе", mapPoint: { x: 674, y: 1588 } },
        { description: "При выезде из Сан-Франциско", mapPoint: locations.SanFrancisco }
      ],
      start: [],
      finish: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }]
    },
    groupId: "trans-tijuana",
    notes: "По прибытии получаем продолжение задания.",
    walkthrough: "https://www.youtube.com/watch?v=IXl-yIjaDdU"
  },
  {
    id: "evakuatsiya-prodolzhenie",
    title: "Эвакуация, продолжение",
    type: "passenger",
    giver: `"Trans Tijuana"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }],
      start: [],
      finish: [{ description: "У въезда на разворот-развязку со стороны Окленда", mapPoint: { x: 557, y: 1212 } }]
    },
    groupId: "trans-tijuana",
    blockers: ["evakuatsiya"]
  },
  {
    id: "pivo-klientam",
    title: "Пиво - клиентам",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У тракстопа севернее Легетта", mapPoint: locations.LeggettTruckStop }],
      start: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      finish: [{ description: "Не доезжая до Легетта, площадка с медведем перед кемпингом", mapPoint: locations.Leggett }]
    },
    groupId: "trans-tijuana"
  },
  {
    id: "pochtoviy-vyzov",
    title: "Почтовый вызов",
    type: "other",
    giver: `"Trans Tijuana"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Напротив тракстопа западнее Сакраменто (из Окленда)", mapPoint: { x: 565, y: 1010 } },
        { description: "Около Колфакса (из Рино)", mapPoint: locations.Colfax }
      ],
      start: [],
      finish: [{ description: "Бар на тракстопе между Колфаксом и Сакраменто", mapPoint: { x: 899, y: 716 } }]
    },
    groupId: "trans-tijuana",
    blockers: ["otkhody-iz-stendisha"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "pochtovaya-dostavka",
    title: "Почтовая доставка",
    type: "parcel",
    giver: `"Trans Tijuana"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Колфаксом и Сакраменто" }],
      start: [],
      finish: [{ description: "Стэндиш, напортив заправки", mapPoint: locations.Standish }]
    },
    groupId: "trans-tijuana",
    blockers: ["pochtoviy-vyzov"]
  },
  {
    id: "gazeta-i-armatura",
    title: "Газета и арматура",
    type: "passenger",
    giver: `Дэвид Гриффин, "Trans Tijuana"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Склад напротив тракстопа Паттерсона", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Мантика, немного в сторону Ми-Вук-Виллидж, у рыбного магазина с плакатом рекламы кваса", mapPoint: locations.Manteca }]
    },
    groupId: "trans-tijuana"
  },
  {
    id: "chuzhaya-rabota",
    title: "Чужая работа",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Хосе и Гринфилдом недалеко от тракстопа" }],
      start: [{ description: "Гринфилд, не доезжая базы с севера по правой стороне за домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Атаскадеро, площадка при выезде с дальней стоянки, около тракстопа", mapPoint: locations.Atascadero }]
    },
    groupId: "trans-tijuana",
    blockers: ["gazeta-i-armatura"]
  },
  {
    id: "neispravniy-refrizherator",
    title: "Неисправный рефрижератор",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "При подъезде из Лебека к развилке Бейкерсфилда", mapPoint: locations.BakersfieldJunction }],
      start: [],
      finish: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }]
    },
    groupId: "trans-tijuana"
  },
  {
    id: "bolnye-ryobra",
    title: "Больные рёбра",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе около Лебека", mapPoint: locations.LebecNorthTruckStop }],
      start: [{ description: "На стоянке около бара", mapPoint: locations.LebecNorthTruckStop }],
      finish: [{ description: "Окснард, северное ответвление, около АЗС", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "trans-tijuana",
    walkthrough: "https://www.youtube.com/watch?v=9NS5oc16BUA"
  },
  {
    id: "myaso-dlya-chempiona",
    title: "Мясо для чемпиона",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Берни и смотровой площадкой" },
        { description: "У разъезда Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Тракстоп в Реддинге, у мотеля", mapPoint: locations.Redding }],
      finish: [{ description: "Берни, у офиса", mapPoint: locations.Burney }]
    },
    groupId: "rainbow-ltd",
    notes: "Открывает цепочку от Колмена."
  },
  {
    id: "penistoe-pivo",
    title: "Пенистое пиво",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Реддинга (из Берни)", mapPoint: locations.Redding }],
      start: [{ description: "Напротив выезда с базы Уивервилла", mapPoint: locations.Weaverville }],
      finish: [{ description: "Реддинг, у заправки на въезде со стороны Уивервилла", mapPoint: locations.Redding }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "vino-iz-solnechnogo-mestechka",
    title: "Вино из солнечного местечка",
    type: "trailer",
    giver: "Билл Уолкер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около тракстопа Викторвилл", mapPoint: locations.VictorvilleTruckStop }],
      start: [{ description: "Темекьюла, недалеко от выезда с базы в сторону Сан-Диего, небольшая стоянка в стороне от дороги", mapPoint: locations.Temecula }],
      finish: [{ description: "ЛА, у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "reklama-v-rino",
    title: "Реклама в Рино",
    type: "trailer",
    giver: `Билл Уолкер для "Shasta Festival"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Рино", mapPoint: locations.Reno }],
      start: [{ description: "Стэндиш, напротив заправки", mapPoint: locations.Standish }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "poni-ekspress",
    title: "Пони-экспресс",
    type: "trailer",
    giver: "Билл Уолкер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Ми-Вук-Виллидж, напротив базы", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Бриджпорт, напротив выезда с базы", mapPoint: locations.Bridgeport }]
    },
    groupId: "rainbow-ltd",
    blockers: ["passazhir-do-mantiki"],
    walkthrough: "https://www.youtube.com/watch?v=BtYSdzKu9lc"
  },
  {
    id: "katapulten-snova-v-stroyu",
    title: "Катапультен снова в строю",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Лебека", mapPoint: locations.Lebec }],
      start: [{ description: "Южнее Сан-Хосе, не доезжая тракстопа", mapPoint: locations.SanJose }],
      finish: [{ description: "Окснард, северное ответвление, недалеко от ж/д путей", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "tsvety-dlya-stariny-billa",
    title: "Цветы для старины Билла",
    type: "other",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении от Колфакса к Рино, у турникетов" }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Стэндишем и Рино" }]
    },
    groupId: "rainbow-ltd",
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "tsvety-dlya-stariny-billa-2",
    title: "Цветы для старины Билла, часть 2",
    type: "parcel",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Стэндишем и Рино" }],
      start: [],
      finish: [{ description: "Бар на тракстопе западнее Сакраменто", mapPoint: locations.SacramentoTruckStop }]
    },
    groupId: "rainbow-ltd",
    blockers: ["tsvety-dlya-stariny-billa"]
  },
  {
    id: "zdorovaya-konkurentsiya",
    title: "Здоровая конкуренция",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Около въезда на базу Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "tsvetnoy-metall",
    title: "Цветной металл",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Клементе", mapPoint: locations.SanClemente }],
      start: [{ description: "Тракстоп Сан-Клементе, около мотеля", mapPoint: locations.SanClemente }],
      finish: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "posylka-dlya-kaboyashi",
    title: "Посылка для Кабояши",
    type: "other",
    giver: "Билл Уолкер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Район Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Бар в Альтурасе", mapPoint: locations.Alturas }]
    },
    groupId: "rainbow-ltd",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "posylka-dlya-kaboyashi-ch-2",
    title: "Посылка для Кабояши, часть 2",
    type: "parcel",
    giver: "Билл Уолкер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Альтурасе", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Рино, за офисом", mapPoint: locations.Reno }]
    },
    groupId: "rainbow-ltd",
    blockers: ["posylka-dlya-kaboyashi"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "posylka-dlya-mistera-o-zh",
    title: "Посылка для мистера О.Ж.",
    type: "other",
    giver: "Виктор Колмен",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сакраменто", mapPoint: locations.Sacramento }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Сакраменто", mapPoint: locations.SacramentoTruckStop }]
    },
    groupId: "rainbow-ltd",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "trubka-dlya-gospodina-o-zh",
    title: "Трубка для господина О.Ж.",
    type: "parcel",
    giver: "Билл Уолкер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе в Сакраменто", mapPoint: locations.SacramentoTruckStop }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "rainbow-ltd",
    blockers: ["posylka-dlya-mistera-o-zh"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "prazdnik-mistera-o-zh",
    title: "Праздник мистера О.Ж.",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Тракстоп южнее Гринфилда", mapPoint: locations.Greenfield }],
      start: [{ description: "Гринфилд, центр города, напротив базы", mapPoint: locations.Greenfield }],
      finish: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу", mapPoint: locations.Atascadero }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "katapulten-snova-v-stroyu-2",
    title: "Катапультен снова в строю? часть 2",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Палмдейла", mapPoint: locations.Palmdale }],
      start: [{ description: "Окснард, северное ответвление, недалеко от ж/д путей", mapPoint: locations.OxnardPacificHwy }],
      finish: [{ description: "Между Сан-Хосе и Гринфилдом, чуть севернее тракстопа" }]
    },
    groupId: "rainbow-ltd",
    blockers: ["katapulten-snova-v-stroyu"]
  },
  {
    id: "krasnye-piki-chyornye-chervy",
    title: "Красные пики, чёрные червы",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Колфаксом и Рино у турникетов (в сторону Рино)" }],
      start: [{ description: "Тракстоп южнее Окленда, стоянка у бара", mapPoint: locations.Oakland }],
      finish: [{ description: "Мантика, у шоссе напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "nuclear-meltdowns",
    title: "Nuclear Meltdowns",
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА" }],
      start: [],
      finish: [{ description: "Мотель на тракстопе у Палмдейла", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "shou-dolzhno-nachinatsya",
    title: "Шоу должно начинаться",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Гринфилда", mapPoint: locations.Greenfield }],
      start: [{ description: "Атаскадеро, стоянка в глубине, за домами", mapPoint: locations.Atascadero }],
      finish: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "osobo-vygodniy-kontrakt",
    title: "Особо выгодный контракт",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В Сан-Франциско, в черте города", mapPoint: locations.SanFrancisco }],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "na-stolitsu",
    title: "На столицу!",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к стоянке порта Окленда", mapPoint: locations.OaklandPort }],
      start: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Сакраменто, у офиса (стоянка за офисом)", mapPoint: locations.Sacramento }]
    },
    groupId: "rainbow-ltd",
    blockers: ["shou-dolzhno-nachinatsya"]
  },
  {
    id: "kontsert-v-mantike",
    title: "Концерт в Мантике",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По выезде из Мантики в сторону Сакраменто", mapPoint: locations.Manteca }],
      start: [{ description: "Сакраменто, у офиса (стоянка за офисом)", mapPoint: locations.Sacramento }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "rainbow-ltd",
    blockers: ["na-stolitsu"]
  },
  {
    id: "trans-yadernoe-fresno",
    title: "Транс-ядерное Фресно",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Если немного отъехать от Мантики в сторону развилки на Сакраменто", mapPoint: locations.Sacramento },
        { description: "При сворачивании с трассы на базу Паттерсона со стороны Мантики" }
      ],
      start: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      finish: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }]
    },
    groupId: "rainbow-ltd",
    notes: `Следует за "Концертом в Мантике".`
  },
  {
    id: "iz-fresno-s-lyubovyu",
    title: "Из Фресно с любовью",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Если отъехать от Фресно", mapPoint: locations.Fresno }],
      start: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }],
      finish: [{ description: "Бейкерсфилд, у офиса", mapPoint: locations.Bakersfield }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "palmdeyl-meltdown",
    title: "Палмдейл Meltdown",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }],
      start: [{ description: "Бейкерсфилд, у офиса", mapPoint: locations.Bakersfield }],
      finish: [{ description: "Палмдейл, за зданием офиса", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd",
    blockers: ["iz-fresno-s-lyubovyu"]
  },
  {
    id: "finishnaya-pryamaya",
    title: "Финишная прямая",
    type: "trailer",
    giver: `Виктор Колмен, "Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Мохаве из Барстоу", mapPoint: locations.Mojave },
        { description: "Из Барстоу в Мохаве" }
      ],
      start: [{ description: "Палмдейл, за зданием офиса", mapPoint: locations.Palmdale }],
      finish: [{ description: "ЛА, на повороте: база ЛА - Кетлмен-Сити (пересечение I10 и I110)" }]
    },
    groupId: "rainbow-ltd",
    blockers: ["palmdeyl-meltdown"]
  },
  {
    id: "spasyonniy-svet",
    title: "Спасённый свет",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около базы Минден в стороны Рино", mapPoint: { x: 1186, y: 659 } },
        { description: "На разъезде Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Колфакс, у заправки напортив базы", mapPoint: locations.Colfax }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez",
    notes: "Открывает цепочку от Фернандеза."
  },
  {
    id: "proverka-svyazi",
    title: "Проверка связи",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от базы Минден (в сторону Бриджпорта)", mapPoint: locations.Minden }],
      start: [{ description: "Бриджпорт, напротив базы", mapPoint: locations.Bridgeport }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez"
  },
  {
    id: "detskie-igry",
    title: "Детские игры",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У базы Мерседа при движении к Мантике", mapPoint: locations.Merced }],
      start: [{ description: "Мантика, склад около ж/д путей", mapPoint: locations.Manteca }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez"
  },
  {
    id: "tv-dlya-neonovogo-vavilona",
    title: "ТВ для Неонового Вавилона",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окленда", mapPoint: locations.Oakland }],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez",
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=uzU4SYP9sxA"
  },
  {
    id: "nesrochniy-vozvrat",
    title: "Несрочный возврат",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "У базы Берни между въездом и выездом", mapPoint: locations.Burney }]
    },
    groupId: "dzhozef-fernandez",
    blockers: ["tv-dlya-neonovogo-vavilona"],
    walkthrough: "https://www.youtube.com/watch?v=Nq9eebeNKBU"
  },
  {
    id: "domashnee-video",
    title: "Домашнее видео",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Рино из Колфакса (за турникетами)", mapPoint: locations.Reno }],
      start: [{ description: "Минден, у южного выезда из города", mapPoint: locations.Minden }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "pischevye-otkhody",
    title: "Пищевые отходы",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Бишоп, южный въезд в город (у автобусной остановки)", mapPoint: locations.BishopCity }]
    },
    groupId: "dzhozef-fernandez",
    blockers: ["domashnee-video"],
    walkthrough: "https://www.youtube.com/watch?v=aeeK62GPK-I"
  },
  {
    id: "cd",
    title: "CD",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Напротив смотровой площадки Берни", mapPoint: locations.Burney },
        { description: "Между Уивервиллом и Реддингом", mapPoint: { x: 498, y: 429 } }
      ],
      start: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez",
    walkthrough: "https://www.youtube.com/watch?v=jTqp6ccyBJs"
  },
  {
    id: "super-plazma",
    title: "Супер-плазма",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Мохаве со стороны Лон-Пайн", mapPoint: locations.RedRockCanyon }],
      start: [{ description: "Палмдейл, площадка около шоссе у поворота к тракстопу", mapPoint: locations.Palmdale }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "dzhozef-fernandez",
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=FQNs2YZX2AA"
  },
  {
    id: "ochen-vazhniy-klient",
    title: "Очень важный клиент",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Бриджпорт, площадка напротив выезда с базы", mapPoint: locations.Bridgeport }]
    },
    groupId: "dzhozef-fernandez",
    blockers: ["super-plazma"],
    walkthrough: "https://www.youtube.com/watch?v=-ayuF9vRtds"
  },
  {
    id: "steklyannye-aksessuary",
    title: "Стеклянные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Сан-Хосе", mapPoint: locations.SanJose },
        { description: "Между Рино и Колфаксом у турникетов" }
      ],
      start: [{ description: "Напротив заправки, около магазина АМС (от Сан-Хосе к Окленду)" }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "laura-rouz",
    notes: "Первое задание для Бутиков Гламур."
  },
  {
    id: "derevyannye-aksessuary",
    title: "Деревянные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом" }],
      start: [{ description: "Уивервилл, центр города, напротив выезда с базы", mapPoint: locations.Weaverville }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "laura-rouz"
  },
  {
    id: "kosmetika",
    title: "Косметика",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к базе ЛА", mapPoint: locations.LosAngeles }],
      start: [{ description: "ЛА, у заправки на выезде с базы", mapPoint: locations.LosAngeles }],
      finish: [{ description: "Сан-Диего, центр города, у поворота на набережную (у казино)", mapPoint: locations.SanDiego }]
    },
    groupId: "laura-rouz"
  },
  {
    id: "kozhanye-aksessuary",
    title: "Кожаные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, у заправки", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "laura-rouz"
  },
  {
    id: "izyskannaya-sol-dlya-vann",
    title: "Изысканная соль для ванн",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "laura-rouz",
    notes: "Это заключительное задание от Бутиков Гламур.",
    walkthrough: "https://www.youtube.com/watch?v=T5ieE9VJZI4"
  },
  {
    id: "triksi",
    title: "Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, напротив тракстопа", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Окснардом и Санта-Барбарой", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "triksi",
    notes: "Открывает цепочку заданий от Трикси."
  },
  {
    id: "pokatushki-s-triksi",
    title: "Покатушки с Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Санта-Барбара, бар в центре города", mapPoint: locations.SantaBarbara }],
      start: [],
      finish: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }]
    },
    groupId: "triksi",
    blockers: ["triksi"]
  },
  {
    id: "paket-dlya-levisa",
    title: "Пакет для Лэвиса",
    type: "parcel",
    giver: "Джеймс Райт",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }],
      start: [],
      finish: [{ description: "Колфакс, у выезда с базы", mapPoint: locations.Colfax }]
    },
    groupId: "triksi",
    blockers: ["pokatushki-s-triksi"]
  },
  {
    id: "opyat-triksi",
    title: "Опять Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: `При подъезде к мосту "Золотые ворота"`, mapPoint: locations.SanFranciscoGoldenGate }],
      start: [{ description: `Смотровая площадка у северного въезда на мост "Золотые ворота"` }],
      finish: [{ description: "Гринфилд, чуть южнее тракстопа со стороны Атаскадеро", mapPoint: { x: 735, y: 1733 } }]
    },
    groupId: "triksi",
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "На то, чтобы подобрать Трикси, времени даётся очень мало. Однако кататься она готова более 180 мин."
  },
  {
    id: "skotovoz",
    title: "Скотовоз",
    type: "trailer",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сан-Диего", mapPoint: locations.SanDiego },
        { description: "Сан-Франциско", mapPoint: locations.SanFrancisco }
      ],
      start: [{ description: "У поворота к тракстопу Сан-Диего-Темекьюла", mapPoint: { x: 1728, y: 2735 } }],
      finish: [{ description: "Альтурас, на углу", mapPoint: locations.Alturas }]
    },
    groupId: "triksi",
    notes: "Крайне выгодное задание. После сдачи появляются: газета в нескольких барах и сообщение по СВ-радио, которых так и не удалось обнаружить."
  },
  {
    id: "vstrecha-s-triksi",
    title: "Встреча с Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Мерседом" }],
      start: [{ description: "Бар на тракстопе у Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Бар на тракстопе в Атаскадеро", mapPoint: locations.Atascadero }]
    },
    groupId: "triksi"
  },
  {
    id: "prosto-posylka",
    title: `"Просто посылка"`,
    type: "other",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Лебек, в центре города на тупиковой улице", mapPoint: locations.Lebec },
        { description: "Лебек, между северной развязкой и тракстопом", mapPoint: locations.Lebec }
      ],
      start: [],
      finish: [{ description: "Бар на тракстопе в Лебеке", mapPoint: locations.Lebec }]
    },
    groupId: "triksi",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "prosto-posylka-2",
    title: `"Просто посылка", часть 2`,
    type: "parcel",
    giver: "Трикси",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе в Лебеке", mapPoint: locations.Lebec }],
      start: [],
      finish: [{ description: "Рино, южный выезд", mapPoint: locations.Reno }]
    },
    groupId: "triksi",
    blockers: ["prosto-posylka"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Самая дорогая посылка в игре."
  },
  {
    id: "ot-triksi-s-lyubovyu",
    title: "От Трикси с любовью",
    type: "other",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Паттерсона", mapPoint: locations.Patterson },
        { description: "Около Мантики", mapPoint: locations.Manteca }
      ],
      start: [],
      finish: [{ description: "Бар на тракстопе между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }]
    },
    groupId: "triksi",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания.",
    walkthrough: "https://www.youtube.com/watch?v=QXNiEGFiD4g"
  },
  {
    id: "ot-triksi-s-lyubovyu-2",
    title: "От Трикси с любовью, часть 2",
    type: "parcel",
    giver: "Трикси",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Мантикой и Паттерсоном" }],
      start: [],
      finish: [{ description: "Рино, южный выезд", mapPoint: locations.Reno }]
    },
    groupId: "triksi",
    blockers: ["ot-triksi-s-lyubovyu"],
    flags: {
      requiresBgPlus: true
    },
    notes: "ВНИМАНИЕ!! Необходим баланс 71000+. При выполнении задания деньги отбираются. Дешевле отказаться от выполнения задания. Последнее задание от Трикси."
  },
  {
    id: "gumanitarnaya-pomosch",
    title: "Гуманитарная помощь",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "У въезда в базу Кетлмен-Сити", mapPoint: locations.KettlemanCity },
        { description: "Недалеко от Атаскадеро на 41-м", mapPoint: locations.Atascadero },
        { description: "При движении от Атаскадеро к Санта-Барбаре", mapPoint: { x: 840, y: 2143 } },
        { description: "Севернее Сан-Хосе", mapPoint: locations.SanJoseOakland }
      ],
      start: [{ description: "Гринфилд, в дальней, западной, части города между домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    notes: "Открывает цепочку заданий от Южного аэропорта Сан-Франциско."
  },
  {
    id: "beysbol-na-eksport",
    title: "Бейсбол на экспорт",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Мантики (в сторону Ми-Вук-Виллидж)", mapPoint: locations.Manteca },
        { description: "Не доезжая Мерседа", mapPoint: locations.Merced },
        { description: "Около Паттерсона", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Паттерсон, у заправки с противоположной стороне от тракстопа", mapPoint: locations.PattersonNorthTruckStop }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=ONIHWzTV7eM"
  },
  {
    id: "dorogoy-metallolom",
    title: "Дорогой металлолом",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    groupId: "debora-dzhenkins",
    blockers: ["beysbol-na-eksport"]
  },
  {
    id: "kholodnoe-myaso",
    title: "Холодное мясо",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Не доезжая Мерседа со стороны Фресно" },
        { description: "Между Мантикой и Сакраменто" },
        { description: "От Мантики в сторону Ми-Вук-Виллидж", mapPoint: locations.Manteca }
      ],
      start: [{ description: "Мерсед, у выезда с тракстопа", mapPoint: locations.Merced }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "pod-spisanie",
    title: "Под списание",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "debora-dzhenkins",
    blockers: ["kholodnoe-myaso"]
  },
  {
    id: "korotkiy-reys",
    title: "Короткий рейс",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мантике", mapPoint: locations.Manteca }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    blockers: ["kontrafakt"],
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "zapreschyonnye-predmety",
    title: "Запрещённые предметы",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "debora-dzhenkins",
    blockers: ["korotkiy-reys"]
  },
  {
    id: "usilenie-bezopasnosti",
    title: "Усиление безопасности",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сакраменто и Колфаксом" }],
      start: [{ description: "Минден, центр города", mapPoint: locations.Minden }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "poteryavshiysya-bagazh",
    title: "Потерявшийся багаж",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }],
      start: [],
      finish: [{ description: "Недалеко от Сакраменто, сразу за развязкой", mapPoint: locations.Sacramento }]
    },
    groupId: "debora-dzhenkins",
    blockers: ["usilenie-bezopasnosti"]
  },
  {
    id: "redkoe-toplivo",
    title: "Редкое топливо",
    type: "trailer",
    giver: "Дебора Дженкинс, Южный аэропорт СФ",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "На повороте от Бейкерсфилда к Мохаве", mapPoint: locations.Bakersfield }],
      start: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.SanJoseOakland }]
    },
    groupId: "debora-dzhenkins",
    notes: "Это заключительное задание от Деборы."
  },
  {
    id: "zakaz-dlya-madzhestik-13",
    title: `Заказ для "Маджестик-13"`,
    type: "other",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Не доезжая базы Сан-Хосе с юга", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "madzhestik-13",
    notes: "Открывает цепочку заданий от Маджестик-13. По прибытии получаем продолжение задания.",
    walkthrough: "https://www.youtube.com/watch?v=t76EkNia1sE"
  },
  {
    id: "znakomstvo-s-madzhestik-13",
    title: `Знакомство с "Маджестик-13"`,
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    blockers: ["zakaz-dlya-madzhestik-13"]
  },
  {
    id: "ufo-ovtsy",
    title: "УФО-овцы",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Мантики", mapPoint: locations.Manteca },
        { description: "Около Фресно", mapPoint: locations.Fresno }
      ],
      start: [{ description: "Чуть севернее выезда с тракстопа Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    walkthrough: "https://www.youtube.com/watch?v=6GGXhWcwNkU"
  },
  {
    id: "neopoznanniy-material",
    title: "Неопознанный материал",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В окрестностях Рино", mapPoint: locations.Reno }],
      start: [{ description: "Между Рино и Минденом" }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13"
  },
  {
    id: "nlo",
    title: "НЛО",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении в различных направлениях от и к Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "mobilnaya-laboratoriya",
    title: "Мобильная лаборатория",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Около Реддинга, немного в сторону Берни", mapPoint: locations.Redding }]
    },
    groupId: "madzhestik-13",
    blockers: ["nlo"],
    notes: "Если не активирована цепочка Виктора Колмена, в месте сдачи получаем звонок от него."
  },
  {
    id: "nauchniy-pribor",
    title: "Научный прибор",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге от тракстопа Сан-Хосе к повороту на Окленд" }],
      start: [{ description: "У поворота к базе Сан-Хосе (в сторону Гринфилда)", mapPoint: locations.SanJose }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    blockers: ["otpusk-dlya-biznesmena"]
  },
  {
    id: "naskalnaya-zhivopis",
    title: "Наскальная живопись",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В районе Альтураса и Стэндиша", mapPoint: locations.Alturas }],
      start: [{ description: "Альтурас, около южного выезда из города", mapPoint: locations.Alturas }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "shpionskiy-shar",
    title: "Шпионский шар",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Небольшая площадка между Бриджпортом и Ми-Вук-Виллидж напротив посёлка в горах" }]
    },
    groupId: "madzhestik-13",
    blockers: ["naskalnaya-zhivopis"]
  },
  {
    id: "spisok-sheldona",
    title: "Список Шелдона",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около тракстопа Мерседа (при движении к Фресно)", mapPoint: { x: 978, y: 1458 } }],
      start: [{ description: "Недалеко от Фресно, у поворота на Кетлмен-Сити", mapPoint: locations.Fresno }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    walkthrough: "https://www.youtube.com/watch?v=_QouGzmCKLc"
  },
  {
    id: "podozritelniy-grunt",
    title: "Подозрительный грунт",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Мерседом" }],
      start: [{ description: "Паттерсон, дополнительная дорога со стороны офиса, на углу, у выезда с базы (около южного переезда через водный канал)", mapPoint: locations.Patterson }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "madzhestik-13",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "ufo-evakuatsiya",
    title: "УФО-эвакуация",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "У самого въезда на базу Барстоу", mapPoint: locations.Barstow }]
    },
    groupId: "madzhestik-13",
    blockers: ["podozritelniy-grunt"],
    notes: `Заключительное задание от "Маджестик-13". Завершают историю о пропавшем самолёте.`
  },
  {
    id: "pervoe-znakomstvo",
    title: "Первое знакомство",
    type: "other",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Уивервиллом и Реддингом, ближе к Уивервиллу" },
        { description: "Южнее Орленда", mapPoint: locations.Orland }
      ],
      start: [],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "marta-vashington",
    blockers: ["bryovna-dlya-stroiteley"],
    notes: "По прибытии получаем продолжение задания. Открывает цепочку заданий от телевизионщиков."
  },
  {
    id: "k-doline-smerti",
    title: "К Долине Смерти",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Бишоп, у заправки на повороте в центре города, напротив стадиона", mapPoint: locations.BishopCity }]
    },
    groupId: "marta-vashington",
    blockers: ["pervoe-znakomstvo"]
  },
  {
    id: "reklamniy-yogurt",
    title: "Рекламный йогурт",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage },
        { description: "Около Паттерсона", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Около въезда на базу Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "marta-vashington",
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=CWB7rksxGEI"
  },
  {
    id: "syomki-v-oklende",
    title: "Съёмки в Окленде",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "marta-vashington",
    blockers: ["reklamniy-yogurt"],
    walkthrough: "https://www.youtube.com/watch?v=ZmeStwIIduQ"
  },
  {
    id: "polnoe-pokrytie",
    title: "Полное покрытие",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Мерсед, около тракстопа", mapPoint: locations.Merced },
        { description: "Между Мантикой и Сакраменто", mapPoint: locations.MantecaSacramento },
        { description: "Около Окленда", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Мантика, склад около ж/д путей", mapPoint: locations.Manteca }],
      finish: [{ description: "Барстоу, у въезда на тракстоп", mapPoint: locations.Barstow }]
    },
    groupId: "marta-vashington",
    walkthrough: "https://www.youtube.com/watch?v=vyfjP7SLQ8Q"
  },
  {
    id: "novye-vozmozhnosti",
    title: "Новые возможности",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Сан-Хосе", mapPoint: locations.SanJose }],
      start: [{ description: "Сан-Хосе, за базой в сторону Окленда", mapPoint: locations.SanJose }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "marta-vashington",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "kaliforniyskiy-beysbol",
    title: "Калифорнийский бейсбол",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Фресно, у съезда от базы в сторону Мерседа", mapPoint: locations.Fresno }]
    },
    groupId: "marta-vashington",
    blockers: ["novye-vozmozhnosti"],
    walkthrough: "https://www.youtube.com/watch?v=brlvV8ORCxM"
  },
  {
    id: "zvyozdniy-domik",
    title: "Звёздный домик",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Атаскадеро", mapPoint: locations.Atascadero },
        { description: "Южнее развязки Бейкерсфилд - Лебек - Кетлмен-Сити", mapPoint: locations.BakersfieldJunction }
      ],
      start: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу, ближе к повороту с трассы", mapPoint: locations.Atascadero }],
      finish: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }]
    },
    groupId: "marta-vashington",
    walkthrough: "https://www.youtube.com/watch?v=mv1rMfrsBSo"
  },
  {
    id: "tyazhyolye-dekoratsii",
    title: "Тяжёлые декорации",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Юкайи", mapPoint: locations.Ukiah }],
      start: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "marta-vashington",
    walkthrough: "https://www.youtube.com/watch?v=EziHcFZlvKY"
  },
  {
    id: "obratniy-reys",
    title: "Обратный рейс",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При подъезде к Окснарду", mapPoint: locations.Oxnard },
        { description: "У базы Лебека", mapPoint: locations.Lebec },
        { description: "При заезде на тракстоп Окснарда", mapPoint: locations.Oxnard }
      ],
      start: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "marta-vashington",
    blockers: ["sluchayniy-passazhir"],
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=hx0ID3jGoyw"
  },
  {
    id: "nemnogo-opasnaya-rabota",
    title: "Немного опасная работа",
    type: "trailer",
    giver: `Марта Вашингтон, "CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Берни, у западного выезда из города", mapPoint: locations.Burney }]
    },
    groupId: "marta-vashington",
    blockers: ["obratniy-reys"]
  },
  {
    id: "odnorukiy-bandit",
    title: "Однорукий бандит",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В ЛА", mapPoint: locations.LosAngeles },
        { description: "В Сан-Клементе", mapPoint: locations.SanClemente }
      ],
      start: [{ description: "Около въезда на базу Сан-Клементе", mapPoint: locations.SanClemente }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: ["poputchik-do-la"],
    walkthrough: "https://www.youtube.com/watch?v=N7Q7YFddVyg"
  },
  {
    id: "chempion-mira",
    title: "Чемпион мира",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около ЛА", mapPoint: locations.LosAngeles }],
      start: [{ description: "На разъезде Сан-Клементе-Темекьюла-ЛА", mapPoint: { x: 1417, y: 2406 } }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    walkthrough: "https://www.youtube.com/watch?v=qj1Ea9hTJk4"
  },
  {
    id: "amerikanskaya-ruletka",
    title: "Американская рулетка",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В Окснарде", mapPoint: locations.Oxnard },
        { description: "Около Лебека", mapPoint: locations.Lebec }
      ],
      start: [{ description: "Окснард, северное ответвление, около ж/д путей", mapPoint: locations.OxnardPacificHwy }],
      finish: [{ description: "Напротив набережной Сан-Диего", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: ["legendarniy-traker", "chyorniy-brat"],
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=9z6ePP_dWp4"
  },
  {
    id: "kazino-v-temekyule",
    title: "Казино в Темекьюле",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив набережной Сан-Диего", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Темекьюла, недалеко от базы", mapPoint: locations.Temecula }]
    },
    groupId: "new-el-rancho",
    blockers: ["amerikanskaya-ruletka"],
    walkthrough: "https://www.youtube.com/watch?v=Wdy6_I_rbaw"
  },
  {
    id: "svezhee-belyo",
    title: "Свежее бельё",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Мохаве из Палмдейла", mapPoint: locations.Mojave },
        { description: "Между Барстоу и Мохаве" }
      ],
      start: [{ description: "Палмдейл, напротив заправки перед базой (площадка у домика)", mapPoint: locations.Palmdale }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho"
  },
  {
    id: "avariynoe-osveschenie",
    title: "Аварийное освещение",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Темекьюлы", mapPoint: locations.Temecula }],
      start: [{ description: "Викторвилл, около тракстопа", mapPoint: locations.VictorvilleTruckStop }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho"
  },
  {
    id: "seyf-dlya-new-el-rancho",
    title: "Сейф для New El Rancho",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Не доезжая тракстопа из Бейкерсфилда в Мохаве" },
        { description: "Между Мохаве и Барстоу" }
      ],
      start: [{ description: "Мохаве, между въездом и выездом с базы", mapPoint: locations.Mojave }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho"
  },
  {
    id: "vino-dlya-kazino",
    title: "Вино для казино",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У тракстопа Викторвилла", mapPoint: locations.VictorvilleTruckStop }],
      start: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho"
  },
  {
    id: "totalniy-kontrol",
    title: "Тотальный контроль",
    type: "trailer",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Район Лебек - Лос-Анджелес" },
        { description: "Кетлмен-Сити", mapPoint: locations.KettlemanCity },
        { description: "ЛА, при выезде к Окснарду", mapPoint: locations.LosAngeles }
      ],
      start: [{ description: "Тракстоп в Лебеке", mapPoint: locations.Lebec }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "ustranenie-posledstviy",
    title: "Устранение последствий",
    type: "other",
    giver: `Сьюзен Брукс, казино "New El Rancho"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: `Сан-Диего, север, напротив отеля "Hyatt"`, mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой" }]
    },
    groupId: "new-el-rancho",
    blockers: ["totalniy-kontrol"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "vstrecha-s-mitchelom",
    title: "Встреча с Митчелом",
    type: "other",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При подъезде к Паттерсону, около тракстопа с севера", mapPoint: locations.Patterson },
        { description: "Паттерсон, около базы с юга", mapPoint: locations.Patterson }
      ],
      start: [],
      finish: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }]
    },
    groupId: "kevin-mitchel",
    blockers: ["avtostop"],
    notes: `С самого начала игры во всех барах есть объявление "Mitchel's Apple ищет водителя", которое следует прочитать.`
  },
  {
    id: "dyni-mitchela",
    title: "Дыни Митчела",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Тракстоп в Окленде (в сторону Мантики), мотель", mapPoint: locations.Oakland }]
    },
    groupId: "kevin-mitchel",
    blockers: ["vstrecha-s-mitchelom"]
  },
  {
    id: "silikonovye-abrikosy",
    title: "Силиконовые абрикосы",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сакраменто и Мантикой" }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Сан-Хосе, чуть севернее базы, за АЗС", mapPoint: locations.SanJose }]
    },
    groupId: "kevin-mitchel"
  },
  {
    id: "srochnaya-dostavka-udobreniy",
    title: "Срочная доставка удобрений",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Фресно, у поворота на Кетлмен-Сити", mapPoint: locations.Fresno },
        { description: "У поворота на Кетлмен-Сити с юга", mapPoint: locations.KettlemanCity }
      ],
      start: [{ description: "Между Фресно и Кетлмен-Сити, у закрытой части строящейся дороги" }],
      finish: [{ description: "Напротив офиса в Паттерсоне (у северного переезда через водный канал)", mapPoint: locations.Patterson }]
    },
    groupId: "kevin-mitchel"
  },
  {
    id: "yablochniy-kevin-1",
    title: "Яблочный Кевин 1",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Колфаксом и Рино, у турникетов" }],
      start: [{ description: "Между Рино и Минденом, смотровая площадка" }],
      finish: [{ description: "Минден, центр города", mapPoint: locations.Minden }]
    },
    groupId: "kevin-mitchel",
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "chistoe-proizvodstvo",
    title: "Чистое производство",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Диего", mapPoint: locations.SanDiego }],
      start: [{ description: "Сан-Диего, на север, в конце набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Паттерсон, напротив базы, под мостом", mapPoint: locations.Patterson }]
    },
    groupId: "kevin-mitchel",
    blockers: ["bolshoy-dzho"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=gvLisIhaEMk"
  },
  {
    id: "yablochniy-kevin",
    title: "Яблочный Кевин",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Паттерсон - Кетлмен-Сити" }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Бар между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }]
    },
    groupId: "kevin-mitchel",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "yablochniy-kevin-2",
    title: "Яблочный Кевин, часть 2",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Перед въездом на базу Мерседа", mapPoint: locations.Merced }]
    },
    groupId: "kevin-mitchel",
    blockers: ["yablochniy-kevin"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "vazhnoe-delo",
    title: "Важное дело",
    type: "other",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Сан-Хосе и Сан-Франциско" },
        { description: "Между Сакраменто и Оклендом" },
        { description: "В Окленде перед турникетами Bay Bridge", mapPoint: locations.Oakland }
      ],
      start: [],
      finish: [{ description: "Бар между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }]
    },
    groupId: "kevin-mitchel",
    flags: {
      requiresBgPlus: true
    },
    notes: "По прибытии получаем продолжение задания."
  },
  {
    id: "plodovoe-vino",
    title: "Плодовое вино",
    type: "trailer",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }]
    },
    groupId: "kevin-mitchel",
    blockers: ["vazhnoe-delo"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "plodovoe-vino-2",
    title: "Плодовое вино, часть 2",
    type: "other",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Мантикой и Фресно" },
        { description: "Между Кетлмен-Сити и Фресно" }
      ],
      start: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }],
      finish: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }]
    },
    groupId: "kevin-mitchel",
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "kitayskiy-kontrakt",
    title: "Китайский контракт",
    type: "other",
    giver: `Кевин Митчел, "Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При выезде из Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }]
    },
    groupId: "kevin-mitchel",
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=8-gkYD2ncQE"
  },
  {
    id: "kontrafakt",
    title: "Контрафакт",
    type: "trailer",
    giver: "Департамент полиции Сан-Хосе",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "В любом баре на всей территории" }],
      start: [{ description: "Севернее Сан-Хосе, недалеко от поворота на тракстоп со стороны Окленда", mapPoint: locations.SanJoseOakland }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["petushinye-boi"]
  },
  {
    id: "beton-dlya-poseydona",
    title: "Бетон для Посейдона",
    type: "trailer",
    giver: `"Poseidon oil inc", Порт Окленда`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Мантике", mapPoint: locations.Manteca }],
      start: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["kontrafakt"],
    notes: "Фактически открывает цепочку заданий для порта Окленда."
  },
  {
    id: "deshyovoe-vino",
    title: "Дешёвое вино",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Темекьюле", mapPoint: locations.Temecula },
        { description: "У тракстопа Уивервилла", mapPoint: locations.Weaverville }
      ],
      start: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "morskaya-neft",
    title: "Морская нефть",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Сан-Хосе, около заправки рядом с базой", mapPoint: locations.SanJose }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["deshyovoe-vino"]
  },
  {
    id: "portovye-krany",
    title: "Портовые краны",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Сакраменто" }],
      start: [{ description: "Сакраменто, у выезда с тракстопа", mapPoint: locations.SacramentoTruckStop }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda"
  },
  {
    id: "mirniy-atom-dlya-meksiki",
    title: "Мирный атом для Мексики",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около смотровой площадки между Реддингом и Берни" }],
      start: [{ description: "Реддинг, в дальней части города между заправками", mapPoint: locations.Redding }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "dostavka-kompyuterov",
    title: "Доставка компьютеров",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["mirniy-atom-dlya-meksiki"]
  },
  {
    id: "vechnoe-toplivo",
    title: "Вечное топливо",
    type: "other",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окленда", mapPoint: locations.Oakland }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "vechnoe-toplivo-prodolzhenie",
    title: "Вечное топливо, продолжение",
    type: "trailer",
    giver: "Nippon Hydro Ltd. Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "ЛА, заправка у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["vechnoe-toplivo"]
  },
  {
    id: "srochnaya-utilizatsiya",
    title: "Срочная утилизация",
    type: "other",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Рино и Колфаксом (у турникетов)" },
        { description: "У смотровой площадки между Рино и Минденом" }
      ],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "morskoy-port-oklenda",
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "srochnaya-utilizatsiya-2",
    title: "Срочная утилизация, часть 2",
    type: "trailer",
    giver: "Алан Макинтайр, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["srochnaya-utilizatsiya"],
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "ugol",
    title: "Уголь",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "morskoy-port-oklenda",
    blockers: ["srochnaya-utilizatsiya-2"]
  },
  {
    id: "krokodil-iz-reddinga",
    title: "Крокодил из Реддинга",
    type: "other",
    giver: "Redding's Builders",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Чуть севернее Орленда", mapPoint: locations.Orland },
        { description: "На разъезде около Реддинга (из Берни)", mapPoint: locations.Redding }
      ],
      start: [],
      finish: [{ description: "Реддинг, у поворота на Орленд", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders",
    notes: "При получении задания в районе Орленда времени немного больше. По прибытии помощь уже не понадобится и задание успешно завершится.",
    walkthrough: "https://www.youtube.com/watch?v=Q3kojJulKyQ"
  },
  {
    id: "fanera-dlya-stroiteley",
    title: "Фанера для строителей",
    type: "trailer",
    giver: "Redding's Builders",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге из Рино в сторону Миндена" }],
      start: [{ description: "Рино, за базой, в глубине", mapPoint: locations.Reno }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders"
  },
  {
    id: "bryovna-dlya-stroiteley",
    title: "Брёвна для строителей",
    type: "trailer",
    giver: "Redding's Builders",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сразу при выезде с базы Уивервилла", mapPoint: locations.Weaverville },
        { description: "На пути к Уивервиллу от Юрики" }
      ],
      start: [{ description: "Уивервилла, центр города", mapPoint: locations.Weaverville }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders",
    notes: "Исключение! При выезде с базы Уивервилла звонок приходит даже если вы с грузом."
  },
  {
    id: "buldozer-edet-v-redding",
    title: "Бульдозер едет в Реддинг",
    type: "trailer",
    giver: "Redding's Builders",
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бар около Колфакса", mapPoint: locations.Colfax },
        { description: "Бар около Реддинга", mapPoint: locations.Redding }
      ],
      start: [{ description: "Сакраменто, напротив базы, у съезда в сторону Колфакса", mapPoint: locations.Sacramento }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders",
    notes: "Бульдозер появляется около Сакраменто самостоятельно, когда созреют все условия.",
    walkthrough: "https://www.youtube.com/watch?v=vlzK1kuwFR0"
  },
  {
    id: "za-chistotu-reddinga",
    title: "За чистоту Реддинга",
    type: "trailer",
    giver: "Redding's Builders",
    acquisition: "bar",
    locations: {
      acquisition: [
        { description: "Бар около Колфакса", mapPoint: locations.Colfax },
        { description: "Бар около Реддинга", mapPoint: locations.Redding }
      ],
      start: [{ description: "Реддинг, в дальней части города между заправками", mapPoint: locations.Redding }],
      finish: [{ description: "Колфакс, около выезда с базы", mapPoint: locations.Colfax }]
    },
    groupId: "reddings-builders"
  },
  {
    id: "bolshie-kolyosa",
    title: "Большие Колёса",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сакраменто", mapPoint: locations.Sacramento }],
      start: [{ description: "Колфакс, напротив базы", mapPoint: locations.Colfax }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    blockers: ["vsyo-luchshee-detyam"],
    notes: "Открывает цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=NnYQuobWSYc"
  },
  {
    id: "podyomnik-dlya-lovkogo-charli",
    title: "Подъёмник для Ловкого Чарли",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При подъезде к Сан-Франциско", mapPoint: locations.SanFrancisco },
        { description: "По дороге из Мантики в Окленд у разворота", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Недалеко от северного выезда из Сан-Франциско", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    walkthrough: "https://www.youtube.com/watch?v=DmzMo4hocQQ"
  },
  {
    id: "r-n-b-dzhip",
    title: "R'n'B Джип",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У разъезда Окснард-ЛА-Лебек", mapPoint: { x: 1319, y: 2289 } }],
      start: [{ description: "Окснард, около конторы Топокинаки (чуть севернее офиса Ника)", mapPoint: locations.Oxnard }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    walkthrough: "https://www.youtube.com/watch?v=rfMYvXOQuYs"
  },
  {
    id: "bigfut",
    title: "Бигфут",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Рино и Минденом" },
        { description: "Севернее Рино", mapPoint: locations.Reno }
      ],
      start: [{ description: "Тракстоп между Колфаксом и Рино" }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    notes: "При сдаче задания сразу же выдаётся новое."
  },
  {
    id: "retro-kabriolet",
    title: "Ретро-кабриолет",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }]
    },
    groupId: "lovkiy-charli",
    blockers: ["bigfut"],
    walkthrough: "https://www.youtube.com/watch?v=VkuvwtrHPpc"
  },
  {
    id: "formula-raz",
    title: "Формула Раз",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В Мохаве", mapPoint: locations.Mojave },
        { description: "Около Кетлмен-Сити (у поворота на доп. дорогу)", mapPoint: locations.KettlemanCity }
      ],
      start: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    walkthrough: "https://www.youtube.com/watch?v=aCDFlU3naIM"
  },
  {
    id: "vintovaya-tyaga",
    title: "Винтовая тяга",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге из Мантики в Окленд, у разворота (развязки)", mapPoint: { x: 587, y: 1226 } }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    notes: "При сдаче задания сразу же выдаётся новое.",
    walkthrough: "https://www.youtube.com/watch?v=wWg-rIzvG0M"
  },
  {
    id: "prizovoy-yaguar",
    title: `Призовой "Ягуар"`,
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Рино, у офиса", mapPoint: locations.Reno }]
    },
    groupId: "lovkiy-charli",
    blockers: ["vintovaya-tyaga"]
  },
  {
    id: "reklamnaya-plazma",
    title: "Рекламная плазма",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Атаскадеро со стороны Санта-Барбары", mapPoint: locations.Atascadero }],
      start: [{ description: "Атаскадеро, площадка между базой и тракстопом, у поворота", mapPoint: locations.Atascadero }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli",
    walkthrough: "https://www.youtube.com/watch?v=o7fTbo-j1SY"
  },
  {
    id: "bronirovannaya-rep-mashina",
    title: "Бронированная Рэп-Машина",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Мохаве и Бейкерсфилдом", mapPoint: locations.MojaveWindmills },
        { description: "У развязки Бейкерсфилд - Лебек - Кетлмен-Сити", mapPoint: locations.BakersfieldJunction }
      ],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "lovkiy-charli"
  },
  {
    id: "dobro-pozhalovat-v-armiyu",
    title: "Добро пожаловать в армию",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    groupId: "polkovnik-alan-bennet",
    blockers: ["pritsep-s-kivi"],
    notes: "При прибытии получаем продолжение задания.",
    walkthrough: "https://www.youtube.com/watch?v=5UcFeLYVW5k"
  },
  {
    id: "voennye-igry",
    title: "Военные игры",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Между Кетлмен-Сити и Атаскадеро" }]
    },
    groupId: "polkovnik-alan-bennet",
    blockers: ["dobro-pozhalovat-v-armiyu"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Крайне мало времени на выполнение."
  },
  {
    id: "na-sluzhbe-lichniy-voditel-polkovnika",
    title: "На службе (Личный водитель полковника)",
    type: "passenger",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В районе Гринфилда при движении к Атаскадеро", mapPoint: locations.Greenfield },
        { description: "При подъезде к Окснарду со стороны Санта-Барбары", mapPoint: locations.Oxnard }
      ],
      start: [{ description: "Между Санта-Барбарой и Атаскадеро" }],
      finish: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }]
    },
    groupId: "polkovnik-alan-bennet",
    notes: "Полковник стоит со стороны, противоположной той, куда ехать."
  },
  {
    id: "ispolnitelniy-soldat",
    title: "Исполнительный солдат",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У поворота на Лебек со стороны ЛА" }],
      start: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }],
      finish: [{ description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон", mapPoint: locations.Mojave }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "ostorozhno-lyudi",
    title: "Осторожно, люди",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Бейкерсфилда", mapPoint: locations.Bakersfield }],
      start: [{ description: "Между Фресно и Кетлмен-Сити, у закрытой части строящейся дороги" }],
      finish: [{ description: "Мохаве, центр города, ближе к тракстопу", mapPoint: locations.Mojave }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "tochno-v-tsel",
    title: "Точно в цель",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    groupId: "polkovnik-alan-bennet",
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "tsel-no-raz",
    title: "Цель № раз",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }]
    },
    groupId: "polkovnik-alan-bennet",
    blockers: ["tochno-v-tsel"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "tsel-no-2",
    title: "Цель № 2",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }],
      start: [],
      finish: [{ description: "Мерсед, на мосту, ведущему с базы (слева по ходу движения)", mapPoint: locations.Merced }]
    },
    groupId: "polkovnik-alan-bennet",
    blockers: ["tsel-no-raz"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "tsel-no-3",
    title: "Цель № 3",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Мерсед, на мосту, ведущему с базы (слева по ходу движения)", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Около Мантики, немного в сторону Ми-Вук-Виллидж, справа, площадка у дома", mapPoint: locations.Manteca }]
    },
    groupId: "polkovnik-alan-bennet",
    blockers: ["tsel-no-2"]
  },
  {
    id: "soldatskiy-aspirin",
    title: "Солдатский аспирин",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около базы Сан-Хосе при движении в сторону Гринфилда", mapPoint: locations.SanJose }],
      start: [{ description: "Гринфилд, не доезжая базы с севера по правой стороне за домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Чуть восточнее выезда с базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "novaya-forma",
    title: "Новая форма",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Палмдейлом и Лебеком" }],
      start: [{ description: "Окснард, северное ответвление, около ж/д путей", mapPoint: locations.OxnardPacificHwy }],
      finish: [{ description: "Чуть восточнее выезда с базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "polevaya-kukhnya",
    title: "Полевая кухня",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Мохаве и Барстоу" },
        { description: "Между Викторвиллом и тракстопом", mapPoint: { x: 1620, y: 2285 } }
      ],
      start: [{ description: "У самого въезда на базу Барстоу", mapPoint: locations.Barstow }],
      finish: [{ description: "Викторвилл, не доезжая базы, под рекламным щитом (на въезде в город)", mapPoint: locations.Victorville }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "gospomosch",
    title: "Госпомощь",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При въезде в Сан-Диего со стороны Базы", mapPoint: locations.SanDiego },
        { description: "В самом Сан-Диего", mapPoint: locations.SanDiego }
      ],
      start: [{ description: "Сан-Диего, напротив набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Тракстоп около Сан-Диего (в сторону Темекьюлы), у мотеля", mapPoint: locations.SanDiego }]
    },
    groupId: "polkovnik-alan-bennet"
  },
  {
    id: "toplivo-dlya-polkovnika",
    title: "Топливо для Полковника",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "На развязке Бейкерсфилд-Кетлмен-Сити" }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Бишоп, центр города, напротив стадиона", mapPoint: locations.BishopCity }]
    },
    groupId: "polkovnik-alan-bennet",
    notes: "Это заключительное задание от Полковника."
  },
  {
    id: "vyezdnoy-avtoservis",
    title: "Выездной автосервис",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Бейкерсфилда", mapPoint: locations.Bakersfield }],
      start: [],
      finish: [{ description: "Разъезд с ремонтируемой дорогой напротив тракстопа Фресно", mapPoint: { x: 1146, y: 1664 } }]
    },
    groupId: "doroti-o-liri",
    blockers: ["vstrecha-v-uschele"],
    notes: "Задания от Дороти последовательны. Это - открывает цепочку.",
    walkthrough: "https://www.youtube.com/watch?v=fApG5b32QI0"
  },
  {
    id: "krepyozhnye-raboty",
    title: "Крепёжные работы",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Мерсед", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "doroti-o-liri",
    blockers: ["vyezdnoy-avtoservis"]
  },
  {
    id: "khoroshiy-paren",
    title: "Хороший парень",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Лебека", mapPoint: locations.Lebec }],
      start: [],
      finish: [{ description: "Недалеко от Лебека в сторону Палмдейла", mapPoint: { x: 1369, y: 2184 } }]
    },
    groupId: "doroti-o-liri",
    blockers: ["krepyozhnye-raboty"],
    walkthrough: "https://www.youtube.com/watch?v=X8-6i9C2KJ8"
  },
  {
    id: "chashechka-kofe",
    title: "Чашечка кофе",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Бар около Альтураса", mapPoint: locations.AlturasTruckStop }]
    },
    groupId: "doroti-o-liri",
    blockers: ["khoroshiy-paren"]
  },
  {
    id: "vkusnaya-i-zdorovaya-pischa",
    title: "Вкусная и здоровая пища",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Окснарде", mapPoint: locations.Oxnard }]
    },
    groupId: "doroti-o-liri",
    blockers: ["chashechka-kofe"]
  },
  {
    id: "v-kino",
    title: "В кино",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Лебека", mapPoint: locations.Lebec },
        { description: "Около Окснарда", mapPoint: locations.Oxnard }
      ],
      start: [],
      finish: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА" }]
    },
    groupId: "doroti-o-liri",
    blockers: ["vkusnaya-i-zdorovaya-pischa"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "premerniy-pokaz",
    title: "Премьерный показ",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА" }],
      start: [],
      finish: [{ description: "Лос-Анджелес, у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "doroti-o-liri",
    blockers: ["v-kino"]
  },
  {
    id: "na-bilyarde",
    title: "На бильярде",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Атаскадеро (с юга)", mapPoint: locations.Atascadero },
        { description: "Севернее Сан-Хосе", mapPoint: locations.SanJose }
      ],
      start: [],
      finish: [{ description: "Гринфилд, не доезжая базы с севера по правой стороне за домами", mapPoint: locations.Greenfield }]
    },
    groupId: "doroti-o-liri",
    blockers: ["premerniy-pokaz"]
  },
  {
    id: "zolotye-vorota",
    title: "Золотые ворота",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: `При подъезде к мосту "Золотые ворота"`, mapPoint: locations.SanFranciscoGoldenGate }],
      start: [],
      finish: [{ description: `Смотровая площадка у северного въезда на мост "Золотые ворота"` }]
    },
    groupId: "doroti-o-liri",
    blockers: ["na-bilyarde"]
  },
  {
    id: "v-stendish-za-o-liri",
    title: "В Стэндиш за О'Лири",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Стэндиш, напротив выезда с базы", mapPoint: locations.Standish }]
    },
    groupId: "doroti-o-liri",
    blockers: ["zolotye-vorota"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "monster-truck-shou",
    title: "Monster Truck шоу",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Стэндиш, напротив выезда с базы", mapPoint: locations.Standish }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "doroti-o-liri",
    blockers: ["v-stendish-za-o-liri"]
  },
  {
    id: "za-o-liri-v-barstou",
    title: "За О'Лири в Барстоу",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Викторвиллом и Барстоу" },
        { description: "Между Лон-Пайном и Барстоу" }
      ],
      start: [],
      finish: [{ description: "У въезда на тракстоп Барстоу", mapPoint: locations.Barstow }]
    },
    groupId: "doroti-o-liri",
    blockers: ["monster-truck-shou"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "kantri",
    title: "Кантри",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У въезда на тракстоп Барстоу", mapPoint: locations.Barstow }],
      start: [],
      finish: [{ description: "Викторвилл, заправка напротив базы", mapPoint: locations.Victorville }]
    },
    groupId: "doroti-o-liri",
    blockers: ["za-o-liri-v-barstou"]
  },
  {
    id: "po-doroge-v-bridzhport",
    title: "По дороге в Бриджпорт",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В Миндене", mapPoint: locations.Minden },
        { description: "Около Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }
      ],
      start: [],
      finish: [{ description: "Бар на тракстопе у Бриджпорта", mapPoint: locations.BridgeportTruckStop }]
    },
    groupId: "doroti-o-liri",
    blockers: ["kantri"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "bouling",
    title: "Боулинг",
    type: "passenger",
    giver: "Дороти",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе у Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      start: [],
      finish: [{ description: "Бриджпорт, у южного выезда из города", mapPoint: locations.Bridgeport }]
    },
    groupId: "doroti-o-liri",
    blockers: ["po-doroge-v-bridzhport"]
  },
  {
    id: "po-doroge-v-kolfaks",
    title: "По дороге в Колфакс",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Колфакса", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со сторону Сакраменто" }]
    },
    groupId: "doroti-o-liri",
    blockers: ["bouling"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "bey-po-myachu",
    title: "Бей по мячу!",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Сакраменто, около офиса", mapPoint: locations.Sacramento }]
    },
    groupId: "doroti-o-liri",
    blockers: ["po-doroge-v-kolfaks"]
  },
  {
    id: "dela-semeynye",
    title: "Дела семейные",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мохаве", mapPoint: locations.Mojave }],
      start: [],
      finish: [{ description: "Мохаве, между въездом и выездом с базы", mapPoint: locations.Mojave }]
    },
    groupId: "doroti-o-liri",
    blockers: ["bey-po-myachu"]
  },
  {
    id: "k-istokam",
    title: "К истокам",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Гринфилда", mapPoint: locations.Greenfield }],
      start: [],
      finish: [{ description: "Гринфилд, среди домов в дальней части города (западная часть)", mapPoint: locations.Greenfield }]
    },
    groupId: "doroti-o-liri",
    blockers: ["dela-semeynye"],
    notes: `Может быть заблокировано заданием "Бесы в атаке".`
  },
  {
    id: "vecherinka-po-trakerski",
    title: "Вечеринка по тракерски",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к развилке южнее Бейкерсфилда", mapPoint: locations.BakersfieldJunction }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Бейкерсфилдом и Лебеком", mapPoint: locations.LebecNorthTruckStop }]
    },
    groupId: "doroti-o-liri",
    blockers: ["k-istokam"]
  },
  {
    id: "v-bar-za-o-liri",
    title: "В бар за О'Лири",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе чуть севернее Окснарда", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "doroti-o-liri",
    blockers: ["vecherinka-po-trakerski"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "kaliforniyskiy-mokhito",
    title: "Калифорнийский Мохито",
    type: "passenger",
    giver: "Дороти",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе чуть севернее Окснарда", mapPoint: locations.OxnardNorthTruckStop }],
      start: [],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    groupId: "doroti-o-liri",
    blockers: ["v-bar-za-o-liri"]
  },
  {
    id: "karnaval-v-mantike",
    title: "Карнавал в Мантике",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мантике", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Мантика, склад налево от въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "doroti-o-liri",
    blockers: ["kaliforniyskiy-mokhito"]
  },
  {
    id: "rancho-deadwood",
    title: `Ранчо "Deadwood"`,
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении на юг от Бишопа", mapPoint: locations.Bishop }],
      start: [],
      finish: [{ description: "Тракстоп между Бишопом и Лон-Пайн, бар", mapPoint: locations.LonePineTruckStop }]
    },
    groupId: "doroti-o-liri",
    blockers: ["karnaval-v-mantike"],
    notes: `После выполнения этого задания при движении между Мантикой и Сакраменто получаем привет от Дороти по радио в виде "Срочных новостей".`
  },
  {
    id: "na-vstrechu-s-doroti",
    title: "На встречу с Дороти",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Берни (при движении со стороны Альтураса)", mapPoint: locations.BurneyBar },
        { description: "В самом Берни", mapPoint: locations.Burney }
      ],
      start: [],
      finish: [{ description: "Напротив поворота к тракстопу около Берни", mapPoint: locations.Burney }]
    },
    groupId: "doroti-o-liri",
    blockers: ["rancho-deadwood"],
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "s-vysoty-ptichego-polyota",
    title: "С высоты птичьего полёта",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив поворота к тракстопу около Берни", mapPoint: locations.Burney }],
      start: [],
      finish: [{ description: "Альтурас, центр города", mapPoint: locations.Alturas }]
    },
    groupId: "doroti-o-liri",
    blockers: ["na-vstrechu-s-doroti"]
  },
  {
    id: "po-doroge-v-san-diego",
    title: "По дороге в Сан-Диего",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Сан-Диего и Сан-Клементе" },
        { description: `В Темекьюле, на север, напротив вывески "Crown Motel"`, mapPoint: locations.Temecula },
        { description: "Из Сан-Диего в Темекьюлу в начале развязки, напротив площадки со стоянкой" },
        { description: `В Темекьюле, на север, напротив вывески "Crown Motel"`, mapPoint: locations.Temecula }
      ],
      start: [],
      finish: [{ description: "В Сан Диего, на север, в конце набережной перед перекрестком", mapPoint: locations.SanDiego }]
    },
    groupId: "doroti-o-liri",
    blockers: ["s-vysoty-ptichego-polyota"],
    flags: {
      requiresBgPlus: true
    },
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "kolybelnaya",
    title: "Колыбельная",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "В Сан-Диего, на север, в конце набережной перед перекрестком", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Мотель на тракстопе между Сан-Клементе и Сан-Диего" }]
    },
    groupId: "doroti-o-liri",
    blockers: ["po-doroge-v-san-diego"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "zapretniy-plod",
    title: "Запретный плод",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Перекресток Richardson с Backer по направлению к Золотые ворота с VanNess", mapPoint: locations.SanFrancisco },
        { description: "Выезд с Bay Bridge на Окленд", mapPoint: locations.Oakland },
        { description: "В Сан-Хосе, на юг, после съезда на базу в Гринфилде" }
      ],
      start: [],
      finish: [{ description: "Бар в Сан-Хосе", mapPoint: locations.SanJose }]
    },
    groupId: "doroti-o-liri",
    blockers: ["kolybelnaya"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "po-doroge-v-rino",
    title: "По дороге в Рино",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Бриджпортом и Ми-Вук-Виллидж" },
        { description: "Между Бриджпортом и Минденом на обочине около тракстопа" },
        { description: "В Бриджпорте у поворота на озеро", mapPoint: locations.Bridgeport }
      ],
      start: [],
      finish: [{ description: "Бар между Минденом и Рино" }]
    },
    groupId: "doroti-o-liri",
    blockers: ["zapretniy-plod"],
    flags: {
      requiresBgPlus: true
    },
    notes: "При прибытии получаем продолжение задания."
  },
  {
    id: "barniy-reyd",
    title: "Барный рейд",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Бар между Минденом и Рино", mapPoint: locations.Minden }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "doroti-o-liri",
    blockers: ["po-doroge-v-rino"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=ZAOWdMjueQQ"
  },
  {
    id: "tatu",
    title: "Тату",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Атаскадеро", mapPoint: locations.Atascadero }],
      start: [],
      finish: [{ description: `Атаскадеро, у тракстопа возле здания с вывеской "The Home Depot"`, mapPoint: locations.Atascadero }]
    },
    groupId: "doroti-o-liri",
    blockers: ["barniy-reyd"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Это заключительное задание от Дороти.",
    walkthrough: "https://www.youtube.com/watch?v=lcdF4YnLc68"
  }
];
export default quests;
