/* eslint-disable max-lines */
import locations from "../constants/map.ts";
import type { Quest } from "@/types";

const quests: Quest[] = [
  {
    id: "rescue-dorothy",
    title: "Спасти Дороти",
    type: "passenger",
    giver: "Мэтью Тирсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Окснард, южный въезд в город", mapPoint: locations.Oxnard }],
      start: [{ description: "Окснард, бар", mapPoint: locations.Oxnard }],
      finish: [{ description: "В любой точке карты" }]
    },
    groupId: "main-story",
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "При согласии возможна отмена текущего заказа. Если принять и не успеть забрать Дороти или проиграть погоню, Ник погибает."
  },
  {
    id: "to-police",
    title: "Приехать в полицию",
    type: "other",
    giver: "Марк Мецгер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, северное ответвление, полицейский участок", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "main-story",
    notes: "Первое посещение полицейского участка в сюжетной линии. Отказ от сотрудничества останавливает развитие сюжета."
  },
  {
    id: "meet-stranger",
    title: "Встретиться с незнакомцем",
    type: "other",
    giver: "Джон До",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Окснард, северный въезд в город, бар", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "main-story",
    blockers: ["to-police"],
    notes: "Джон До появляется в баре вечером; приезжать слишком рано не стоит."
  },
  {
    id: "meet-piter-pen",
    title: "Встретиться с Пеном",
    type: "other",
    giver: "Джон До",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Окснард, северный въезд в город, бар", mapPoint: locations.OxnardNorthTruckStop }],
      start: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }],
      finish: [{ description: "Атаскадеро, конечная точка гонки", mapPoint: locations.Atascadero }]
    },
    groupId: "main-story",
    blockers: ["meet-stranger"],
    notes: "При первом посещении Питера Пена не окажется на месте. Бандиты посоветуют приехать на следующий вечер."
  },
  {
    id: "meet-topo",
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
    groupId: "main-story",
    blockers: ["meet-piter-pen"]
  },
  {
    id: "topo-mission",
    title: "Доставка спецгруза",
    type: "trailer",
    giver: "Спирос Топокинаки",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Окснард, офис компании Flat Sole", mapPoint: locations.Oxnard }],
      start: [{ description: "Окснард, полуприцеп перед офисом Flat Sole", mapPoint: locations.Oxnard }],
      finish: [{ description: "Палмдейл, шоссе 14, возле припаркованного чёрного грузовика", mapPoint: { x: 1369, y: 2184 } }]
    },
    groupId: "main-story",
    blockers: ["meet-topo"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Во время задания маршрут несколько раз меняется по указанию заказчика через СВ-радио. Сохранение недоступно."
  },
  {
    id: "to-police-2",
    title: "Приехать в полицию",
    type: "other",
    giver: "Марк Мецгер",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, полицейский участок", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "main-story",
    blockers: ["topo-mission"]
  },
  {
    id: "to-office",
    title: "Встретиться с Каннингом",
    type: "other",
    giver: "Памела Рассел",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "main-story",
    blockers: ["to-police-2"]
  },
  {
    id: "meet-dakota",
    title: "Встретиться с Дакотой",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "main-story",
    blockers: ["to-office"]
  },
  {
    id: "meet-matt",
    title: "Встретиться с Мэтью",
    type: "other",
    giver: "Мэтью Тирсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Red Rock Canyon, шоссе 14 между Мохаве и Лон-Пайн", mapPoint: locations.RedRockCanyon }]
    },
    groupId: "main-story",
    blockers: ["meet-dakota"],
    notes: "Встреча необязательная. При согласии возможна отмена текущего заказа."
  },
  {
    id: "dakota-call",
    title: "Встреча на тракстопе",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [],
      finish: [{ description: "Тракстоп севернее Бриджпорта, возле пересечения шоссе 395 и дороги 108 в сторону Миндена", mapPoint: locations.BridgeportTruckStop }]
    },
    groupId: "main-story",
    blockers: ["meet-matt"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "На встречу отводится около 5 минут. Лучше заранее подъехать поближе, но не заезжать на территорию стоянки до получения задания."
  },
  {
    id: "enemy-base",
    title: "Встреча в ущелье",
    type: "other",
    giver: "Фрэнк Дакота",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Тракстоп севернее Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      start: [{ description: "База в горах возле Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Окснард, офис Nick Trucking", mapPoint: locations.Oxnard }]
    },
    groupId: "main-story",
    blockers: ["dakota-call"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Финальное сюжетное задание. Сохранение недоступно."
  },
  {
    id: "altman_4=poezd_help",
    parentFor: "altman_4=poezd_help2",
    title: "Поезд задерживается",
    type: "other",
    giver: "Грегори Ривера",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Окснард, на выезде из города в сторону Санта-Барбары", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом", mapPoint: locations.OxnardNorthExit }]
    }
  },
  {
    id: "altman_4=poezd_help2",
    title: "Поезд задерживается, часть 2",
    type: "passenger",
    giver: "Грегори Ривера",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом", mapPoint: locations.OxnardNorthExit }],
      start: [],
      finish: [{ description: "Севернее Санта-Барбары, выезд с ближайшего разворота в сторону Окснарда", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["altman_4=poezd_help"]
  },
  {
    id: "dnm=peterson_a1",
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
    id: "altman_4=help_2",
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
    id: "qDineev=qPoputchik9",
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
    id: "qDineev=qVizit1",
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
    id: "altman_4=cor",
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
    id: "qDineev=qPoputchik12",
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
    id: "Storm_Express=storm_3",
    title: "Черная марка",
    type: "parcel",
    giver: `"Очень специальная доставка"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Рино и Колфаксом, при подъезде к Колфаксу", mapPoint: locations.RenoColfax }],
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
    id: "altman_4=musor_2",
    title: "Отходы из Стэндиша",
    type: "trailer",
    giver: "Мэрия города Стэндиш",
    acquisition: "newspaper",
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
    id: "altman_4=casino_man",
    title: "Человек удачи",
    type: "passenger",
    giver: "Майкл Миллер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "На полпути от Стэндиша к Рино, не доезжая до тракстопа", mapPoint: { x: 1122, y: 421 } }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    walkthrough: "https://www.youtube.com/watch?v=cPo8TdgrzOw"
  },
  {
    id: "Storm_Express=helper",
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
    id: "qDineev=bonus",
    title: "Бесплатное мороженое",
    type: "other",
    giver: `"Nick Trucking"`,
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
    id: "qDineev=qUFO1",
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
    id: "altman_4=poput_3",
    title: "Попутчик Брюс",
    type: "passenger",
    giver: "Брюс Лэнгли",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар, около Берни, между Берни и Альтурасом", mapPoint: locations.BurneyTruckStop }],
      start: [],
      finish: [{ description: "Альтурас, центр города", mapPoint: locations.Alturas }]
    },
    walkthrough: "https://www.youtube.com/watch?v=QBTqStF7NLM"
  },
  {
    id: "dnm=WoodDelivery1",
    parentFor: "dnm=WoodDelivery_2",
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
    notes: "Времени на активацию не более минуты (около 40 сек.), затем автоматический отказ."
  },
  {
    id: "dnm=WoodDelivery_2",
    title: "Лесозаготовки, часть 2",
    type: "trailer",
    giver: "Антонио Мартинез",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар тракстопа между Юрикой и Легеттом", mapPoint: locations.LeggettTruckStop }],
      start: [{ description: "Напротив базы Легетт", mapPoint: locations.Leggett }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    blockers: ["dnm=WoodDelivery1"]
  },
  {
    id: "altman_4=musor_3",
    title: "Супер-трак мусор",
    type: "trailer",
    giver: "Мэрия города Рино",
    acquisition: "newspaper",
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
    id: "Storm_Express=gopstop",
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
    id: "Storm_Express=storm_9",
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
    id: "altman_4=ko_ko",
    parentFor: "altman_4=ko_ko_2",
    title: "Петушиные бои",
    type: "other",
    giver: "Полицейский департамент Сан-Хосе",
    acquisition: "news",
    locations: {
      acquisition: [
        { description: "Если отъехать от порта Окленда в сторону Сакраменто", mapPoint: { x: 565, y: 1010 } },
        { description: "Если отъехать от порта Окленда в сторону Мантики", mapPoint: locations.OaklandTruckStop }
      ],
      start: [],
      finish: [{ description: "Севернее Сан-Хосе, напротив АЗС", mapPoint: locations.SanJose }]
    },
    blockers: ["short_aeroport=aero_start"],
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию около игровых суток."
  },
  {
    id: "altman_4=ko_ko_2",
    title: "Петушиные бои, часть 2",
    type: "trailer",
    giver: "Полицейский департамент Сан-Хосе",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, напротив АЗС", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Южнее Фресно, у тракстопа напротив строящийся дороги", mapPoint: locations.Fresno }]
    },
    blockers: ["altman_4=ko_ko"]
  },
  {
    id: "qDineev=qTransport2",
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
    id: "altman_4=avaria",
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
    id: "qDineev=qPoputchik2",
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
    id: "altman_4=woter_chip",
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
    id: "dnm=writer",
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
    blockers: ["Storm_Express=call_3"],
    flags: {
      persistentObject: true
    },
    notes: "При получении задания в районе Орленда времени даётся гораздо больше, хватает на обходные пути и выполнение других заданий."
  },
  {
    id: "Storm_Express=storm_4",
    title: "Голубиная почта",
    type: "parcel",
    giver: `"Paloma Post"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }],
      start: [],
      finish: [{ description: "Бар в Уивервилле", mapPoint: locations.Weaverville }]
    },
    walkthrough: "https://www.youtube.com/watch?v=7kcZd3yNwbY"
  },
  {
    id: "altman_4=postman_5",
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
    id: "qDineev=qVizit2",
    title: "Красивый вид",
    type: "other",
    giver: "Николас Перепелов",
    acquisition: "newspaper",
    locations: {
      acquisition: [{ description: "Бары в окрестностях Берни", mapPoint: locations.Burney }],
      start: [],
      finish: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }]
    },
    notes: `Чтобы посмотреть, берем "О вреде алкоголя".`,
    walkthrough: "https://www.youtube.com/watch?v=9OoWfUFFCuI"
  },
  {
    id: "qDineev=qPoputchik11",
    title: "Попутчик в порт",
    type: "passenger",
    giver: "Джеффри Гилмор",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Орлендом и поворотом на Сакраменто", mapPoint: { x: 663, y: 706 } }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    walkthrough: "https://www.youtube.com/watch?v=FX6zmQgBrRY"
  },
  {
    id: "altman_4=trans_2",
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
    id: "qDineev=qPoputchik14",
    title: "До Уивервилля",
    type: "passenger",
    giver: "Рут Рассел",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }],
      start: [],
      finish: [{ description: "На въезде в Уивервилл", mapPoint: locations.Weaverville }]
    },
    blockers: ["Storm_Express=storm_4"]
  },
  {
    id: "altman_4=transport",
    title: "Казенный бензин",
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
    id: "altman_4=trans",
    title: "Полная автоматизация",
    type: "trailer",
    giver: `"Caltrak"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мохаве", mapPoint: { x: 1392, y: 1999 } }],
      start: [{ description: "Мохаве, тракстоп", mapPoint: locations.MojaveTruckStop }],
      finish: [{ description: "Тракстоп между Лебеком и ЛА, у СТО", mapPoint: locations.LebecSouthTruckStop }]
    }
  },
  {
    id: "Storm_Express=helper_2",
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
    id: "altman_4=poligon",
    parentFor: "altman_4=poligon_2",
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
    notes: "Времени на активацию около игровых суток."
  },
  {
    id: "altman_4=poligon_2",
    title: "Земля сектантам",
    type: "trailer",
    giver: `"Bred Motors Bild"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Напротив въезда на базу Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон", mapPoint: locations.Mojave }],
      finish: [{ description: "Между Оклендом и Сакраменто, чуть восточнее тракстопа", mapPoint: { x: 605, y: 961 } }]
    },
    blockers: ["altman_4=poligon"]
  },
  {
    id: "dnm=hitchhicker4",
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
    id: "altman_4=horek_2",
    title: "IT хорек",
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
    id: "altman_4=cd_games",
    title: "Играют все",
    type: "trailer",
    giver: "Джон Ли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от пересечения Окснард - Санта-Барбара - Лебек", mapPoint: { x: 1099, y: 2265 } }],
      start: [{ description: "Окснард, рядом с базой, напротив офиса", mapPoint: locations.Oxnard }],
      finish: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу", mapPoint: locations.Atascadero }]
    },
    blockers: ["altman_4=help_2"],
    walkthrough: "https://www.youtube.com/watch?v=EaChT8veT6A"
  },
  {
    id: "altman_4=sekta",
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
    id: "Storm_Express=storm_10",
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
    id: "altman_4=rab",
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
    id: "Storm_Express=passajir",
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
    id: "qDineev=qLostTrailer",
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
    id: "altman_4=legenda",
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
    id: "qDineev=qVizit3",
    title: `"Звезда Индии"`,
    type: "other",
    giver: "Николас Перепелов",
    acquisition: "newspaper",
    locations: {
      acquisition: [{ description: "Бары около Сан-Диего", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Набережная Сан-Диего", mapPoint: { x: 1623, y: 2788 } }]
    },
    notes: `Необходимо прочитать в баре объявление "Звезда Индии" и после этого принять задание в журнале.`,
    walkthrough: "https://www.youtube.com/watch?v=5AHALREDnyY"
  },
  {
    id: "altman_4=postman_3",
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
    id: "altman_4=cars",
    parentFor: "altman_4=cars_2",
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
    id: "altman_4=cars_2",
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
    blockers: ["altman_4=cars"]
  },
  {
    id: "Storm_Express=storm_7",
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
    id: "dnm=buffalo_bill",
    title: "Говядина Билла",
    type: "trailer",
    giver: "Билл Рассел",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Барстоу и Мохаве", mapPoint: locations.MojaveBarstow }],
      start: [],
      finish: [{ description: "Тракстоп чуть южнее Фресно, бар", mapPoint: { x: 1178, y: 1639 } }]
    },
    walkthrough: "https://www.youtube.com/watch?v=KHN1yzvjw0I"
  },
  {
    id: "dnm=mule_show",
    title: "День мула",
    type: "passenger",
    giver: "Роберт Сойер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Бишопом и Лон-Пайн", mapPoint: locations.LonePineTruckStop }],
      start: [],
      finish: [{ description: "Бишоп, центр города, напротив кафе", mapPoint: locations.BishopCity }]
    },
    blockers: ["qDineev=qTransport5"],
    walkthrough: "https://www.youtube.com/watch?v=TjqztGir350"
  },
  {
    id: "qDineev=qPoputchik8",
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
    id: "altman_4=shina",
    title: "Старые покрышки",
    type: "trailer",
    giver: "Роберт Джонсон",
    acquisition: "newspaper",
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
    id: "qDineev=qTransport6",
    title: "Доставка авиазапчастей",
    type: "trailer",
    giver: "Аэропорт Сан-Хосе",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Окленд, при проезде мимо стоянки порта", mapPoint: locations.OaklandPort }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Сан-Хосе, севернее базы, не доезжая тракстопа, рядом со зданием аэропорта", mapPoint: locations.SanJose }]
    },
    blockers: ["short_port=musor_5"]
  },
  {
    id: "Storm_Express=avaria_1",
    title: "Пристегните ремни",
    type: "passenger",
    giver: "Томас Батлер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Кетлмен-Сити и Паттерсоном", mapPoint: { x: 941, y: 1803 } }],
      start: [],
      finish: [{ description: "Тракстоп южнее Паттерсона, мотель", mapPoint: locations.PattersonSouthTruckStop }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Времени на выполнение мало, при этом клиент стоит со стороны противоположной той, куда ехать и называет Кетлмен-Сити. Не слушаем его и не смотрим на навигатор, едем сразу в сторону Паттерсона.",
    walkthrough: "https://www.youtube.com/watch?v=_3iwEJ7bptM"
  },
  {
    id: "qDineev=qPoputchik4",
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
    id: "altman_4=bus",
    title: "Все лучшее - детям",
    type: "passenger",
    giver: "Мэри Рамирез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от Мантики в сторону Сакраменто, чуть в стороне от трассы", mapPoint: locations.SacramentoManteca }],
      start: [],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    notes: "Это задание активирует цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=HNoS7fx_hb4"
  },
  {
    id: "dnm=qPoputchik3",
    title: "Попутчик до Уивервилла",
    type: "passenger",
    giver: "Дебора Хьюз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }],
      start: [],
      finish: [{ description: "Бар в городе Уивервилл", mapPoint: locations.Weaverville }]
    },
    blockers: ["qDineev=qPoputchik14"]
  },
  {
    id: "Storm_Express=storm_8",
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
    id: "Storm_Express=bad_boy",
    title: "Резкий парень",
    type: "passenger",
    giver: "Майкл Фостер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "ЛА, у выезда с базы", mapPoint: locations.LosAngeles }],
      start: [],
      finish: [{ description: "Бар на тракстопе между ЛА и Сан-Клементе", mapPoint: { x: 1539, y: 2537 } }]
    },
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Мало времени на выполнение."
  },
  {
    id: "qDineev=qTransport17",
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
    id: "altman_4=car_viever",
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
    id: "qDineev=qTransport4",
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
    id: "qDineev=qTransport9",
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
    id: "altman_4=passenger",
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
    id: "altman_4=big_kit",
    parentFor: "altman_4=big_kit_2",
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
    blockers: ["altman_4=passenger"],
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "Времени на активацию около игровых суток.",
    walkthrough: "https://www.youtube.com/watch?v=Lz_7PVXALaY"
  },
  {
    id: "altman_4=big_kit_2",
    title: "Китобой, часть 2",
    type: "trailer",
    giver: "Джанет Гриффин",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }],
      start: [],
      finish: [{ description: "Лебек, за тракстопом, в глубине за деревьями и складом (мясокомбинат)", mapPoint: { x: 1238, y: 2048 } }]
    },
    blockers: ["altman_4=big_kit"]
  },
  {
    id: "altman_4=vis_test",
    parentFor: "altman_4=vis_test_2",
    title: "Батлер в коробке",
    type: "other",
    giver: "Фред Батлер",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }],
      start: [],
      finish: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }]
    },
    blockers: ["altman_4=car_viever"],
    walkthrough: "https://www.youtube.com/watch?v=UN8h-Isymk0"
  },
  {
    id: "altman_4=vis_test_2",
    title: "Деньги для Лэвиса",
    type: "parcel",
    giver: "Чарльз Лэвис",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      start: [],
      finish: [{ description: "Фресно, не доезжая базы, на разделительной полосе около поворота на Кетлмен-Сити", mapPoint: locations.Fresno }]
    },
    blockers: ["altman_4=vis_test"]
  },
  {
    id: "Storm_Express=bad_boy_dead",
    title: "Смерть резкого парня",
    type: "other",
    giver: "Тимоти Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [
        { description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills },
        { description: "Между Мохаве и Лон-Пайн", mapPoint: locations.RedRockCanyon },
        { description: "Между Палмдейлом и Мохаве (на разделительной)", mapPoint: { x: 1392, y: 1999 } },
        { description: "Напротив поворота к базе Палмдейла", mapPoint: locations.Palmdale }
      ],
      start: [],
      finish: [{ description: "Тракстоп в Мохаве, в баре", mapPoint: locations.MojaveTruckStop }]
    },
    blockers: ["Storm_Express=bad_boy"]
  },
  {
    id: "Storm_Express=black_1",
    title: "Черный брат",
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
    id: "qDineev=qPoputchik6",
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
    id: "dnm=hitchhicker5",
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
    id: "qDineev=qPoputchik7",
    title: "Попутчик до LA",
    type: "passenger",
    giver: "Джейсон Нэш",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Темекьюлой и Сан-Диего", mapPoint: { x: 1680, y: 2660 } }],
      start: [],
      finish: [{ description: "Сан-Диего, около поворота с набережной (у казино)", mapPoint: { x: 1633, y: 2828 } }]
    },
    notes: "Открывает цепочку заданий от Казино.",
    walkthrough: "https://www.youtube.com/watch?v=JL89I84oBBI"
  },
  {
    id: "qDineev=star",
    title: `Дорога к "Оскару"`,
    type: "passenger",
    giver: "Сара Вуд",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      start: [],
      finish: [{ description: "У разъезда ЛА-Темекьюла-Окснард", mapPoint: { x: 1475, y: 2410 } }]
    }
  },
  {
    id: "qDineev=qTransport5",
    title: "Мулы",
    type: "trailer",
    giver: "Карлос Торрез",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар Сан-Клементе", mapPoint: locations.SanClemente }],
      start: [{ description: "У въезда на базу Сан-Клементе", mapPoint: locations.SanClemente }],
      finish: [{ description: "Бишоп, центр города, около гостиницы", mapPoint: locations.BishopCity }]
    },
    blockers: ["qDineev=qPoputchik1"],
    walkthrough: "https://www.youtube.com/watch?v=T_qcselQCHY"
  },
  {
    id: "dnm=hitchhicker2",
    title: "Автостопом по Калифорнии",
    type: "passenger",
    giver: "Сьюзан Хилл",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      start: [],
      finish: [{ description: "Бар между Стэндишем и Альтурасом", mapPoint: locations.StandishNorthTruckStop }]
    },
    blockers: ["qDineev=star"],
    walkthrough: "https://www.youtube.com/watch?v=z7KHESMHAak"
  },
  {
    id: "qDineev=qParcel2",
    title: "Посылка в бар",
    type: "parcel",
    giver: "Маргарет Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар около Альтураса", mapPoint: locations.AlturasTruckStop }],
      start: [],
      finish: [{ description: "Бар между Стэндишем и Рино", mapPoint: { x: 1138, y: 425 } }]
    },
    blockers: ["qDineev=star"]
  },
  {
    id: "altman_4=poezd",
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
    id: "qDineev=qTransportInfo1",
    title: "Турбина",
    type: "trailer",
    giver: "Барбара Кларк",
    acquisition: "newspaper",
    locations: {
      acquisition: [
        { description: "Бары в окрестностях Орленда", mapPoint: locations.Orland },
        { description: "Бары в окрестностях Окленда", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Орленд, напротив базы", mapPoint: locations.Orland }]
    },
    blockers: ["altman_4=poezd"],
    notes: "$100 000 за доставку. Неустойка более $5 млн."
  },
  {
    id: "qDineev=qPoputchik5",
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
    id: "altman_4=flowers",
    title: "Цветы для победителя",
    type: "trailer",
    giver: `"L. A. SHOW"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Лебека", mapPoint: locations.Lebec },
        { description: "Поворот от ЛА на Лебек из Окснарда", mapPoint: locations.LebecOxnardLA }
      ],
      start: [{ description: "Тракстоп между Лебеком и ЛА (у мотеля)", mapPoint: locations.LebecSouthTruckStop }],
      finish: [{ description: "У выезда с базы ЛА", mapPoint: locations.LosAngeles }]
    },
    blockers: ["altman_4=casino_man"]
  },
  {
    id: "qDineev=qTransport7",
    title: "Запчасти к вертолету",
    type: "trailer",
    giver: "Гарри Бреннан",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Рядом с выездом с базы ЛА", mapPoint: { x: 1429, y: 2506 } },
        { description: "При проезде мимо базы ЛА по автостраде", mapPoint: locations.LosAngeles }
      ],
      start: [{ description: "Напротив выезда с базы ЛА", mapPoint: locations.LosAngeles }],
      finish: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }]
    },
    blockers: ["qDineev=qPoputchik1"],
    notes: "Место подбора груза не указано на карте, сразу даётся конечная точка. Груз берём около базы ЛА."
  },
  {
    id: "altman_4=postman_6",
    title: "Немножечко вуду",
    type: "parcel",
    giver: "Дэвид Хоган",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив тракстопа в Окснарде", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["qDineev=qTrixy1", "altman_4=passenger"]
  },
  {
    id: "altman_4=rab_2",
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
    id: "altman_4=straus_2",
    title: "Калифорнийский бегун",
    type: "passenger",
    giver: "Джейсон Харрис",
    acquisition: "news",
    locations: {
      acquisition: [{ description: "Около базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Чуть далее от Кетлмен-Сити в сторону Фресно", mapPoint: locations.Fresno }],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    blockers: ["short_army=army_dress"]
  },
  {
    id: "qDineev=qTransport2bis",
    title: "Возврат комбайна",
    type: "trailer",
    giver: "Дэвид Перез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У заправки в Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "У поворота на Фресно за заправкой", mapPoint: locations.Fresno }]
    },
    blockers: ["qDineev=qTransport2"]
  },
  {
    id: "qDineev=qParcel4",
    title: "Посылка Рут Батлер",
    type: "parcel",
    giver: "Рут Батлер",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У самого въезда на базу Мерсед", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Тракстоп в Окленде (в сторону Мантики), бар", mapPoint: locations.Oakland }]
    },
    blockers: ["qDineev=qPoputchik2"],
    walkthrough: "https://www.youtube.com/watch?v=cvJdY-abUhM"
  },
  {
    id: "qDineev=qPoputchik10",
    title: "Попутчик до Колфакса",
    type: "passenger",
    giver: "Мэри Мелендез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Мантикой и Сакраменто", mapPoint: locations.SacramentoManteca }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    blockers: ["altman_4=bus"],
    walkthrough: "https://www.youtube.com/watch?v=WLN1h3hgC4E"
  },
  {
    id: "qDineev=qParcel6",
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
    id: "qDineev=qTransport4bis",
    title: "Осьминог к сроку",
    type: "trailer",
    giver: "Брюс Симонс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Сан-Хосе", mapPoint: locations.SanJose }],
      start: [{ description: "У поворота к базе Сан-Хосе (в сторону Гринфилда)", mapPoint: locations.SanJose }],
      finish: [{ description: "Между Атаскадеро и Кетлмен-Сити (не доезжая тракстопа)", mapPoint: { x: 936, y: 1923 } }]
    },
    blockers: ["qDineev=qTransport4"]
  },
  {
    id: "qDineev=qTransport11",
    title: "Прицеп с киви",
    type: "trailer",
    giver: "Дэвид Перез, Trans Tijuana",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около кафе в Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    blockers: ["altman_4=rab_2"]
  },
  {
    id: "Storm_Express=storm_5",
    title: "С тонущего корабля",
    type: "passenger",
    giver: "Хосе Паттерсон",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Кетлмен-Сити и Атаскадеро", mapPoint: { x: 867, y: 1905 } }],
      start: [],
      finish: [{ description: "За заправкой у шоссе в Атаскадеро", mapPoint: locations.Atascadero }]
    },
    notes: "Во время выполнения первых заданий от Полковника, персонаж исчезает. Позже снова появляется."
  },
  {
    id: "dnm=package_tv",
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
    id: "altman_4=casino_man2",
    title: "Деньги для дочурки",
    type: "parcel",
    giver: "Линда Уильямс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Рино и Стэндишем", mapPoint: locations.StandishSouthTruckStop }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    blockers: ["qDineev=qParcel5", "altman_4=casino_man"]
  },
  {
    id: "dnm=package_diesel",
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
    id: "dnm=horses_revenge1",
    title: "Призрак лошади",
    type: "other",
    giver: "Николас Перепелов",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе около Сан-Диего (в сторону Темекьюлы)", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Немного не доезжая базы Темекьюла (на въезде в город)", mapPoint: locations.Temecula }]
    },
    blockers: [["dnm=copyofhorses", "dnm=copyofhorses_back", "dnm=Black_devil"]],
    notes: `Задание появится только если уничтожить груз заданий "Скачки в Сан-Диего", "Возвращение лошадей", "Продажа "Черного Дьявола"".`,
    walkthrough: "https://www.youtube.com/watch?v=zD8rsP_swew"
  },
  {
    id: "qDineev=qParcel3",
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
    id: "dnm=bulldozer",
    title: "Раскопки",
    type: "trailer",
    giver: "Дебора Хьюз",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Викторвилл, возле железнодорожных путей", mapPoint: locations.Victorville },
        { description: "Мохаве у домиков", mapPoint: locations.Mojave }
      ],
      start: [{ description: "На обочине по дороге из Мохаве в Барстоу перед 2-мя мостами", mapPoint: { x: 1508, y: 2003 } }],
      finish: [{ description: "Барстоу, у въезда на тракстоп", mapPoint: locations.Barstow }]
    },
    blockers: ["dnm=qPoputchik3"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "dnm=HK1",
    parentFor: "dnm=HK2",
    title: "Hendelson Katapulten, GmbH",
    type: "other",
    giver: "Бертольд Шварц",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сан-Франциско", mapPoint: locations.SanFrancisco },
        { description: "Сан-Хосе", mapPoint: locations.SanJose },
        { description: "Между Сан-Франциско и Сан-Хосе", mapPoint: locations.OaklandSanJose }
      ],
      start: [{ description: "Бар на тракстопе в Сан-Хосе", mapPoint: locations.SanJose }],
      finish: [{ description: "По дороге из Сан-Хосе в Сан-Франциско за аэропортом", mapPoint: locations.OaklandSanJose }]
    },
    blockers: ["dnm=jessica_bc"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Маркер не указан."
  },
  {
    id: "dnm=HK2",
    title: "Астральный сегрегатор",
    type: "trailer",
    giver: "Hendelson Katapulten, GmbH",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "По дороге из Сан-Хосе в Сан-Франциско за аэропортом", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Сан-Хосе - Гринфилд рядом с электростанцией", mapPoint: { x: 677, y: 1601 } }]
    },
    blockers: ["dnm=HK1"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "qDineev=qTransport12",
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
    blockers: ["qDineev=qPoputchik13"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "qDineev=qParcel7",
    title: "Генератор в бар",
    type: "parcel",
    giver: "Хосе Паттерсон",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Оклендом и развязкой на Сакраменто", mapPoint: { x: 591, y: 1003 } }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Сан-Хосе", mapPoint: { x: 425, y: 1378 } }]
    },
    blockers: ["qDineev=qTransport12"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=wjaSMaFbnyg"
  },
  {
    id: "altman_4=qDivorce",
    title: "Дело о разводе",
    type: "passenger",
    giver: "Анжела Рассел",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Колфаксе", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    blockers: ["altman_4=postman_6"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "dnm=brocken_car",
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
    id: "dnm=copyofhorses",
    title: "Скачки в Сан-Диего",
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Сан-Клементе и Сан-Диего", mapPoint: locations.SanClementeSouthTruckStop }],
      start: [{ description: "У южного выезда из Сан-Клементе, небольшая площадка у закрытого поворота", mapPoint: locations.SanClemente }],
      finish: [{ description: `Сан-Диего, центр города, около "Convention Center"`, mapPoint: locations.SanDiego }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: "Возможно несанкционированное перемещение прицепа с начальной точки."
  },
  {
    id: "dnm=copyofhorses_back",
    parentFor: "dnm=Black_devil",
    title: "Возвращение лошадей",
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой", mapPoint: { x: 1702, y: 2742 } }],
      start: [{ description: "В Сан-Диего, южное направление, за Convention Center", mapPoint: locations.SanDiego }],
      finish: [{ description: "Сан-Клементе, южное направление 5, около двух перекрытых съездов", mapPoint: locations.SanClemente }]
    },
    blockers: ["dnm=copyofhorses"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "dnm=Black_devil",
    title: `Продажа "Черного Дьявола"`,
    type: "trailer",
    giver: `Ипподром "Счастливая кобыла"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Сан-Клементе, южное направление 5, около двух перекрытых съездов", mapPoint: locations.SanClemente }],
      start: [],
      finish: [{ description: `Сан-Диего, север, напротив отеля "Hyatt"`, mapPoint: locations.SanDiego }]
    },
    blockers: ["dnm=copyofhorses_back"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "Storm_Express=alko",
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
    id: "dnm=jessica_bc",
    title: "Таинственная посылка",
    type: "parcel",
    giver: "Джессика Мерфи",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Санта-Барбарой и Атаскадеро", mapPoint: locations.SantaBarbaraTruckStop }],
      start: [],
      finish: [{ description: "Бар в Сан-Хосе", mapPoint: locations.SanJose }]
    },
    blockers: ["dnm=brocken_car"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "qDineev=qPoputchik13",
    title: "Попутчик до Берни",
    type: "passenger",
    giver: "Патриция Грей",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Стэндишем и Рино", mapPoint: { x: 1122, y: 421 } }],
      start: [],
      finish: [{ description: "Берни, напротив базы", mapPoint: locations.Burney }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "dnm=car_garbage",
    title: "Необычный стройматериал",
    type: "trailer",
    giver: "Роберт Джонсон",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Ми-Вук-Виллидж, напротив базы", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Орленд, напротив базы", mapPoint: locations.Orland }]
    },
    blockers: ["qDineev=qPoputchik6"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "qDineev=qParcel1",
    title: "Запасное колесо",
    type: "parcel",
    giver: "Дэниэл Хейз",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Мохаве и Барстоу", mapPoint: locations.BarstowTruckStop }],
      start: [],
      finish: [{ description: "Немного севернее Викторвилла", mapPoint: locations.Victorville }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "Storm_Express=helper_3",
    title: "Вспоротые колеса",
    type: "other",
    giver: "Хуан Лонг",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В Уивервилле", mapPoint: locations.Weaverville }],
      start: [],
      finish: [{ description: "Миля севернее бара в Юрике", mapPoint: locations.Eureka }]
    },
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "Storm_Express=storm_6",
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
    id: "qDineev=qPoputchik1",
    title: "Попутчик до LA",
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
    id: "dnm=drunk_driver",
    title: "Абрикосы",
    type: "trailer",
    giver: "Фред Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Окснардом и Санта-Барбарой", mapPoint: locations.OxnardNorthTruckStop }],
      start: [],
      finish: [{ description: "Лебек, между тракстопом и базой", mapPoint: locations.Lebec }]
    },
    blockers: ["dnm=hitchhicker4"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Может быть глюк при выходе из бара."
  },
  {
    id: "dnm=help",
    title: "Бесы в атаке",
    type: "other",
    giver: "Фред Фукс",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между мостом Bay Bridge и Сан-Хосе", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Гринфилд, в западной части города", mapPoint: locations.Greenfield }]
    },
    blockers: ["dnm=qTransport3"],
    flags: {
      shortDeliveryTimer: true,
      requiresBgPlus: true
    },
    notes: "Мало времени на выполнение."
  },
  {
    id: "Storm_Express=police_4",
    title: "Трудности слежки",
    type: "passenger",
    giver: "Ф.Б.Р.К.",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рядом с озером между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }],
      start: [],
      finish: [{ description: "Юрика, центр города, после поворота", mapPoint: locations.Eureka }]
    },
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=w2g9HkwEKas"
  },
  {
    id: "qDineev=qParcel5",
    title: "Посылка сестре",
    type: "parcel",
    giver: "Гэри Вуд",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Кетлмен-Сити и Паттерсоном", mapPoint: locations.PattersonSouthTruckStop }],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    blockers: ["qDineev=qLostTrailer"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "qDineev=qPoputchik15",
    title: "Турист",
    type: "passenger",
    giver: "Михаэль Хагиес",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Между Рино и Стэндишем", mapPoint: { x: 1122, y: 421 } }],
      start: [],
      finish: [{ description: "Смотровая площадка Берни", mapPoint: locations.BurneyViewpoint }]
    },
    flags: {
      requiresBgPlus: true
    },
    notes: "Более 900 мин на выполнение."
  },
  {
    id: "dnm=qTransport3",
    title: "Энергия солнца",
    type: "trailer",
    giver: "Фред Брукс",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между ЛА и Сан-Клементе", mapPoint: locations.SanClementeNorthTruckStop }],
      start: [],
      finish: [{ description: "I15 север, выезд из Викторвилла", mapPoint: locations.Victorville }]
    },
    blockers: ["qDineev=qParcel1", "dnm=drunk_driver"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "BRM=WorldChampion",
    title: "Легендарный тракер",
    type: "passenger",
    giver: "Ларри Бейкер",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Сан-Клементе и Сан-Диего", mapPoint: locations.SanClementeSouthTruckStop }],
      start: [],
      finish: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    notes: `Открывает цепочку заданий дополнения "Большие Гонки".`
  },
  {
    id: "BRM=BrokenPhone",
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
    groupId: "monster-cup",
    blockers: ["BRM=WorldChampion"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=ForfeitCargo",
    title: "Конфискованный груз",
    type: "trailer",
    giver: "Томас Байлер",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Оклендом и Мантикой", mapPoint: { x: 587, y: 1226 } },
        { description: "В Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Тракстоп между Оклендом и развязкой Реддинг - Мантика", mapPoint: { x: 591, y: 1003 } }],
      finish: [{ description: "Пасифика, в центре напротив АЗС", mapPoint: locations.Pacifica }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=BrokenPhone"],
    flags: {
      requiresMonsterCup: true
    },
    notes: "ВНИМАНИЕ: Невозможно сдать при включенной опции исправления машин персонажей (в моде BGPlus)."
  },
  {
    id: "BRM=HCompetitor",
    title: "Помощь конкуренту",
    type: "trailer",
    giver: "Ларри Бейкер",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от тракстопа между Минденом и Бриджпортом", mapPoint: locations.BridgeportTruckStop },
        { description: "В Мантике на дороге к складам", mapPoint: locations.Manteca }
      ],
      start: [{ description: "Бриджпорт, напротив базы", mapPoint: locations.Bridgeport }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=ForfeitCargo"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=NewEngine",
    title: "Новые двигатели",
    type: "trailer",
    giver: "Томас Старк",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Рино, у развязки со стороны Колфакса", mapPoint: locations.Reno }],
      finish: [{ description: "Сан-Франциско, в черте города", mapPoint: locations.SanFrancisco }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=HCompetitor"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=4mS2n35AZt4"
  },
  {
    id: "BRM=LostJudge",
    title: "Потерянный судья",
    type: "passenger",
    giver: "Джейсон Харрис",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Франциско и Сан-Хосе или Оклендом", mapPoint: { x: 336, y: 1260 } }],
      start: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }],
      finish: [{ description: "Легетт, перекрёсток напротив базы", mapPoint: locations.Leggett }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=NewEngine"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=Promo",
    title: "Промо-акция",
    type: "trailer",
    giver: "Джейсон Харрис",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Симион и Санта-Круз", mapPoint: { x: 409, y: 1694 } }],
      start: [{ description: "Кетлмен-Сити, напротив кафе", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Окснард, за базой", mapPoint: locations.Oxnard }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=LostJudge"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=LostTrl",
    title: "Потерянный трейлер",
    type: "trailer",
    giver: "Джейсон Харрис",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Уивервилле", mapPoint: locations.Weaverville }],
      start: [{ description: "Уивервилл, центр города", mapPoint: locations.Weaverville }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=Promo"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=kRkcSWtL6Pw"
  },
  {
    id: "BRM=LostInTranslate",
    title: "Трудности перевода",
    type: "passenger",
    giver: "Аманда Хейз",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, под мостом поворота на Колфакс", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Минден, центр города", mapPoint: locations.Minden }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=sme7nEBTfUs"
  },
  {
    id: "BRM=VaxHole",
    title: "Досадная ошибка",
    type: "passenger",
    giver: "Джон Гонзалес",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар между Сан-Симион и Санта-Круз", mapPoint: locations.SantaCruzBar }],
      start: [],
      finish: [{ description: "Тракстоп между Кетлмен-Сити и Паттерсоном", mapPoint: locations.PattersonSouthTruckStop }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Можно везти пассажира по секретной дороге."
  },
  {
    id: "BRM=GirlsLike",
    title: "Девушки любят спортсменов",
    type: "passenger",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Минденом и Рино", mapPoint: locations.RenoMinden },
        { description: "Около Бриджпорта", mapPoint: { x: 1144, y: 1047 } }
      ],
      start: [{ description: "Севернее Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      finish: [{ description: `Бишоп, около кафе "Ok Food Service"`, mapPoint: locations.BishopCity }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=gLykegdzeoE"
  },
  {
    id: "BRM=WorldTour",
    title: "Туристическая программа",
    type: "passenger",
    giver: "Аманда Лонг",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Колфакс, напротив базы у заправки", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Орленд, у развязки (в сторону Сакраменто)", mapPoint: locations.Orland }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=vtZww5wsQYE"
  },
  {
    id: "BRM=MRoman",
    title: "Кузен Роман",
    type: "trailer",
    giver: "Рональд Роуз",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В любой точке карты" }],
      start: [{ description: "Атаскадеро, около тракстопа", mapPoint: locations.Atascadero }],
      finish: [{ description: "Между Гринфилдом и Сан-Хосе", mapPoint: { x: 677, y: 1601 } }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=WorldTour"],
    flags: {
      requiresMonsterCup: true
    },
    walkthrough: "https://www.youtube.com/watch?v=aHkEcltahf8"
  },
  {
    id: "BRM=MysHit",
    title: "Загадочный попутчик",
    type: "passenger",
    giver: "Кевин Фрост",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, недалеко от офиса Топокинаки", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бейкерсфилд, севернее офиса у съезда с базы", mapPoint: locations.Bakersfield }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=PasDeliv",
    title: "Калифорнийское братство",
    type: "passenger",
    giver: "Антонио Маркез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      start: [{ description: "Между Бишопом и Бриджпортом", mapPoint: { x: 1322, y: 1202 } }],
      finish: [{ description: "Юрика, центр города, после поворота", mapPoint: locations.Eureka }]
    },
    groupId: "monster-cup",
    blockers: ["Storm_Express=call_3"],
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=TOPDRIVER",
    title: "Перевозчик",
    type: "parcel",
    giver: "Рональд Райт",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Сан-Франциско", mapPoint: locations.SanFrancisco }],
      start: [],
      finish: [{ description: "Бар между Сан-Франциско и Санта-Круз", mapPoint: { x: 155, y: 1371 } }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    }
  },
  {
    id: "BRM=Singer",
    title: "Скандальный певец",
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Лебек", mapPoint: locations.Lebec }],
      start: [{ description: "Сан-Диего, напротив набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "monster-cup",
    flags: {
      requiresMonsterCup: true
    },
    notes: "Стартовое задание в линейке про Майка (бывший Чернобыль)."
  },
  {
    id: "BRM=ConcertOrganization",
    title: "Подготовка Концерта",
    type: "trailer",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Район Атаскадеро и ближайшие города", mapPoint: locations.Atascadero }],
      start: [{ description: "Атаскадеро, под мостом", mapPoint: locations.Atascadero }],
      finish: [{ description: "Пасифика, центр города у жилых домов", mapPoint: locations.Pacifica }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=Singer"],
    flags: {
      requiresMonsterCup: true
    },
    notes: "Продолжение линейки заданий про Майка.",
    walkthrough: "https://www.youtube.com/watch?v=68EaQIAO0Po"
  },
  {
    id: "BRM=MikeReturns",
    title: "Возвращение Майка",
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Франциско", mapPoint: locations.SanFrancisco }],
      start: [{ description: "Между Сан-Франциско и Санта-Круз", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Бар в Сан-Симионе", mapPoint: locations.SanSimeon }]
    },
    groupId: "monster-cup",
    blockers: ["BRM=ConcertOrganization"],
    flags: {
      requiresMonsterCup: true
    },
    notes: "Окончание линейки заданий про Майка.",
    walkthrough: "https://www.youtube.com/watch?v=NUPKNpSFYD8"
  },
  {
    id: "Storm_Express=call",
    parentFor: "Storm_Express=call_2",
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
    walkthrough: "https://www.youtube.com/watch?v=IXl-yIjaDdU"
  },
  {
    id: "Storm_Express=call_2",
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
    blockers: ["Storm_Express=call"]
  },
  {
    id: "Storm_Express=call_3",
    title: "Пиво - клиентам!",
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
    id: "Storm_Express=call_4",
    parentFor: "Storm_Express=call_5",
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
    blockers: ["altman_4=musor_2", "Storm_Express=call", "Storm_Express=call_2", "Storm_Express=call_3"]
  },
  {
    id: "Storm_Express=call_5",
    title: "Почтовая доставка",
    type: "parcel",
    giver: `"Trans Tijuana"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Колфаксом и Сакраменто", mapPoint: { x: 897, y: 716 } }],
      start: [],
      finish: [{ description: "Стэндиш, напортив заправки", mapPoint: locations.Standish }]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=call_4"]
  },
  {
    id: "Storm_Express=armatura",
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
    id: "Storm_Express=armatura_2",
    title: "Чужая работа",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сан-Хосе и Гринфилдом недалеко от тракстопа", mapPoint: { x: 674, y: 1588 } }],
      start: [{ description: "Гринфилд, не доезжая базы с севера по правой стороне за домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Атаскадеро, площадка при выезде с дальней стоянки, около тракстопа", mapPoint: locations.Atascadero }]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=armatura"]
  },
  {
    id: "Storm_Express=storm_2",
    title: "Неисправный рефрижератор",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "При подъезде из Лебека к развилке Бейкерсфилда", mapPoint: locations.BakersfieldJunction }],
      start: [],
      finish: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=storm_1"]
  },
  {
    id: "Storm_Express=storm_1",
    title: "Больные ребра",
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
    id: "short_2_1=pigs",
    title: "Мясо для чемпиона",
    type: "trailer",
    giver: `"Shasta Festival"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Берни и смотровой площадкой", mapPoint: { x: 890, y: 267 } },
        { description: "У разъезда Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Тракстоп в Реддинге, у мотеля", mapPoint: locations.Redding }],
      finish: [{ description: "Берни, у офиса", mapPoint: locations.Burney }]
    },
    groupId: "rainbow-ltd",
    notes: "Открывает цепочку от Колмена."
  },
  {
    id: "short_2_1=beer",
    title: "Пенистое пиво",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Реддинга (из Берни)", mapPoint: locations.Redding }],
      start: [{ description: "Напротив выезда с базы Уивервилла", mapPoint: locations.Weaverville }],
      finish: [{ description: "Реддинг, у заправки на въезде со стороны Уивервилла", mapPoint: locations.Redding }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=wine",
    title: "Вино из солнечного местечка",
    type: "trailer",
    giver: `"Shasta Festival"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около тракстопа Викторвилл", mapPoint: locations.VictorvilleTruckStop }],
      start: [{ description: "Темекьюла, недалеко от выезда с базы в сторону Сан-Диего, небольшая стоянка в стороне от дороги", mapPoint: locations.Temecula }],
      finish: [{ description: "ЛА, у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=promo_mat",
    title: "Реклама в Рино",
    type: "trailer",
    giver: `"Shasta Festival"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Рино", mapPoint: locations.Reno }],
      start: [{ description: "Стэндиш, напротив заправки", mapPoint: locations.Standish }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=wine", "short_2_1=pigs"]
  },
  {
    id: "short_2_1=horses",
    title: "Пони-экспресс",
    type: "trailer",
    giver: `"Shasta Festival"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Ми-Вук-Виллидж, напротив базы", mapPoint: locations.MiWukVillage }],
      finish: [{ description: "Бриджпорт, напротив выезда с базы", mapPoint: locations.Bridgeport }]
    },
    groupId: "rainbow-ltd",
    blockers: ["qDineev=qPoputchik6", ["short_2_1=promo_mat", "short_2_1=wine"]],
    walkthrough: "https://www.youtube.com/watch?v=BtYSdzKu9lc"
  },
  {
    id: "short_2_1=zaglushka",
    title: `"Katapulten" снова в строю?`,
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Лебека", mapPoint: locations.Lebec }],
      start: [{ description: "Южнее Сан-Хосе, не доезжая тракстопа", mapPoint: locations.SanJose }],
      finish: [{ description: "Окснард, северное ответвление, недалеко от ж/д путей", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=postman_2", "short_2_1=cards", "short_2_1=beer"]]
  },
  {
    id: "short_2_1=svord_info_1",
    parentFor: "short_2_1=sword",
    title: "Цветы для старины Билла",
    type: "other",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении от Колфакса к Рино, у турникетов", mapPoint: locations.RenoColfax }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Стэндишем и Рино", mapPoint: locations.StandishSouthTruckStop }]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=suvenir", "short_2_1=zaglushka"]]
  },
  {
    id: "short_2_1=sword",
    title: "Цветы для старины Билла, часть 2",
    type: "parcel",
    giver: `"Rainbow LTD"`,
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе между Стэндишем и Рино", mapPoint: locations.StandishSouthTruckStop }],
      start: [],
      finish: [{ description: "Бар на тракстопе западнее Сакраменто", mapPoint: locations.SacramentoTruckStop }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=svord_info_1"]
  },
  {
    id: "short_2_1=raduga_1",
    title: "Здоровая конкуренция",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Около въезда на базу Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Бейкерсфилд, у поворота к базе", mapPoint: locations.Bakersfield }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=beer", "short_2_1=postman_2"]
  },
  {
    id: "short_2_1=suvenir",
    title: "Цветной металл",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Клементе", mapPoint: locations.SanClemente }],
      start: [{ description: "Тракстоп Сан-Клементе, около мотеля", mapPoint: locations.SanClemente }],
      finish: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=postman_2", "short_2_1=cards", "short_2_1=zaglushka"]]
  },
  {
    id: "short_2_1=gun",
    parentFor: "short_2_1=gun_finish",
    title: "Посылка для Кабояши",
    type: "other",
    giver: "Тоширо Кабояши",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Район Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Бар в Альтурасе", mapPoint: locations.Alturas }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=horses"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_2_1=gun_finish",
    title: "Посылка для Кабояши, часть 2",
    type: "parcel",
    giver: "Тоширо Кабояши",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар в Альтурасе", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Рино, за офисом", mapPoint: locations.Reno }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=gun"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_2_1=postman_1",
    parentFor: "short_2_1=postman_2",
    title: "Посылка для мистера О.Ж.",
    type: "other",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сакраменто", mapPoint: locations.Sacramento }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Сакраменто", mapPoint: locations.SacramentoTruckStop }]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=cards", "short_2_1=beer"]],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_2_1=postman_2",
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
    blockers: ["short_2_1=postman_1"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_2_1=raduga_2",
    title: "Праздник мистера О.Ж.",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Тракстоп южнее Гринфилда", mapPoint: locations.Greenfield }],
      start: [{ description: "Гринфилд, центр города, напротив базы", mapPoint: locations.Greenfield }],
      finish: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу", mapPoint: locations.Atascadero }]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=postman_2", "short_2_1=raduga_1"]]
  },
  {
    id: "short_2_1=zaglushka_2",
    title: `"Katapulten" снова в строю?`,
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Палмдейла", mapPoint: locations.Palmdale }],
      start: [{ description: "Окснард, северное ответвление, недалеко от ж/д путей", mapPoint: locations.OxnardPacificHwy }],
      finish: [{ description: "Между Сан-Хосе и Гринфилдом, чуть севернее тракстопа", mapPoint: { x: 652, y: 1548 } }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=zaglushka"]
  },
  {
    id: "short_2_1=cards",
    title: "Красные пики, черные червы",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Колфаксом и Рино у турникетов (в сторону Рино)", mapPoint: locations.RenoColfax }],
      start: [{ description: "Тракстоп южнее Окленда, стоянка у бара", mapPoint: locations.Oakland }],
      finish: [{ description: "Мантика, у шоссе напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=nm",
    title: `"Nuclear Meltdowns"`,
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА", mapPoint: locations.LebecOxnardLA }],
      start: [],
      finish: [{ description: "Мотель на тракстопе у Палмдейла", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "short_2_1=rock",
    title: "Шоу должно начинаться",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Гринфилда", mapPoint: locations.Greenfield }],
      start: [{ description: "Атаскадеро, стоянка в глубине, за домами", mapPoint: locations.Atascadero }],
      finish: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=sword", "short_2_1=nm"]
  },
  {
    id: "short_2_1=raduga_3",
    title: "Особо выгодный контракт",
    type: "trailer",
    giver: `"Rainbow LTD"."Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В Сан-Франциско, в черте города", mapPoint: locations.SanFrancisco }],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock"]
  },
  {
    id: "short_2_1=rock_2",
    title: "На столицу!",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к стоянке порта Окленда", mapPoint: locations.OaklandPort }],
      start: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }],
      finish: [{ description: "Сакраменто, у офиса (стоянка за офисом)", mapPoint: locations.Sacramento }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock"]
  },
  {
    id: "short_2_1=rock_3",
    title: "Концерт в Мантике",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По выезде из Мантики в сторону Сакраменто", mapPoint: locations.Manteca }],
      start: [{ description: "Сакраменто, у офиса (стоянка за офисом)", mapPoint: locations.Sacramento }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_2"]
  },
  {
    id: "short_2_1=rock_4",
    title: "Транс-ядерное Фресно",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Если немного отъехать от Мантики в сторону развилки на Сакраменто", mapPoint: locations.Sacramento },
        { description: "При сворачивании с трассы на базу Паттерсона со стороны Мантики", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      finish: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_3"],
    notes: `Следует за "Концертом в Мантике".`
  },
  {
    id: "short_2_1=rock_5",
    title: "Из Фресно с любовью",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Если отъехать от Фресно", mapPoint: locations.Fresno }],
      start: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }],
      finish: [{ description: "Бейкерсфилд, у офиса", mapPoint: locations.Bakersfield }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_4"]
  },
  {
    id: "short_2_1=rock_6",
    title: "Палмдейл Meltdown",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }],
      start: [{ description: "Бейкерсфилд, у офиса", mapPoint: locations.Bakersfield }],
      finish: [{ description: "Палмдейл, за зданием офиса", mapPoint: locations.Palmdale }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_5"]
  },
  {
    id: "short_2_1=rock_7",
    title: "Финишная прямая",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Мохаве из Барстоу", mapPoint: locations.Mojave },
        { description: "Из Барстоу в Мохаве", mapPoint: { x: 1570, y: 2021 } }
      ],
      start: [{ description: "Палмдейл, за зданием офиса", mapPoint: locations.Palmdale }],
      finish: [{ description: "ЛА, на повороте: база ЛА - Кетлмен-Сити (пересечение I10 и I110)", mapPoint: { x: 1403, y: 2388 } }]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_6"]
  },
  {
    id: "short_market=market_start",
    title: "Спасенный свет",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около базы Минден в стороны Рино", mapPoint: locations.RenoMinden },
        { description: "На разъезде Сакраменто", mapPoint: locations.Sacramento }
      ],
      start: [{ description: "Колфакс, у заправки напортив базы", mapPoint: locations.Colfax }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    notes: "Открывает цепочку от Фернандеза."
  },
  {
    id: "short_market=market_holod",
    title: "Проверка связи",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от базы Минден (в сторону Бриджпорта)", mapPoint: locations.Minden }],
      start: [{ description: "Бриджпорт, напротив базы", mapPoint: locations.Bridgeport }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_start"]
  },
  {
    id: "short_market=market_slots",
    title: "Детские игры",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У базы Мерседа при движении к Мантике", mapPoint: locations.Merced }],
      start: [{ description: "Мантика, склад около ж/д путей", mapPoint: locations.Manteca }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_start"]
  },
  {
    id: "short_market=market_TV",
    parentFor: "short_market=market_brak",
    title: "ТВ для Неонового Вавилона",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окленда", mapPoint: locations.Oakland }],
      start: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: [["short_market=market_holod", "short_market=market_slots"]],
    walkthrough: "https://www.youtube.com/watch?v=uzU4SYP9sxA"
  },
  {
    id: "short_market=market_brak",
    title: "Несрочный возврат",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "У базы Берни между въездом и выездом", mapPoint: locations.Burney }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_TV"],
    walkthrough: "https://www.youtube.com/watch?v=Nq9eebeNKBU"
  },
  {
    id: "short_market=market_mobila",
    parentFor: "short_market=market_food",
    title: "Домашнее видео",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Рино из Колфакса (за турникетами)", mapPoint: locations.Reno }],
      start: [{ description: "Минден, у южного выезда из города", mapPoint: locations.Minden }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_TV"]
  },
  {
    id: "short_market=market_food",
    title: "Пищевые отходы",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Бишоп, южный въезд в город (у автобусной остановки)", mapPoint: locations.BishopCity }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_mobila"],
    walkthrough: "https://www.youtube.com/watch?v=aeeK62GPK-I"
  },
  {
    id: "short_market=market_cd",
    title: "CD",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Напротив смотровой площадки Берни", mapPoint: locations.Burney },
        { description: "Между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }
      ],
      start: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: [["short_market=market_brak", "short_market=market_mobila"]],
    walkthrough: "https://www.youtube.com/watch?v=jTqp6ccyBJs"
  },
  {
    id: "short_market=market_plazma",
    parentFor: "short_market=market_vip",
    title: "Супер-плазма",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Мохаве со стороны Лон-Пайн", mapPoint: locations.RedRockCanyon }],
      start: [{ description: "Палмдейл, площадка около шоссе у поворота к тракстопу", mapPoint: locations.Palmdale }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_cd"],
    walkthrough: "https://www.youtube.com/watch?v=FQNs2YZX2AA"
  },
  {
    id: "short_market=market_vip",
    title: "Очень важный клиент",
    type: "trailer",
    giver: "Джозеф Фернандез",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Бриджпорт, площадка напротив выезда с базы", mapPoint: locations.Bridgeport }]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_plazma"],
    walkthrough: "https://www.youtube.com/watch?v=-ayuF9vRtds"
  },
  {
    id: "qDineev=qTransport13",
    title: "Стеклянные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Сан-Хосе", mapPoint: locations.SanJose },
        { description: "Между Рино и Колфаксом у турникетов", mapPoint: locations.RenoColfax }
      ],
      start: [{ description: "Напротив заправки, около магазина АМС (от Сан-Хосе к Окленду)", mapPoint: locations.SanJoseTruckStop }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "glamour-boutiques",
    notes: "Первое задание для Бутиков Гламур."
  },
  {
    id: "qDineev=qTransport14",
    title: "Деревянные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Уивервиллом и Реддингом", mapPoint: locations.WeavervilleRedding }],
      start: [{ description: "Уивервилл, центр города, напротив выезда с базы", mapPoint: locations.Weaverville }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport13"]
  },
  {
    id: "qDineev=qTransport16",
    title: "Косметика",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к базе ЛА", mapPoint: locations.LosAngeles }],
      start: [{ description: "ЛА, у заправки на выезде с базы", mapPoint: locations.LosAngeles }],
      finish: [{ description: "Сан-Диего, центр города, у поворота на набережную (у казино)", mapPoint: locations.SanDiego }]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport14"]
  },
  {
    id: "qDineev=qTransport15",
    title: "Кожаные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, у заправки", mapPoint: locations.KettlemanCity }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport14"]
  },
  {
    id: "qDineev=qTransport18",
    title: "Изысканная соль для ванн",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport16"],
    notes: "Это заключительное задание от Бутиков Гламур.",
    walkthrough: "https://www.youtube.com/watch?v=T5ieE9VJZI4"
  },
  {
    id: "qDineev=qTrixy1",
    title: "Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окснард, напротив тракстопа", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Окснардом и Санта-Барбарой", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "trixy",
    notes: "Открывает цепочку заданий от Трикси."
  },
  {
    id: "qDineev=qTrixy2",
    title: "Покатушки с Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Санта-Барбара, бар в центре города", mapPoint: locations.SantaBarbara }],
      start: [],
      finish: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy1"]
  },
  {
    id: "qDineev=qTrixy2a",
    title: "Пакет для Лэвиса",
    type: "parcel",
    giver: "Джеймс Райт",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар тракстопа севернее Сан-Хосе", mapPoint: locations.SanJoseTruckStop }],
      start: [],
      finish: [{ description: "Колфакс, у выезда с базы", mapPoint: locations.Colfax }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy2"]
  },
  {
    id: "qDineev=qTrixy3",
    title: "Опять Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: `При подъезде к мосту "Золотые ворота"`, mapPoint: locations.SanFranciscoGoldenGate }],
      start: [{ description: `Смотровая площадка у северного въезда на мост "Золотые ворота"`, mapPoint: { x: 194, y: 1030 } }],
      finish: [{ description: "Гринфилд, чуть южнее тракстопа со стороны Атаскадеро", mapPoint: { x: 735, y: 1733 } }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy2"],
    flags: {
      shortAcquisitionTimer: true
    },
    notes: "На то, чтобы подобрать Трикси, времени даётся очень мало. Однако кататься она готова более 180 мин."
  },
  {
    id: "qDineev=qTrixy4",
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
    groupId: "trixy",
    blockers: ["qDineev=qTrixy3"],
    notes: "Крайне выгодное задание. После сдачи появляются: газета в нескольких барах и сообщение по СВ-радио, которых так и не удалось обнаружить."
  },
  {
    id: "qDineev=qTrixy5",
    title: "Встреча с Трикси",
    type: "passenger",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Мерседом", mapPoint: { x: 865, y: 1326 } }],
      start: [{ description: "Бар на тракстопе у Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Бар на тракстопе в Атаскадеро", mapPoint: locations.Atascadero }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy4"]
  },
  {
    id: "qDineev=qTrixy6",
    title: `"Просто посылка"`,
    type: "parcel",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Лебек, в центре города на тупиковой улице", mapPoint: locations.Lebec },
        { description: "Лебек, между северной развязкой и тракстопом", mapPoint: locations.LebecNorthTruckStop }
      ],
      start: [{ description: "Бар на тракстопе в Лебеке", mapPoint: locations.Lebec }],
      finish: [{ description: "Рино, южный выезд", mapPoint: locations.Reno }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy5"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Самая дорогая посылка в игре."
  },
  {
    id: "qDineev=qTrixy7",
    title: "От Трикси с любовью",
    type: "parcel",
    giver: "Трикси",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Паттерсона", mapPoint: locations.Patterson },
        { description: "Около Мантики", mapPoint: locations.Manteca }
      ],
      start: [{ description: "Бар на тракстопе между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }],
      finish: [{ description: "Рино, южный выезд", mapPoint: locations.Reno }]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy6"],
    flags: {
      requiresBgPlus: true
    },
    notes: "ВНИМАНИЕ!! Необходим баланс 71000+. При выполнении задания деньги отбираются. Дешевле отказаться от выполнения задания. Последнее задание от Трикси.",
    walkthrough: "https://www.youtube.com/watch?v=QXNiEGFiD4g"
  },
  {
    id: "short_aeroport=aero_start",
    title: "Гуманитарная помощь",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "У въезда в базу Кетлмен-Сити", mapPoint: locations.KettlemanCity },
        { description: "Недалеко от Атаскадеро на 41-м", mapPoint: locations.Atascadero },
        { description: "При движении от Атаскадеро к Санта-Барбаре", mapPoint: { x: 840, y: 2143 } },
        { description: "Севернее Сан-Хосе", mapPoint: locations.OaklandSanJose }
      ],
      start: [{ description: "Гринфилд, в дальней, западной, части города между домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    notes: "Открывает цепочку заданий от Южного аэропорта Сан-Франциско."
  },
  {
    id: "short_aeroport=aero_beisbol",
    parentFor: "short_aeroport=aero_meteo",
    title: "Бейсбол на экспорт",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Мантики (в сторону Ми-Вук-Виллидж)", mapPoint: locations.Manteca },
        { description: "Не доезжая Мерседа", mapPoint: locations.Merced },
        { description: "Около Паттерсона", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Паттерсон, у заправки с противоположной стороне от тракстопа", mapPoint: locations.PattersonNorthTruckStop }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    walkthrough: "https://www.youtube.com/watch?v=ONIHWzTV7eM"
  },
  {
    id: "short_aeroport=aero_meteo",
    title: "Дорогой металлолом",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_beisbol"]
  },
  {
    id: "short_aeroport=aero_meat",
    parentFor: "short_aeroport=aero_radio",
    title: "Холодное мясо",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Не доезжая Мерседа со стороны Фресно", mapPoint: { x: 979, y: 1409 } },
        { description: "Между Мантикой и Сакраменто", mapPoint: locations.SacramentoManteca },
        { description: "От Мантики в сторону Ми-Вук-Виллидж", mapPoint: locations.Manteca }
      ],
      start: [{ description: "Мерсед, у выезда с тракстопа", mapPoint: locations.Merced }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_beisbol"]
  },
  {
    id: "short_aeroport=aero_radio",
    title: "Под списание",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_meat"]
  },
  {
    id: "short_aeroport=aero_stanok",
    parentFor: "short_aeroport=aero_util",
    title: "Короткий рейс",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мантике", mapPoint: locations.Manteca }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_port=musor_4", ["short_aeroport=aero_meteo", "short_aeroport=aero_radio"]]
  },
  {
    id: "short_aeroport=aero_util",
    title: "Запрещенные предметы",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_stanok"]
  },
  {
    id: "short_aeroport=aero_scaner",
    parentFor: "short_aeroport=aero_bagaj",
    title: "Усиление безопасности",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сакраменто и Колфаксом", mapPoint: { x: 890, y: 772 } }],
      start: [{ description: "Минден, центр города", mapPoint: locations.Minden }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_stanok"]
  },
  {
    id: "short_aeroport=aero_bagaj",
    title: "Потерявшийся багаж",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }],
      start: [],
      finish: [{ description: "Недалеко от Сакраменто, сразу за развязкой", mapPoint: locations.Sacramento }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_scaner"]
  },
  {
    id: "short_aeroport=aero_fuel",
    title: "Редкое топливо",
    type: "trailer",
    giver: `"SF South Airport"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "На повороте от Бейкерсфилда к Мохаве", mapPoint: locations.Bakersfield }],
      start: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      finish: [{ description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд", mapPoint: locations.OaklandSanJose }]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_scaner"],
    notes: "Это заключительное задание от Деборы."
  },
  {
    id: "short_ufo=ufo_lift",
    parentFor: "short_ufo=ufo_lift_2",
    title: `Заказ для "Маджестик-13"`,
    type: "other",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Не доезжая базы Сан-Хосе с юга", mapPoint: locations.SanJose }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "majestic-13",
    notes: "Открывает цепочку заданий от Маджестик-13.",
    walkthrough: "https://www.youtube.com/watch?v=t76EkNia1sE"
  },
  {
    id: "short_ufo=ufo_lift_2",
    title: `Знакомство с "Маджестик-13"`,
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_lift"]
  },
  {
    id: "short_ufo=ufo_animal",
    title: "УФО-овцы",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Мантики", mapPoint: locations.Manteca },
        { description: "Около Фресно", mapPoint: locations.Fresno }
      ],
      start: [{ description: "Чуть севернее выезда с тракстопа Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_lift_2"],
    walkthrough: "https://www.youtube.com/watch?v=6GGXhWcwNkU"
  },
  {
    id: "short_ufo=ufo_rosuel",
    title: "Неопознанный материал",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В окрестностях Рино", mapPoint: locations.Reno }],
      start: [{ description: "Между Рино и Минденом", mapPoint: locations.RenoMinden }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_lift_2"]
  },
  {
    id: "short_ufo=ufo_disk",
    parentFor: "short_ufo=ufo_lab",
    title: "НЛО",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении в различных направлениях от и к Мохаве", mapPoint: locations.Mojave }],
      start: [{ description: "Мохаве, напротив въезда на базу", mapPoint: locations.Mojave }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: [["short_ufo=ufo_eqip", "short_ufo=ufo_rosuel"]]
  },
  {
    id: "short_ufo=ufo_lab",
    title: "Мобильная лаборатория",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Около Реддинга, немного в сторону Берни", mapPoint: locations.Redding }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_disk"],
    notes: "Если не активирована цепочка Виктора Колмена, в месте сдачи получаем звонок от него."
  },
  {
    id: "short_ufo=ufo_eqip",
    title: "Научный прибор",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге от тракстопа Сан-Хосе к повороту на Окленд", mapPoint: locations.OaklandSanJose }],
      start: [{ description: "У поворота к базе Сан-Хосе (в сторону Гринфилда)", mapPoint: locations.SanJose }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: ["altman_4=rab_2", ["short_ufo=ufo_animal", "short_ufo=ufo_rosuel"]]
  },
  {
    id: "short_ufo=ufo_art",
    parentFor: "short_ufo=ufo_shar",
    title: "Наскальная живопись",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В районе Альтураса и Стэндиша", mapPoint: locations.Alturas }],
      start: [{ description: "Альтурас, около южного выезда из города", mapPoint: locations.Alturas }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: [["short_ufo=ufo_eqip", "short_ufo=ufo_disk"]]
  },
  {
    id: "short_ufo=ufo_shar",
    title: "Шпионский шар",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Небольшая площадка между Бриджпортом и Ми-Вук-Виллидж напротив посёлка в горах", mapPoint: { x: 1127, y: 1064 } }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_art"]
  },
  {
    id: "short_ufo=ufo_list",
    title: "Список Шелдона",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около тракстопа Мерседа (при движении к Фресно)", mapPoint: { x: 978, y: 1458 } }],
      start: [{ description: "Недалеко от Фресно, у поворота на Кетлмен-Сити", mapPoint: locations.Fresno }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: [["short_ufo=ufo_lab", "short_ufo=ufo_art"]],
    walkthrough: "https://www.youtube.com/watch?v=_QouGzmCKLc"
  },
  {
    id: "short_ufo=ufo_grunt",
    parentFor: `short_ufo=ufo_ot"ezd`,
    title: "Подозрительный грунт",
    type: "trailer",
    giver: `"Маджестик-13"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Мерседом", mapPoint: { x: 865, y: 1326 } }],
      start: [{ description: "Паттерсон, дополнительная дорога со стороны офиса, на углу, у выезда с базы (около южного переезда через водный канал)", mapPoint: locations.Patterson }],
      finish: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_list"]
  },
  {
    id: `short_ufo=ufo_ot"ezd`,
    title: "УФО-эвакуация",
    type: "trailer",
    giver: "Маджестик-13",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор особняка напротив базы", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "У самого въезда на базу Барстоу", mapPoint: locations.Barstow }]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_grunt"],
    notes: `Заключительное задание от "Маджестик-13". Завершают историю о пропавшем самолёте.`
  },
  {
    id: "short_video=video_start",
    parentFor: "short_video=video_dolina",
    title: "Первое знакомство",
    type: "other",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Уивервиллом и Реддингом, ближе к Уивервиллу", mapPoint: locations.WeavervilleRedding },
        { description: "Южнее Орленда", mapPoint: locations.Orland }
      ],
      start: [],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "ca-daylight",
    blockers: ["qDineev=qTransport8"],
    notes: "Открывает цепочку заданий от телевизионщиков."
  },
  {
    id: "short_video=video_dolina",
    title: "К Долине смерти",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Бишоп, у заправки на повороте в центре города, напротив стадиона", mapPoint: locations.BishopCity }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_start"]
  },
  {
    id: "short_video=video_reklama",
    parentFor: "short_video=video_zavod",
    title: "Рекламный йогурт",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage },
        { description: "Около Паттерсона", mapPoint: locations.Patterson }
      ],
      start: [{ description: "Около въезда на базу Мерседа", mapPoint: locations.Merced }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_dolina"],
    walkthrough: "https://www.youtube.com/watch?v=CWB7rksxGEI"
  },
  {
    id: "short_video=video_zavod",
    title: "Съемки в Окленде",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_reklama"],
    walkthrough: "https://www.youtube.com/watch?v=ZmeStwIIduQ"
  },
  {
    id: "short_video=video_retrans",
    title: "Полное покрытие",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Мерсед, около тракстопа", mapPoint: locations.Merced },
        { description: "Между Мантикой и Сакраменто", mapPoint: locations.SacramentoManteca },
        { description: "Около Окленда", mapPoint: locations.Oakland }
      ],
      start: [{ description: "Мантика, склад около ж/д путей", mapPoint: locations.Manteca }],
      finish: [{ description: "Барстоу, у въезда на тракстоп", mapPoint: locations.Barstow }]
    },
    groupId: "ca-daylight",
    blockers: [["short_video=video_dekor", "short_video=video_reklama"]],
    walkthrough: "https://www.youtube.com/watch?v=vyfjP7SLQ8Q"
  },
  {
    id: "short_video=video_comp",
    parentFor: "short_video=video_beisboll",
    title: "Новые возможности",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Сан-Хосе", mapPoint: locations.SanJose }],
      start: [{ description: "Сан-Хосе, за базой в сторону Окленда", mapPoint: locations.SanJose }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "ca-daylight",
    blockers: [["short_video=video_clip", "short_video=video_retrans"]]
  },
  {
    id: "short_video=video_beisboll",
    title: "Калифорнийский бейсбол",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Фресно, у съезда от базы в сторону Мерседа", mapPoint: locations.Fresno }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_comp"],
    walkthrough: "https://www.youtube.com/watch?v=brlvV8ORCxM"
  },
  {
    id: "short_video=video_star",
    title: "Звездный домик",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Около Атаскадеро", mapPoint: locations.Atascadero },
        { description: "Южнее развязки Бейкерсфилд - Лебек - Кетлмен-Сити", mapPoint: locations.BakersfieldJunction }
      ],
      start: [{ description: "Атаскадеро, площадка справа при подъезде к тракстопу, ближе к повороту с трассы", mapPoint: locations.Atascadero }],
      finish: [{ description: "Между Бейкерсфилдом и Мохаве, район ветряков", mapPoint: locations.MojaveWindmills }]
    },
    groupId: "ca-daylight",
    blockers: [["short_video=video_terror", "short_video=video_beisboll"]],
    walkthrough: "https://www.youtube.com/watch?v=mv1rMfrsBSo"
  },
  {
    id: "short_video=video_dekor",
    title: "Тяжелые декорации",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Юкайи", mapPoint: locations.Ukiah }],
      start: [{ description: "Юрика, центр города", mapPoint: locations.Eureka }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_star"],
    walkthrough: "https://www.youtube.com/watch?v=EziHcFZlvKY"
  },
  {
    id: "short_video=video_clip",
    parentFor: "short_video=video_terror",
    title: "Обратный рейс",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При подъезде к Окснарду", mapPoint: locations.Oxnard },
        { description: "У базы Лебека", mapPoint: locations.Lebec }
      ],
      start: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "ca-daylight",
    blockers: ["altman_4=passenger", ["short_video=video_zavod", "short_video=video_retrans"]],
    walkthrough: "https://www.youtube.com/watch?v=hx0ID3jGoyw"
  },
  {
    id: "short_video=video_terror",
    title: "Немного опасная работа",
    type: "trailer",
    giver: `"CA daylight"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }],
      start: [],
      finish: [{ description: "Берни, у западного выезда из города", mapPoint: locations.Burney }]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_clip"]
  },
  {
    id: "short_casino=casino_bandit",
    title: "Однорукий бандит",
    type: "trailer",
    giver: `"New El Rancho"`,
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
    blockers: ["qDineev=qPoputchik7"],
    walkthrough: "https://www.youtube.com/watch?v=N7Q7YFddVyg"
  },
  {
    id: "short_casino=casino_box",
    title: "Чемпион мира",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около ЛА", mapPoint: locations.LosAngeles }],
      start: [{ description: "На разъезде Сан-Клементе-Темекьюла-ЛА", mapPoint: { x: 1417, y: 2406 } }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: ["short_casino=casino_bandit"],
    walkthrough: "https://www.youtube.com/watch?v=qj1Ea9hTJk4"
  },
  {
    id: "short_casino=casino_ruletka",
    parentFor: "short_casino=casino_ruletka_2",
    title: "Американская рулетка",
    type: "trailer",
    giver: `"New El Rancho"`,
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
    blockers: ["BRM=WorldChampion", "Storm_Express=black_1", "short_casino=casino_box"],
    walkthrough: "https://www.youtube.com/watch?v=9z6ePP_dWp4"
  },
  {
    id: "short_casino=casino_ruletka_2",
    title: "Казино в Темекьюле",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив набережной Сан-Диего", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Темекьюла, недалеко от базы", mapPoint: locations.Temecula }]
    },
    groupId: "new-el-rancho",
    blockers: ["short_casino=casino_ruletka"],
    walkthrough: "https://www.youtube.com/watch?v=Wdy6_I_rbaw"
  },
  {
    id: "short_casino=casino_hotel",
    title: "Свежее белье",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Мохаве из Палмдейла", mapPoint: locations.Mojave },
        { description: "Между Барстоу и Мохаве", mapPoint: locations.MojaveBarstow }
      ],
      start: [{ description: "Палмдейл, напротив заправки перед базой (площадка у домика)", mapPoint: locations.Palmdale }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_bar", "short_casino=casino_ruletka_2"]]
  },
  {
    id: "short_casino=casino_generator",
    title: "Аварийное освещение",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Темекьюлы", mapPoint: locations.Temecula }],
      start: [{ description: "Викторвилл, около тракстопа", mapPoint: locations.VictorvilleTruckStop }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_vip", "short_casino=casino_hotel"]]
  },
  {
    id: "short_casino=casino_seif",
    title: `Сейф для "New El Rancho"`,
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Не доезжая тракстопа из Бейкерсфилда в Мохаве", mapPoint: locations.MojaveWindmills },
        { description: "Между Мохаве и Барстоу", mapPoint: locations.MojaveBarstow }
      ],
      start: [{ description: "Мохаве, между въездом и выездом с базы", mapPoint: locations.Mojave }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: ["short_casino=casino_generator"]
  },
  {
    id: "short_casino=casino_bar",
    title: "Вино для казино",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У тракстопа Викторвилла", mapPoint: locations.VictorvilleTruckStop }],
      start: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_box", "short_casino=casino_ruletka"]]
  },
  {
    id: "short_casino=casino_ohrana",
    parentFor: "short_casino=casino_vip",
    title: "Тотальный контроль",
    type: "trailer",
    giver: `"New El Rancho"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Район Лебек - Лос-Анджелес", mapPoint: locations.LebecOxnardLA },
        { description: "Кетлмен-Сити", mapPoint: locations.KettlemanCity },
        { description: "ЛА, при выезде к Окснарду", mapPoint: locations.LosAngeles }
      ],
      start: [{ description: "Тракстоп в Лебеке", mapPoint: locations.Lebec }],
      finish: [{ description: "Сан-Диего, около поворота с набережной", mapPoint: locations.SanDiego }]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_hotel", "short_casino=casino_bar"]],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_casino=casino_vip",
    title: "Устранение последствий",
    type: "other",
    giver: `"New El Rancho"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: `Сан-Диего, север, напротив отеля "Hyatt"`, mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой", mapPoint: { x: 1702, y: 2742 } }]
    },
    groupId: "new-el-rancho",
    blockers: ["short_casino=casino_ohrana"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=frukt",
    parentFor: "short_1=frukt_2",
    title: "Встреча с Митчелом",
    type: "other",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "При подъезде к Паттерсону, около тракстопа с севера", mapPoint: locations.Patterson },
        { description: "Паттерсон, около базы с юга", mapPoint: locations.PattersonNorthTruckStop }
      ],
      start: [],
      finish: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }]
    },
    groupId: "mitchells-apple",
    blockers: ["dnm=hitchhicker5"],
    notes: `С самого начала игры во всех барах есть объявление "Mitchel's Apple ищет водителя", которое следует прочитать.`
  },
  {
    id: "short_1=frukt_2",
    title: "Дыни Митчела",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Тракстоп в Окленде (в сторону Мантики), мотель", mapPoint: locations.Oakland }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt"]
  },
  {
    id: "short_1=appricot_1",
    title: "Силиконовые абрикосы",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Сакраменто и Мантикой", mapPoint: locations.SacramentoManteca }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Сан-Хосе, чуть севернее базы, за АЗС", mapPoint: locations.SanJose }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt_2"]
  },
  {
    id: "short_1=navoz_1",
    title: "Срочная доставка удобрений",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Фресно, у поворота на Кетлмен-Сити", mapPoint: locations.Fresno },
        { description: "У поворота на Кетлмен-Сити с юга", mapPoint: locations.KettlemanCity }
      ],
      start: [{ description: "Между Фресно и Кетлмен-Сити, у закрытой части строящейся дороги", mapPoint: { x: 1114, y: 1623 } }],
      finish: [{ description: "Напротив офиса в Паттерсоне (у северного переезда через водный канал)", mapPoint: locations.Patterson }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt_2"]
  },
  {
    id: "short_1=appls_1",
    title: "Яблочный Кевин",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Колфаксом и Рино, у турникетов", mapPoint: locations.RenoColfax }],
      start: [{ description: "Между Рино и Минденом, смотровая площадка", mapPoint: locations.RenoMinden }],
      finish: [{ description: "Минден, центр города", mapPoint: locations.Minden }]
    },
    groupId: "mitchells-apple",
    blockers: [["short_1=navoz_1", "short_1=appricot_1"]],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=himia",
    title: "Чистое производство",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сан-Диего", mapPoint: locations.SanDiego }],
      start: [{ description: "Сан-Диего, на север, в конце набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Паттерсон, напротив базы, под мостом", mapPoint: locations.Patterson }]
    },
    groupId: "mitchells-apple",
    blockers: ["altman_4=legenda", ["short_1=appls_1", "short_1=navoz_1"]],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=gvLisIhaEMk"
  },
  {
    id: "short_1=many",
    parentFor: "short_1=many_2",
    title: "Яблочный Кевин",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Паттерсон - Кетлмен-Сити", mapPoint: { x: 869, y: 1643 } }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Бар между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }]
    },
    groupId: "mitchells-apple",
    blockers: [["short_1=himia", "short_1=appls_1"]],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=many_2",
    title: "Яблочный Кевин, часть 2",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Перед въездом на базу Мерседа", mapPoint: locations.Merced }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=many"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=wine_info",
    parentFor: "short_1=copy_wine_3",
    title: "Важное дело",
    type: "other",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Сан-Хосе и Сан-Франциско", mapPoint: locations.OaklandSanJose },
        { description: "Между Сакраменто и Оклендом", mapPoint: { x: 587, y: 1226 } },
        { description: "В Окленде перед турникетами Bay Bridge", mapPoint: locations.Oakland }
      ],
      start: [],
      finish: [{ description: "Бар между Мантикой и Паттерсоном", mapPoint: locations.PattersonNorthTruckStop }]
    },
    groupId: "mitchells-apple",
    blockers: [["short_1=himia", "short_1=many_2"]],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=copy_wine_3",
    title: "Плодовое вино",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      start: [],
      finish: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=wine_info"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=wine_4",
    title: "Плодовое вино, часть 2",
    type: "other",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Мантикой и Фресно", mapPoint: locations.Merced },
        { description: "Между Кетлмен-Сити и Фресно", mapPoint: { x: 1114, y: 1623 } }
      ],
      start: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }],
      finish: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=copy_wine_3"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "short_1=wine_5",
    title: "Китайский контракт",
    type: "other",
    giver: `"Mitchell's Apple"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При выезде из Мантики", mapPoint: locations.Manteca }],
      start: [{ description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал", mapPoint: locations.Patterson }],
      finish: [{ description: "Мантика, между южной развязкой 5 и 120 маршрутов и базой", mapPoint: locations.Manteca }]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=wine_4"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=8-gkYD2ncQE"
  },
  {
    id: "short_port=musor_4",
    title: "Контрафакт",
    type: "trailer",
    giver: `"Полицейский департамент Сан-Хосе"`,
    acquisition: "newspaper",
    locations: {
      acquisition: [{ description: "В любом баре" }],
      start: [{ description: "Севернее Сан-Хосе, недалеко от поворота на тракстоп со стороны Окленда", mapPoint: locations.OaklandSanJose }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: ["altman_4=ko_ko"]
  },
  {
    id: "short_port=musor_5",
    title: "Бетон для Посейдона",
    type: "trailer",
    giver: `"Poseidon oil inc"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При приближении к Мантике", mapPoint: locations.Manteca }],
      start: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=musor_4"],
    notes: "Фактически открывает цепочку заданий для порта Окленда."
  },
  {
    id: "short_port=wine_2",
    parentFor: "short_port=port_oil",
    title: "Дешевое вино",
    type: "trailer",
    giver: `"Temecula Old Wine"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "На подъезде к Темекьюле", mapPoint: locations.Temecula },
        { description: "У тракстопа Уивервилла", mapPoint: locations.Weaverville }
      ],
      start: [{ description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)", mapPoint: locations.Temecula }],
      finish: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=musor_4"]
  },
  {
    id: "short_port=port_oil",
    title: "Морская нефть",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Сан-Хосе, около заправки рядом с базой", mapPoint: locations.SanJose }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=wine_2"]
  },
  {
    id: "short_port=port_motor",
    title: "Портовые краны",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Мантикой и Сакраменто", mapPoint: locations.SacramentoManteca }],
      start: [{ description: "Сакраменто, у выезда с тракстопа", mapPoint: locations.SacramentoTruckStop }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: [["short_port=port_oil", "short_port=port_coal"]]
  },
  {
    id: "short_port=port_uran",
    parentFor: "short_port=port_comp",
    title: "Мирный атом для Мексики",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около смотровой площадки между Реддингом и Берни", mapPoint: locations.BurneyViewpoint }],
      start: [{ description: "Реддинг, в дальней части города между заправками", mapPoint: locations.Redding }],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: [["short_port=port_coal", "short_port=port_motor"]]
  },
  {
    id: "short_port=port_comp",
    title: "Доставка компьютеров",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Сан-Франциско, при въезде в город из Окленда", mapPoint: locations.SanFrancisco }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=port_uran"]
  },
  {
    id: "short_port=avto",
    parentFor: "short_port=avto_2",
    title: "Вечное топливо",
    type: "other",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окленда", mapPoint: locations.Oakland }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=port_comp"]
  },
  {
    id: "short_port=avto_2",
    title: "Вечное топливо, продолжение",
    type: "trailer",
    giver: `"Nippon Hydro Ltd."`,
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "ЛА, заправка у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=avto"]
  },
  {
    id: "short_port=truba",
    parentFor: "short_port=truba_2",
    title: "Срочная утилизация",
    type: "other",
    giver: `"Nick Trucking"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Рино и Колфаксом (у турникетов)", mapPoint: locations.RenoColfax },
        { description: "У смотровой площадки между Рино и Минденом", mapPoint: locations.RenoMinden }
      ],
      start: [],
      finish: [{ description: "Рино, за базой", mapPoint: locations.Reno }]
    },
    groupId: "oakland-port",
    blockers: [["short_port=port_oil", "short_port=musor_5"]]
  },
  {
    id: "short_port=truba_2",
    parentFor: "short_port=port_coal",
    title: "Срочная утилизация, часть 2",
    type: "trailer",
    giver: "Алан Макинтайр, Порт Окленда",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Рино, за базой", mapPoint: locations.Reno }],
      start: [],
      finish: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=truba"]
  },
  {
    id: "short_port=port_coal",
    title: "Уголь",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Окленд, стоянка порта, въезд с моста Bay Bridge", mapPoint: locations.OaklandPort }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "oakland-port",
    blockers: ["short_port=truba_2"]
  },
  {
    id: "altman_4=krok",
    title: "Крокодил из Рединга",
    type: "other",
    giver: `"Redding's Builders"`,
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
    id: "qDineev=qTransport10",
    title: "Фанера для строителей",
    type: "trailer",
    giver: `"Redding's Builders"`,
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге из Рино в сторону Миндена", mapPoint: locations.RenoMinden }],
      start: [{ description: "Рино, за базой, в глубине", mapPoint: locations.Reno }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders"
  },
  {
    id: "qDineev=qTransport8",
    title: "Бревна для строителей",
    type: "trailer",
    giver: `"Redding's Builders"`,
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Сразу при выезде с базы Уивервилла", mapPoint: locations.Weaverville },
        { description: "На пути к Уивервиллу от Юрики", mapPoint: { x: 198, y: 339 } }
      ],
      start: [{ description: "Уивервилла, центр города", mapPoint: locations.Weaverville }],
      finish: [{ description: "Реддинг, центр города", mapPoint: locations.Redding }]
    },
    groupId: "reddings-builders",
    notes: "Исключение! При выезде с базы Уивервилла звонок приходит даже если вы с грузом."
  },
  {
    id: "altman_4=most",
    title: "Бульдозер едет в Реддинг",
    type: "trailer",
    giver: `"Redding's Builders"`,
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
    id: "altman_4=musor_1",
    title: "За чистоту Реддинга",
    type: "trailer",
    giver: `"Redding's Builders"`,
    acquisition: "newspaper",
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
    id: "short_avtoservis=avto_shina",
    title: "Большие колеса",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Сакраменто", mapPoint: locations.Sacramento }],
      start: [{ description: "Колфакс, напротив базы", mapPoint: locations.Colfax }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "mantica-auto-repair",
    blockers: ["altman_4=bus"],
    notes: "Открывает цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=NnYQuobWSYc"
  },
  {
    id: "short_avtoservis=avto_lift",
    title: "Подъемник для Ловкого Чарли",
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
    groupId: "mantica-auto-repair",
    blockers: ["short_avtoservis=avto_shina"],
    walkthrough: "https://www.youtube.com/watch?v=DmzMo4hocQQ"
  },
  {
    id: "short_avtoservis=avto_jeep",
    title: "R'n'B Джип",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У разъезда Окснард-ЛА-Лебек", mapPoint: locations.LebecOxnardLA }],
      start: [{ description: "Окснард, около конторы Топокинаки (чуть севернее офиса Ника)", mapPoint: locations.Oxnard }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "mantica-auto-repair",
    blockers: [["short_avtoservis=avto_lift", "short_avtoservis=avto_vint"]],
    walkthrough: "https://www.youtube.com/watch?v=rfMYvXOQuYs"
  },
  {
    id: "short_avtoservis=avto_baggy",
    parentFor: "short_avtoservis=avto_retro",
    title: "Бигфут",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Рино и Минденом", mapPoint: locations.RenoMinden },
        { description: "Севернее Рино", mapPoint: locations.Reno }
      ],
      start: [{ description: "Тракстоп между Колфаксом и Рино", mapPoint: locations.RenoColfax }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "mantica-auto-repair",
    blockers: [["short_avtoservis=avto_uaguar", "short_avtoservis=avto_jeep"]]
  },
  {
    id: "short_avtoservis=avto_retro",
    title: "Ретро-кабриолет",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }]
    },
    groupId: "mantica-auto-repair",
    blockers: ["short_avtoservis=avto_baggy"],
    walkthrough: "https://www.youtube.com/watch?v=VkuvwtrHPpc"
  },
  {
    id: "short_avtoservis=avto_bolid",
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
    groupId: "mantica-auto-repair",
    blockers: [["short_avtoservis=avto_retro", "short_avtoservis=avto_jeep"]],
    walkthrough: "https://www.youtube.com/watch?v=aCDFlU3naIM"
  },
  {
    id: "short_avtoservis=avto_vint",
    parentFor: "short_avtoservis=avto_uaguar",
    title: "Винтовая тяга",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "По дороге из Мантики в Окленд, у разворота (развязки)", mapPoint: { x: 587, y: 1226 } }],
      start: [{ description: "Окленд, стоянка порта, выезд на мост Bay Bridge", mapPoint: locations.OaklandPort }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "mantica-auto-repair",
    blockers: ["short_avtoservis=avto_lift"],
    walkthrough: "https://www.youtube.com/watch?v=wWg-rIzvG0M"
  },
  {
    id: "short_avtoservis=avto_uaguar",
    title: `Призовой "Ягуар"`,
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Рино, у офиса", mapPoint: locations.Reno }]
    },
    groupId: "mantica-auto-repair",
    blockers: ["short_avtoservis=avto_vint"]
  },
  {
    id: "short_avtoservis=avto_plazma",
    title: "Рекламная плазма",
    type: "trailer",
    giver: "Ловкий Чарли",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Атаскадеро со стороны Санта-Барбары", mapPoint: locations.Atascadero }],
      start: [{ description: "Атаскадеро, площадка между базой и тракстопом, у поворота", mapPoint: locations.Atascadero }],
      finish: [{ description: "Мантика, двор автосервиса напротив въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "mantica-auto-repair",
    blockers: [["short_avtoservis=avto_bolid", "short_avtoservis=avto_baggy"]],
    walkthrough: "https://www.youtube.com/watch?v=o7fTbo-j1SY"
  },
  {
    id: "short_avtoservis=avto_bmp",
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
    groupId: "mantica-auto-repair",
    blockers: ["short_avtoservis=avto_plazma"]
  },
  {
    id: "short_army=army_start",
    parentFor: "short_army=army_dizel",
    title: "Добро пожаловать в армию!",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["qDineev=qTransport11"],
    walkthrough: "https://www.youtube.com/watch?v=5UcFeLYVW5k"
  },
  {
    id: "short_army=army_dizel",
    title: "Военные игры",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Между Кетлмен-Сити и Атаскадеро", mapPoint: { x: 867, y: 1905 } }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_start"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Крайне мало времени на выполнение."
  },
  {
    id: "short_army=army_draiver",
    parentFor: "short_army=army_draiver_2",
    title: "Личный водитель полковника",
    type: "passenger",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "В районе Гринфилда при движении к Атаскадеро", mapPoint: locations.Greenfield },
        { description: "При подъезде к Окснарду со стороны Санта-Барбары", mapPoint: locations.Oxnard }
      ],
      start: [],
      finish: [{ description: "Между Санта-Барбарой и Атаскадеро", mapPoint: { x: 840, y: 2143 } }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_mans", "short_army=army_dizel"]],
    notes: "Полковник стоит со стороны, противоположной той, куда ехать."
  },
  {
    id: "short_army=army_draiver_2",
    title: "На службе",
    type: "passenger",
    giver: "Полковник Алан Беннет",
    acquisition: "other",
    locations: {
      acquisition: [{ description: "Между Санта-Барбарой и Атаскадеро", mapPoint: { x: 840, y: 2143 } }],
      start: [],
      finish: [{ description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)", mapPoint: locations.SantaBarbaraBoatStation }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_draiver", ["short_army=army_mans", "short_army=army_dizel"]]
  },
  {
    id: "short_army=army_beton",
    title: "Исполнительный солдат",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "У поворота на Лебек со стороны ЛА", mapPoint: locations.LebecOxnardLA }],
      start: [{ description: "Площадка перед въездом в базу Палмдейл", mapPoint: locations.Palmdale }],
      finish: [{ description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон", mapPoint: locations.Mojave }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_draiver_2", "short_army=army_mans"]]
  },
  {
    id: "short_army=army_mans",
    title: "Осторожно, люди",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Бейкерсфилда", mapPoint: locations.Bakersfield }],
      start: [{ description: "Между Фресно и Кетлмен-Сити, у закрытой части строящейся дороги", mapPoint: { x: 1114, y: 1623 } }],
      finish: [{ description: "Мохаве, центр города, ближе к тракстопу", mapPoint: locations.Mojave }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_dizel"]
  },
  {
    id: "short_army=army_cel",
    parentFor: "short_army=army_cel_1",
    title: "Точно в цель",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Кетлмен-Сити", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_beton", "short_army=army_draiver_2"]]
  },
  {
    id: "short_army=army_cel_1",
    parentFor: "short_army=army_cel_2",
    title: "Цель номер раз",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      start: [],
      finish: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel"]
  },
  {
    id: "short_army=army_cel_2",
    parentFor: "short_army=army_cel_3",
    title: "Цель номер два",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Фресно, у офиса", mapPoint: locations.Fresno }],
      start: [],
      finish: [{ description: "Мерсед, на мосту, ведущему с базы (слева по ходу движения)", mapPoint: locations.Merced }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_1"]
  },
  {
    id: "short_army=army_cel_3",
    title: "Цель номер три",
    type: "other",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Мерсед, на мосту, ведущему с базы (слева по ходу движения)", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Около Мантики, немного в сторону Ми-Вук-Виллидж, справа, площадка у дома", mapPoint: locations.Manteca }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_2"]
  },
  {
    id: "short_army=army_med",
    title: "Солдатский аспирин",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около базы Сан-Хосе при движении в сторону Гринфилда", mapPoint: locations.SanJose }],
      start: [{ description: "Гринфилд, не доезжая базы с севера по правой стороне за домами", mapPoint: locations.Greenfield }],
      finish: [{ description: "Чуть восточнее выезда с базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_3"]
  },
  {
    id: "short_army=army_dress",
    title: "Новая форма",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Между Палмдейлом и Лебеком", mapPoint: { x: 1369, y: 2184 } }],
      start: [{ description: "Окснард, северное ответвление, около ж/д путей", mapPoint: locations.OxnardPacificHwy }],
      finish: [{ description: "Чуть восточнее выезда с базы Кетлмен-Сити", mapPoint: locations.KettlemanCity }]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_3"]
  },
  {
    id: "short_army=army_food",
    title: "Полевая кухня",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Мохаве и Барстоу", mapPoint: locations.MojaveBarstow },
        { description: "Между Викторвиллом и тракстопом", mapPoint: { x: 1620, y: 2285 } }
      ],
      start: [{ description: "У самого въезда на базу Барстоу", mapPoint: locations.Barstow }],
      finish: [{ description: "Викторвилл, не доезжая базы, под рекламным щитом (на въезде в город)", mapPoint: locations.Victorville }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_med", "short_army=army_dress"]]
  },
  {
    id: "short_army=army_mex",
    title: "Госпомощь",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "В Сан-Диего", mapPoint: locations.SanDiego }],
      start: [{ description: "Сан-Диего, напротив набережной", mapPoint: locations.SanDiego }],
      finish: [{ description: "Тракстоп около Сан-Диего (в сторону Темекьюлы), у мотеля", mapPoint: locations.SanDiego }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_dress", "short_army=army_med"]]
  },
  {
    id: "short_army=army_dizel_2",
    title: "Топливо для полковника",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "На развязке Бейкерсфилд-Кетлмен-Сити", mapPoint: locations.BakersfieldJunction }],
      start: [{ description: "Кетлмен-Сити, кафе рядом с базой", mapPoint: locations.KettlemanCity }],
      finish: [{ description: "Бишоп, центр города, напротив стадиона", mapPoint: locations.BishopCity }]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_food", "short_army=army_mex"]],
    notes: "Это заключительное задание от Полковника."
  },
  {
    id: "o'Leary=koleso_n",
    title: "Выездной автосервис",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Бейкерсфилда", mapPoint: locations.Bakersfield }],
      start: [],
      finish: [{ description: "Разъезд с ремонтируемой дорогой напротив тракстопа Фресно", mapPoint: { x: 1146, y: 1664 } }]
    },
    groupId: "dorothy-oleary",
    blockers: ["rescue-dorothy", "enemy-base"],
    notes: "Задания от Дороти последовательны. Это - открывает цепочку.",
    walkthrough: "https://www.youtube.com/watch?v=fApG5b32QI0"
  },
  {
    id: "o'Leary=car_helper",
    title: "Крепежные работы",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Мерсед", mapPoint: locations.Merced }],
      start: [],
      finish: [{ description: "Мантика, склад за базой", mapPoint: locations.Manteca }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koleso_n"]
  },
  {
    id: "o'Leary=girl_helper",
    title: "Хороший парень",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Лебека", mapPoint: locations.Lebec }],
      start: [],
      finish: [{ description: "Недалеко от Лебека в сторону Палмдейла", mapPoint: { x: 1369, y: 2184 } }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=car_helper"],
    walkthrough: "https://www.youtube.com/watch?v=X8-6i9C2KJ8"
  },
  {
    id: "o'Leary=kofe_girl",
    title: "Чашечка кофе",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Бар около Альтураса", mapPoint: locations.AlturasTruckStop }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=girl_helper"]
  },
  {
    id: "o'Leary=lunch_n",
    title: "Вкусная и здоровая пища",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе в Окснарде", mapPoint: locations.Oxnard }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=kofe_girl"]
  },
  {
    id: "o'Leary=cinema",
    parentFor: "o'Leary=cinema_2",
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
      finish: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА", mapPoint: locations.LebecOxnardLA }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=lunch_n"]
  },
  {
    id: "o'Leary=cinema_2",
    title: "Премьерный показ",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА", mapPoint: locations.LebecOxnardLA }],
      start: [],
      finish: [{ description: "Лос-Анджелес, у выезда с базы", mapPoint: locations.LosAngeles }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=cinema"]
  },
  {
    id: "o'Leary=biliard",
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
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=cinema_2"]
  },
  {
    id: "o'Leary=golden_gate",
    title: "Золотые Ворота",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: `При подъезде к мосту "Золотые ворота"`, mapPoint: locations.SanFranciscoGoldenGate }],
      start: [],
      finish: [{ description: `Смотровая площадка у северного въезда на мост "Золотые ворота"`, mapPoint: { x: 194, y: 1030 } }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=biliard"]
  },
  {
    id: "o'Leary=big_gonki_1",
    parentFor: "o'Leary=big_gonki2",
    title: "В Стэндиш за О'Лири",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Альтураса", mapPoint: locations.Alturas }],
      start: [],
      finish: [{ description: "Стэндиш, напротив выезда с базы", mapPoint: locations.Standish }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=golden_gate"]
  },
  {
    id: "o'Leary=big_gonki2",
    title: "Monster Truck шоу",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Стэндиш, напротив выезда с базы", mapPoint: locations.Standish }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=big_gonki_1"]
  },
  {
    id: "o'Leary=koncert_3",
    parentFor: "o'Leary=koncert_4",
    title: "В Барстоу за О'Лири",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Викторвиллом и Барстоу", mapPoint: { x: 1653, y: 2175 } },
        { description: "Между Лон-Пайном и Барстоу", mapPoint: locations.Mojave }
      ],
      start: [],
      finish: [{ description: "У въезда на тракстоп Барстоу", mapPoint: locations.Barstow }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=big_gonki2"]
  },
  {
    id: "o'Leary=koncert_4",
    title: "Кантри",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "У въезда на тракстоп Барстоу", mapPoint: locations.Barstow }],
      start: [],
      finish: [{ description: "Викторвилл, заправка напротив базы", mapPoint: locations.Victorville }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koncert_3"]
  },
  {
    id: "o'Leary=bowling_n",
    parentFor: "o'Leary=bowling_2_n",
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
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koncert_4"]
  },
  {
    id: "o'Leary=bowling_2_n",
    title: "Боулинг",
    type: "passenger",
    giver: "Дороти",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе у Бриджпорта", mapPoint: locations.BridgeportTruckStop }],
      start: [],
      finish: [{ description: "Бриджпорт, у южного выезда из города", mapPoint: locations.Bridgeport }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=bowling_n"]
  },
  {
    id: "o'Leary=truks_nn",
    parentFor: "o'Leary=truks_2",
    title: "По дороге в Колфакс",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Недалеко от Колфакса", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=bowling_2_n"]
  },
  {
    id: "o'Leary=truks_2",
    title: "Бей по мячу!",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Колфакс, напротив базы, не доезжая въезда со стороны Сакраменто", mapPoint: locations.Colfax }],
      start: [],
      finish: [{ description: "Сакраменто, около офиса", mapPoint: locations.Sacramento }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=truks_nn"]
  },
  {
    id: "o'Leary=prezent",
    title: "Дела семейные",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Мохаве", mapPoint: locations.Mojave }],
      start: [],
      finish: [{ description: "Мохаве, между въездом и выездом с базы", mapPoint: locations.Mojave }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=truks_2"]
  },
  {
    id: "o'Leary=retro_n",
    title: "К истокам",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Гринфилда", mapPoint: locations.Greenfield }],
      start: [],
      finish: [{ description: "Гринфилд, среди домов в дальней части города (западная часть)", mapPoint: locations.Greenfield }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=prezent"],
    notes: `Может быть заблокировано заданием "Бесы в атаке".`
  },
  {
    id: "o'Leary=drunk",
    title: "Вечеринка по-тракерски",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к развилке южнее Бейкерсфилда", mapPoint: locations.BakersfieldJunction }],
      start: [],
      finish: [{ description: "Бар на тракстопе между Бейкерсфилдом и Лебеком", mapPoint: locations.LebecNorthTruckStop }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=retro_n"]
  },
  {
    id: "o'Leary=beach",
    parentFor: "o'Leary=beach_2",
    title: "В бар за О'Лири",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      start: [],
      finish: [{ description: "Бар на тракстопе чуть севернее Окснарда", mapPoint: locations.OxnardNorthTruckStop }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=drunk"]
  },
  {
    id: "o'Leary=beach_2",
    title: "Калифорнийский мохито",
    type: "passenger",
    giver: "Дороти",
    acquisition: "bar",
    locations: {
      acquisition: [{ description: "Бар на тракстопе чуть севернее Окснарда", mapPoint: locations.OxnardNorthTruckStop }],
      start: [],
      finish: [{ description: "Санта-Барбара, бар в городе", mapPoint: locations.SantaBarbara }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=beach"]
  },
  {
    id: "o'Leary=real_carnival_2",
    title: "Карнавал в Мантике",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При подъезде к Мантике", mapPoint: locations.Manteca }],
      start: [],
      finish: [{ description: "Мантика, склад налево от въезда на базу", mapPoint: locations.Manteca }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=beach_2"]
  },
  {
    id: "o'Leary=rancho",
    title: `Ранчо "Deadwood"`,
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "При движении на юг от Бишопа", mapPoint: locations.Bishop }],
      start: [],
      finish: [{ description: "Тракстоп между Бишопом и Лон-Пайн, бар", mapPoint: locations.LonePineTruckStop }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=real_carnival_2"],
    notes: `После выполнения этого задания при движении между Мантикой и Сакраменто получаем привет от Дороти по радио в виде "Срочных новостей".`
  },
  {
    id: "o'Leary=shar",
    parentFor: "o'Leary=shar_2",
    title: "На встречу с Дороти",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Недалеко от Берни (при движении со стороны Альтураса)", mapPoint: locations.BurneyTruckStop },
        { description: "В самом Берни", mapPoint: locations.Burney }
      ],
      start: [],
      finish: [{ description: "Напротив поворота к тракстопу около Берни", mapPoint: locations.Burney }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=rancho"]
  },
  {
    id: "o'Leary=shar_2",
    title: "С высоты птичьего полета",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Напротив поворота к тракстопу около Берни", mapPoint: locations.Burney }],
      start: [],
      finish: [{ description: "Альтурас, центр города", mapPoint: locations.Alturas }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=shar"]
  },
  {
    id: "o'Leary=koncert",
    parentFor: "o'Leary=koncert_2",
    title: "По дороге в Сан-Диего",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Сан-Диего и Сан-Клементе", mapPoint: { x: 1614, y: 2761 } },
        { description: `В Темекьюле, на север, напротив вывески "Crown Motel"`, mapPoint: locations.Temecula },
        { description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой", mapPoint: { x: 1702, y: 2742 } }
      ],
      start: [],
      finish: [{ description: "В Сан-Диего, на север, в конце набережной перед перекрестком", mapPoint: locations.SanDiego }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=shar_2"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "o'Leary=koncert_2",
    title: "Колыбельная",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "В Сан-Диего, на север, в конце набережной перед перекрестком", mapPoint: locations.SanDiego }],
      start: [],
      finish: [{ description: "Мотель на тракстопе между Сан-Клементе и Сан-Диего", mapPoint: locations.SanClementeSouthTruckStop }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koncert"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "o'Leary=chiken",
    title: "Запретный плод",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Перекресток Richardson с Backer по направлению к Золотые ворота с VanNess", mapPoint: locations.SanFrancisco },
        { description: "Выезд с Bay Bridge на Окленд", mapPoint: locations.Oakland },
        { description: "В Сан-Хосе, на юг, после съезда на базу в Гринфилде", mapPoint: { x: 686, y: 1622 } }
      ],
      start: [],
      finish: [{ description: "Бар в Сан-Хосе", mapPoint: locations.SanJose }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koncert_2"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "o'Leary=carnival",
    parentFor: "o'Leary=carnival_2",
    title: "По дороге в Рино",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [
        { description: "Между Бриджпортом и Ми-Вук-Виллидж", mapPoint: { x: 1127, y: 1064 } },
        { description: "Между Бриджпортом и Минденом на обочине около тракстопа", mapPoint: locations.BridgeportTruckStop },
        { description: "В Бриджпорте у поворота на озеро", mapPoint: locations.Bridgeport }
      ],
      start: [],
      finish: [{ description: "Бар между Минденом и Рино", mapPoint: locations.RenoMinden }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=chiken"],
    flags: {
      requiresBgPlus: true
    }
  },
  {
    id: "o'Leary=carnival_2",
    title: "Барный рейд",
    type: "passenger",
    giver: "Дороти",
    acquisition: "roadside",
    locations: {
      acquisition: [{ description: "Бар между Минденом и Рино", mapPoint: locations.Minden }],
      start: [],
      finish: [{ description: "Рино, у заправки", mapPoint: locations.Reno }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=carnival"],
    flags: {
      requiresBgPlus: true
    },
    walkthrough: "https://www.youtube.com/watch?v=ZAOWdMjueQQ"
  },
  {
    id: "o'Leary=tatoo",
    title: "Тату",
    type: "other",
    giver: "Дороти",
    acquisition: "radio",
    locations: {
      acquisition: [{ description: "Около Атаскадеро", mapPoint: locations.Atascadero }],
      start: [],
      finish: [{ description: `Атаскадеро, у тракстопа возле здания с вывеской "The Home Depot"`, mapPoint: locations.Atascadero }]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=carnival_2"],
    flags: {
      requiresBgPlus: true
    },
    notes: "Это заключительное задание от Дороти.",
    walkthrough: "https://www.youtube.com/watch?v=lcdF4YnLc68"
  }
];
export default quests;
