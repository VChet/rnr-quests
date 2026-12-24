/* eslint-disable max-lines */
import { locations, missionPoints } from "../constants/map.ts";
import type { Quest } from "@/types";

const quests: Quest[] = [
  {
    id: "rescue-dorothy",
    title: "Спасти Дороти",
    type: "passenger",
    giver: "Мэтью Тирсон",
    offer: "radio",
    locations: {
      offer: [{ description: "Окснард, южный въезд в город", mapPoint: { x: 1257, y: 2306 } }],
      pickup: [missionPoints.MP_Oxnard_Bar_01],
      finish: [{ description: "В любой точке карты", mapPoint: locations.Oxnard }]
    },
    groupId: "main-story",
    flags: {
      shortOfferTimer: true
    },
    notes: "При согласии возможна отмена текущего заказа. Если принять и не успеть забрать Дороти или проиграть погоню, Ник погибает."
  },
  {
    id: "to-police",
    title: "Приехать в полицию",
    type: "other",
    giver: "Марк Мецгер",
    offer: "radio",
    locations: {
      offer: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      pickup: [],
      finish: [{ description: "Окснард, полицейский участок", mapPoint: locations.OxnardPacificHwy }]
    },
    groupId: "main-story",
    notes: "Первое посещение полицейского участка в сюжетной линии. Отказ от сотрудничества останавливает развитие сюжета."
  },
  {
    id: "meet-stranger",
    title: "Встретиться с незнакомцем",
    type: "other",
    giver: "Джон До",
    offer: "radio",
    locations: {
      offer: [{ description: "В любой точке карты", mapPoint: locations.Oxnard }],
      pickup: [],
      finish: [missionPoints.MP_Oxnard_Bar_01]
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
    offer: "bar",
    locations: {
      offer: [{ description: "Окснард, северный въезд в город, бар", mapPoint: locations.OxnardNorthTruckStop }],
      pickup: [missionPoints.MP_Bar_SB_01],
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
    offer: "other",
    locations: {
      offer: [{ description: "Атаскадеро, конечная точка гонки", mapPoint: locations.Atascadero }],
      pickup: [],
      finish: [{ description: "Окснард, офис компании Flat Sole", mapPoint: locations.Oxnard }]
    },
    groupId: "main-story",
    blockers: ["meet-piter-pen"]
  },
  {
    id: "topo-mission",
    title: "Доставка спецгруза",
    type: "trailer",
    giver: "Спирос Топокинаки",
    offer: "other",
    locations: {
      offer: [{ description: "Окснард, офис компании Flat Sole", mapPoint: locations.Oxnard }],
      pickup: [],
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
    offer: "other",
    locations: {
      offer: [missionPoints.MP_office_OV_01],
      pickup: [],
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
    offer: "radio",
    locations: {
      offer: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      pickup: [],
      finish: [missionPoints.MP_office_OV_01]
    },
    groupId: "main-story",
    blockers: ["to-police-2"]
  },
  {
    id: "meet-dakota",
    title: "Встретиться с Дакотой",
    type: "other",
    giver: "Фрэнк Дакота",
    offer: "radio",
    locations: {
      offer: [{ description: "Около Окснарда", mapPoint: locations.Oxnard }],
      pickup: [],
      finish: [missionPoints.MP_office_OV_01]
    },
    groupId: "main-story",
    blockers: ["to-office"]
  },
  {
    id: "meet-matt",
    title: "Встретиться с Мэтью",
    type: "other",
    giver: "Мэтью Тирсон",
    offer: "radio",
    locations: {
      offer: [{ description: "В любой точке карты", mapPoint: locations.Oxnard }],
      pickup: [],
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
    offer: "radio",
    locations: {
      offer: [{ description: "В любой точке карты", mapPoint: locations.Oxnard }],
      pickup: [],
      finish: [missionPoints.MP_bar_BR_MD_01]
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
    offer: "other",
    locations: {
      offer: [missionPoints.MP_bar_BR_MD_01],
      pickup: [],
      finish: [{ description: "База в горах возле Ми-Вук-Виллидж", mapPoint: locations.MiWukVillage }]
    },
    groupId: "main-story",
    blockers: ["dakota-call"],
    flags: {
      shortDeliveryTimer: true
    },
    notes: "Финальное сюжетное задание. Сохранение недоступно. После завершения перемещение в офис Окснарда."
  },
  {
    id: "altman_4=poezd_help",
    parentFor: "altman_4=poezd_help2",
    title: "Поезд задерживается",
    type: "other",
    giver: "Грегори Ривера",
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_OV_06,
        missionPoints.MP_OV_LB_01
      ],
      pickup: [],
      finish: [missionPoints.MP_OV_SB_01]
    }
  },
  {
    id: "altman_4=poezd_help2",
    title: "Поезд задерживается, часть 2",
    type: "passenger",
    giver: "Грегори Ривера",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OV_SB_01],
      pickup: [missionPoints.MP_OV_SB_01],
      finish: [missionPoints.MP_SB_01]
    },
    blockers: ["altman_4=poezd_help"]
  },
  {
    id: "dnm=peterson_a1",
    title: "Попутчица до Санта-Барбары",
    type: "passenger",
    giver: "Аманда Петерсон",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Oxnard_Bar_01],
      pickup: [missionPoints.MP_Oxnard_Bar_01],
      finish: [missionPoints.MP_Bar_SB_01]
    }
  },
  {
    id: "altman_4=help_2",
    title: "Ценный товар без присмотра",
    type: "other",
    giver: "Джон Ли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_01
      ],
      pickup: [],
      finish: [missionPoints.MP_SB_AT_03]
    },
    notes: "По прибытии помощь уже не понадобится и задание успешно завершится."
  },
  {
    id: "qDineev=qPoputchik9",
    title: "Попутчик до Лебека",
    type: "passenger",
    giver: "Рональд Финли",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OV_01],
      pickup: [missionPoints.MP_OV_01],
      finish: [missionPoints.MP_LB_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=R7KRSAPWhEg"
  },
  {
    id: "qDineev=qVizit1",
    title: "Помощь коллеге",
    type: "other",
    giver: "Хосе Рамирез",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BR_MW_01,
        missionPoints.MP_MW_01
      ],
      pickup: [],
      finish: [missionPoints.MP_BR_MW_03]
    },
    notes: "По прибытии помощь уже не понадобится и задание успешно завершится."
  },
  {
    id: "altman_4=cor",
    title: "Интервью в Долине Смерти",
    type: "passenger",
    giver: "Джек Ален",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BR_MD_02],
      pickup: [missionPoints.MP_BR_MD_02],
      finish: [missionPoints.MP_office_BI_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=bmQ-le4-ryk"
  },
  {
    id: "qDineev=qPoputchik12",
    title: "Грубиян",
    type: "passenger",
    giver: "Чарльз Лэвис",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_06],
      pickup: [missionPoints.MP_RE_06],
      finish: [missionPoints.MP_SR_05]
    },
    walkthrough: "https://www.youtube.com/watch?v=a5-vMPBnOHo"
  },
  {
    id: "Storm_Express=storm_3",
    title: "Черная марка",
    type: "parcel",
    giver: `"Очень специальная доставка"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_CF_RN_02],
      pickup: [],
      finish: [missionPoints.MP_CF_02]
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
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_bar_RE_ST,
        missionPoints.MP_bar_BN_AL_01,
        missionPoints.MP_Room_Alturas_Bar,
        missionPoints.MP_bar_CF_RN,
        missionPoints.MP_bar_CF_SR
      ],
      pickup: [missionPoints.MP_ST_02],
      finish: [missionPoints.MP_CF_03]
    },
    notes: `Необходимо прочитать объявление "Вывоз бытового мусора".`
  },
  {
    id: "altman_4=casino_man",
    title: "Человек удачи",
    type: "passenger",
    giver: "Майкл Миллер",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_ST_02],
      pickup: [missionPoints.MP_RE_ST_02],
      finish: [missionPoints.MP_RE_02]
    },
    walkthrough: "https://www.youtube.com/watch?v=cPo8TdgrzOw"
  },
  {
    id: "Storm_Express=helper",
    title: "Опасная дорога",
    type: "other",
    giver: "Кеннет Дженкинс",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_AL_02,
        missionPoints.MP_AL_07,
        missionPoints.MP_BN_AL_01,
        missionPoints.MP_BN_03
      ],
      pickup: [],
      finish: [missionPoints.MP_BN_AL_04]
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
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_ST_AL_02,
        missionPoints.MP_BN_AL_02
      ],
      pickup: [],
      finish: [missionPoints.MP_AL_05]
    },
    flags: {
      shortOfferTimer: true
    },
    notes: "Времени на активацию не более минуты (около 40 сек.), затем автоматический отказ. Легче выполнить при движении из Берни, чем из Стэндиша."
  },
  {
    id: "qDineev=qUFO1",
    title: "Увидеть НЛО!",
    type: "other",
    giver: "Николас Перепелов",
    offer: "news",
    locations: {
      offer: [missionPoints.MP_PD_09],
      pickup: [],
      finish: [missionPoints.MP_PD_09]
    }
  },
  {
    id: "altman_4=poput_3",
    title: "Попутчик Брюс",
    type: "passenger",
    giver: "Брюс Лэнгли",
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_BN_AL_01
      ],
      pickup: [],
      finish: [missionPoints.MP_AL_06]
    },
    walkthrough: "https://www.youtube.com/watch?v=QBTqStF7NLM"
  },
  {
    id: "dnm=WoodDelivery1",
    parentFor: "dnm=WoodDelivery_2",
    title: "Лесозаготовки",
    type: "other",
    giver: "Антонио Мартинез",
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_office_BN_01,
        missionPoints.MP_office_OL_01,
        missionPoints.MP_office_scrt_05,
        missionPoints.MP_office_Ptrs_01,
        missionPoints.MP_bar_UK_01,
        missionPoints.MP_bar_sf_sj_truckstop,
        missionPoints.MP_bar_eu_wv03,
        missionPoints.MP_bar_eu_lgt_02
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_eu_lgt_02]
    },
    flags: {
      shortOfferTimer: true
    },
    notes: "Времени на активацию не более минуты (около 40 сек.), затем автоматический отказ."
  },
  {
    id: "dnm=WoodDelivery_2",
    title: "Лесозаготовки, часть 2",
    type: "trailer",
    giver: "Антонио Мартинез",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_eu_lgt_02],
      pickup: [missionPoints.MP_LG_01],
      finish: [missionPoints.MP_OK_02]
    },
    blockers: ["dnm=WoodDelivery1"]
  },
  {
    id: "altman_4=musor_3",
    title: "Супер-трак мусор",
    type: "trailer",
    giver: "Мэрия города Рино",
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_Room_Alturas_Bar,
        missionPoints.MP_bar_ST_AL_01,
        missionPoints.MP_bar_BN_AL_01,
        missionPoints.MP_bar_CF_RN,
        missionPoints.MP_bar_RE_ST,
        missionPoints.MP_bar_scrt04
      ],
      pickup: [missionPoints.MP_RE_03],
      finish: [missionPoints.MP_CF_03]
    },
    walkthrough: "https://www.youtube.com/watch?v=fAtyONU9kfE"
  },
  {
    id: "Storm_Express=gopstop",
    title: "Неловкая ситуация",
    type: "trailer",
    giver: "CWA",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_OK_01,
        missionPoints.MP_SF_03
      ],
      pickup: [missionPoints.MP_SF_02],
      finish: [missionPoints.MP_GF_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=EFbdnC24V2g"
  },
  {
    id: "Storm_Express=storm_9",
    title: "Взаимовыручка",
    type: "other",
    giver: `"Paloma Post"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_KM_01,
        missionPoints.MP_BK_03,
        missionPoints.MP_FR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_FR_KM_03]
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
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_04,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_OK_01,
        missionPoints.MP_SF_01
      ],
      pickup: [],
      finish: [missionPoints.MP_SJ_03]
    },
    blockers: ["short_aeroport=aero_start"],
    flags: {
      shortOfferTimer: true
    },
    notes: "Времени на активацию около игровых суток."
  },
  {
    id: "altman_4=ko_ko_2",
    title: "Петушиные бои, часть 2",
    type: "trailer",
    giver: "Полицейский департамент Сан-Хосе",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_SJ_03],
      pickup: [missionPoints.MP_SJ_03],
      finish: [missionPoints.MP_FR_04]
    },
    blockers: ["altman_4=ko_ko"]
  },
  {
    id: "qDineev=qTransport2",
    title: "Перевозка комбайна",
    type: "trailer",
    giver: "Дэвид Перез",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_FR_05
      ],
      pickup: [missionPoints.MP_FR_05],
      finish: [missionPoints.MP_KM_03]
    },
    notes: "Место подбора груза не указано на карте, сразу даётся конечная точка. Комбайн обнаруживаем чисто визуально.",
    walkthrough: "https://www.youtube.com/watch?v=FuapAljF3vg"
  },
  {
    id: "qDineev=qTransport2bis",
    title: "Возврат комбайна",
    type: "trailer",
    giver: "Дэвид Перез",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_KM_02],
      pickup: [],
      finish: [missionPoints.MP_FR_06]
    },
    blockers: ["qDineev=qTransport2"]
  },
  {
    id: "altman_4=avaria",
    title: "Добровольная помощь полиции",
    type: "other",
    giver: "Ларри Шепард",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_03,
        missionPoints.MP_gs_Ok_01
      ],
      pickup: [],
      finish: [missionPoints.MP_OK_04]
    },
    notes: "Удобнее выполнять при движении от Окленда к Мантике. По прибытии помощь уже не понадобится и задание успешно завершится.",
    walkthrough: "https://www.youtube.com/watch?v=E0REC7xLmB4"
  },
  {
    id: "qDineev=qPoputchik2",
    title: "Пассажир до Фресно",
    type: "passenger",
    giver: "Рут Батлер",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_01],
      pickup: [missionPoints.MP_KM_01],
      finish: [missionPoints.MP_motel_Mr_Fr]
    },
    walkthrough: "https://www.youtube.com/watch?v=VSxv7DUTpmg"
  },
  {
    id: "altman_4=woter_chip",
    title: "Чистая вода",
    type: "trailer",
    giver: `"Hedelson Katapulten"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PS_02,
        missionPoints.MP_MT_12,
        missionPoints.MP_OK_03
      ],
      pickup: [missionPoints.MP_PS_MT_01],
      finish: [missionPoints.MP_RD_BN_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=ogvofGjGh8I"
  },
  {
    id: "dnm=writer",
    title: "Авторские экземпляры",
    type: "parcel",
    giver: "Кевин Верн",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_WV_02,
        missionPoints.MP_RD_OL_02,
        missionPoints.MP_RD_BN_02
      ],
      pickup: [missionPoints.MP_EU_03],
      finish: [missionPoints.MP_RD_03]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_WV_01],
      pickup: [missionPoints.MP_RD_WV_01],
      finish: [missionPoints.MP_bar_WV_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=7kcZd3yNwbY"
  },
  {
    id: "altman_4=postman_5",
    title: "Свежая рыбка",
    type: "parcel",
    giver: "Кеннет Робинсон",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BN_03],
      pickup: [],
      finish: [missionPoints.MP_Room_Alturas_Bar]
    },
    walkthrough: "https://www.youtube.com/watch?v=-Cty6m8fBFs"
  },
  {
    id: "qDineev=qVizit2",
    title: "Красивый вид",
    type: "other",
    giver: "Николас Перепелов",
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_Room_Alturas_Bar,
        missionPoints.MP_bar_ST_AL_01,
        missionPoints.MP_bar_BN_AL_01,
        missionPoints.MP_bar_RD,
        missionPoints.MP_bar_RE_ST,
        missionPoints.MP_bar_WV_01
      ],
      pickup: [],
      finish: [missionPoints.MP_RD_BN_01]
    },
    notes: `Необходимо прочитать объявление "О вреде алкоголя".`,
    walkthrough: "https://www.youtube.com/watch?v=9OoWfUFFCuI"
  },
  {
    id: "qDineev=qPoputchik11",
    title: "Попутчик в порт",
    type: "passenger",
    giver: "Джеффри Гилмор",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OL_SR_02],
      pickup: [],
      finish: [missionPoints.MP_OK_02]
    },
    walkthrough: "https://www.youtube.com/watch?v=FX6zmQgBrRY"
  },
  {
    id: "altman_4=trans_2",
    title: "Глаз в небо",
    type: "trailer",
    giver: `"Caltrak"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_03,
        missionPoints.MP_Ok_Sr_02
      ],
      pickup: [missionPoints.MP_OK_02],
      finish: [missionPoints.MP_gs_UK_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=qGVDxrKJYFs"
  },
  {
    id: "qDineev=qPoputchik14",
    title: "До Уивервилля",
    type: "passenger",
    giver: "Рут Рассел",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_WV_01],
      pickup: [missionPoints.MP_RD_WV_01],
      finish: [missionPoints.MP_WV_01]
    },
    blockers: ["Storm_Express=storm_4"]
  },
  {
    id: "altman_4=transport",
    title: "Казенный бензин",
    type: "trailer",
    giver: "Джек Монтойя",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_EU_WV_01,
        missionPoints.MP_RD_WV_02
      ],
      pickup: [missionPoints.MP_WV_04],
      finish: [missionPoints.MP_EU_LG_01]
    },
    flags: {
      shortOfferTimer: true
    },
    notes: "Очень мало времени на взятие груза, особенно при получении задания около Юрики."
  },
  {
    id: "altman_4=trans",
    title: "Полная автоматизация",
    type: "trailer",
    giver: `"Caltrak"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PL_MJ_02,
        missionPoints.MP_MJ_LP_01,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_PL_MJ_02
      ],
      pickup: [missionPoints.MP_MJ_03],
      finish: [missionPoints.MP_repair_LA_LB]
    }
  },
  {
    id: "Storm_Express=helper_2",
    title: "Быстрая доставка",
    type: "trailer",
    giver: "Хуан Лонг",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_PD_08],
      pickup: [missionPoints.MP_PD_06],
      finish: [missionPoints.MP_PD_01]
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
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_MJ_LP_02,
        missionPoints.MP_BK_MJ_01
      ],
      pickup: [],
      finish: [missionPoints.MP_MJ_02]
    },
    flags: {
      shortOfferTimer: true
    },
    notes: "Времени на активацию около игровых суток."
  },
  {
    id: "altman_4=poligon_2",
    title: "Земля сектантам",
    type: "trailer",
    giver: `"Bred Motors Bild"`,
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_MJ_02],
      pickup: [missionPoints.MP_PL_MJ_01],
      finish: [missionPoints.MP_Ok_Sr_02]
    },
    blockers: ["altman_4=poligon"]
  },
  {
    id: "dnm=hitchhicker4",
    title: "Попутчик",
    type: "passenger",
    giver: "Элизабет Паркер",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PD_02],
      pickup: [],
      finish: [missionPoints.MP_OK_02]
    },
    notes: "Чтобы взять пассажирку, следует немного завернуть на площадку перед домиком, где она стоит.",
    walkthrough: "https://www.youtube.com/watch?v=SeVuSt-_YmI"
  },
  {
    id: "altman_4=horek_2",
    title: "IT хорек",
    type: "parcel",
    giver: "Грегори Ривера",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_Mc_Fr_01],
      pickup: [],
      finish: [missionPoints.MP_SJ_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=fdcNqhM-GF8"
  },
  {
    id: "altman_4=cd_games",
    title: "Играют все",
    type: "trailer",
    giver: "Джон Ли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_01,
        missionPoints.MP_OV_SB_02,
        missionPoints.MP_OV_LB_01,
        missionPoints.MP_LA_LB_01
      ],
      pickup: [missionPoints.MP_OV_09],
      finish: [missionPoints.MP_AT_06]
    },
    blockers: ["altman_4=help_2"],
    walkthrough: "https://www.youtube.com/watch?v=EaChT8veT6A"
  },
  {
    id: "altman_4=sekta",
    title: "Важная вещь",
    type: "passenger",
    giver: `"Очень специальная доставка"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SJ_03],
      pickup: [missionPoints.MP_SJ_03],
      finish: [missionPoints.MP_Ok_Sr_02]
    }
  },
  {
    id: "Storm_Express=storm_10",
    title: "Увольнительная",
    type: "passenger",
    giver: "Хуан Лонг",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BR_MW_01],
      pickup: [],
      finish: [missionPoints.MP_MW_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PS_02],
      pickup: [],
      finish: [missionPoints.MP_bar_Ok_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=d5JBhh79QIM"
  },
  {
    id: "Storm_Express=passajir",
    title: `"Очень Срочная Доставка"`,
    type: "passenger",
    giver: "Сара Барнес",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BI_BR_02],
      pickup: [],
      finish: [missionPoints.MP_BI_03]
    },
    walkthrough: "https://www.youtube.com/watch?v=004b3EKB6dQ"
  },
  {
    id: "qDineev=qLostTrailer",
    title: "Молоко-экспресс",
    type: "trailer",
    giver: "Тимоти Стаут",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MJ_LP_01],
      pickup: [],
      finish: [missionPoints.MP_RE_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=u3t6cdXa3eM"
  },
  {
    id: "altman_4=legenda",
    title: "Большой Джо",
    type: "passenger",
    giver: "Майкл Долтон",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SD_01],
      pickup: [missionPoints.MP_SD_01],
      finish: [missionPoints.MP_LA_SC_02]
    },
    walkthrough: "https://www.youtube.com/watch?v=pykdIzRvegw"
  },
  {
    id: "qDineev=qVizit3",
    title: `"Звезда Индии"`,
    type: "other",
    giver: "Николас Перепелов",
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_Room_SD_SC_Bar,
        missionPoints.MP_Room_sd_tem_02_bar,
        missionPoints.MP_Room_SC_LA_Bar,
        missionPoints.MP_bar_VV_LA_01,
        missionPoints.MP_bar_LA_TM_01
      ],
      pickup: [],
      finish: [missionPoints.MP_SD_02]
    },
    notes: `Необходимо прочитать объявление "Звезда Индии" и принять задание в журнале.`,
    walkthrough: "https://www.youtube.com/watch?v=5AHALREDnyY"
  },
  {
    id: "altman_4=postman_3",
    title: "Урожайный год",
    type: "parcel",
    giver: "Джозеф Васкез",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_TM_01],
      pickup: [missionPoints.MP_TM_01],
      finish: [missionPoints.MP_Room_SD_SC_Bar]
    },
    walkthrough: "https://www.youtube.com/watch?v=8H0b1H0llxI"
  },
  {
    id: "altman_4=cars",
    parentFor: "altman_4=cars_2",
    title: "Автовозврат",
    type: "other",
    giver: `"Capital Motors"`,
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_LA_TM_01,
        missionPoints.MP_LA_TM_03,
        missionPoints.MP_BS_VV_02
      ],
      pickup: [],
      finish: [missionPoints.MP_motel_VV_LA_01]
    }
  },
  {
    id: "altman_4=cars_2",
    title: "Автовозврат, часть 2",
    type: "trailer",
    giver: `"Capital Motors"`,
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_motel_VV_LA_01],
      pickup: [missionPoints.MP_motel_VV_LA_01],
      finish: [missionPoints.MP_SD_05]
    },
    blockers: ["altman_4=cars"]
  },
  {
    id: "Storm_Express=storm_7",
    title: "Цветы зла",
    type: "trailer",
    giver: "Кеннет Дженкинс",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_01,
        missionPoints.MP_BS_VV_02,
        missionPoints.MP_VV_LA_01,
        missionPoints.MP_MJ_BS_01
      ],
      pickup: [missionPoints.MP_BS_01],
      finish: [missionPoints.MP_gs_VV_02]
    }
  },
  {
    id: "dnm=buffalo_bill",
    title: "Говядина Билла",
    type: "trailer",
    giver: "Билл Рассел",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MJ_BS_01],
      pickup: [],
      finish: [missionPoints.MP_Bar_BK_FR_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=KHN1yzvjw0I"
  },
  {
    id: "dnm=mule_show",
    title: "День мула",
    type: "passenger",
    giver: "Роберт Сойер",
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_LP_BI_01
      ],
      pickup: [],
      finish: [missionPoints.MP_BI_03]
    },
    blockers: ["qDineev=qTransport5"],
    walkthrough: "https://www.youtube.com/watch?v=TjqztGir350"
  },
  {
    id: "qDineev=qPoputchik8",
    title: "Кристина",
    type: "passenger",
    giver: "Кристин Стэнтон",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MW_01],
      pickup: [missionPoints.MP_MW_01],
      finish: [missionPoints.MP_BR_04]
    }
  },
  {
    id: "altman_4=shina",
    title: "Старые покрышки",
    type: "trailer",
    giver: "Роберт Джонсон",
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_bar_RE_MD,
        missionPoints.MP_bar_LP_BI_01,
        missionPoints.MP_bar_MT_MW_01
      ],
      pickup: [missionPoints.MP_bar_BI_BR_01],
      finish: [missionPoints.MP_MW_01]
    },
    notes: `Если не получается сдать груз, берем попутчика по заданию "Кристина".`
  },
  {
    id: "qDineev=qTransport6",
    title: "Доставка авиазапчастей",
    type: "trailer",
    giver: "Аэропорт Сан-Хосе",
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_OK_01,
        missionPoints.MP_OK_03,
        missionPoints.MP_OK_04,
        missionPoints.MP_OK_02
      ],
      pickup: [missionPoints.MP_OK_02],
      finish: [missionPoints.MP_SF_SJ_04]
    },
    blockers: ["short_port=musor_5"]
  },
  {
    id: "Storm_Express=avaria_1",
    title: "Пристегните ремни",
    type: "passenger",
    giver: "Томас Батлер",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_PT_04],
      pickup: [],
      finish: [missionPoints.MP_Ktlm_Ptrs_Motel]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_PT_03],
      pickup: [],
      finish: [missionPoints.MP_PS_06]
    },
    walkthrough: "https://www.youtube.com/watch?v=e0MNaaSz2xc"
  },
  {
    id: "altman_4=bus",
    title: "Все лучшее - детям",
    type: "passenger",
    giver: "Мэри Рамирез",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_MT_05]
    },
    notes: "Это задание активирует цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=HNoS7fx_hb4"
  },
  {
    id: "dnm=qPoputchik3",
    title: "Попутчик до Уивервилла",
    type: "passenger",
    giver: "Дебора Хьюз",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_WV_01],
      pickup: [missionPoints.MP_RD_WV_01],
      finish: [missionPoints.MP_bar_WV_01]
    },
    blockers: ["qDineev=qPoputchik14"]
  },
  {
    id: "Storm_Express=storm_8",
    title: "Товар или жизнь",
    type: "passenger",
    giver: "Роберт Симонс",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_BK_FR_04
      ],
      pickup: [],
      finish: [missionPoints.MP_Office_BK_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=lXy-uuB7qE8"
  },
  {
    id: "Storm_Express=bad_boy",
    title: "Резкий парень",
    type: "passenger",
    giver: "Майкл Фостер",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_LA_02],
      pickup: [missionPoints.MP_LA_02],
      finish: [missionPoints.MP_Room_SC_LA_Bar]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_OK_02],
      pickup: [missionPoints.MP_OK_02],
      finish: [missionPoints.MP_WV_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=llLyW71vDjc"
  },
  {
    id: "altman_4=car_viever",
    title: "Попутчик до Орленда",
    type: "passenger",
    giver: "Карлос Веласкез",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SR_03],
      pickup: [],
      finish: [missionPoints.MP_bar_OL]
    }
  },
  {
    id: "qDineev=qTransport4",
    title: "Осьминог",
    type: "trailer",
    giver: "Брюс Симонс",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_SF_UK_01],
      pickup: [missionPoints.MP_SF_UK_01],
      finish: [missionPoints.MP_SJ_01]
    },
    notes: "Через некоторое время после доставки появляются новости о безобразиях осьминога в бассейне. Точка взятия груза не указана, прицеп ищем сами.",
    walkthrough: "https://www.youtube.com/watch?v=vfMMhqtI2mk"
  },
  {
    id: "qDineev=qTransport9",
    title: "Скоропортящиеся продукты",
    type: "trailer",
    giver: "Хосе Рамирез",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_FR_KM_05],
      pickup: [missionPoints.MP_FR_KM_05],
      finish: [missionPoints.MP_Motel_lb]
    },
    notes: "Возможно несанкционированное перемещение прицепа с начальной точки.",
    walkthrough: "https://www.youtube.com/watch?v=XlE_uB8jtwY"
  },
  {
    id: "altman_4=passenger",
    title: "Случайный пассажир",
    type: "passenger",
    giver: "Анжела Рассел",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OV_SB_03],
      pickup: [missionPoints.MP_OV_SB_03],
      finish: [missionPoints.MP_Oxnard_Motel_01]
    },
    walkthrough: "https://www.youtube.com/watch?v=Emxzaq4jFaI"
  },
  {
    id: "altman_4=big_kit",
    parentFor: "altman_4=big_kit_2",
    title: "Китобой",
    type: "other",
    giver: "Джанет Гриффин",
    offer: "news",
    locations: {
      offer: [
        missionPoints.MP_OV_SB_01,
        missionPoints.MP_OV_LB_01,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [],
      finish: [missionPoints.MP_OV_SB_03]
    },
    blockers: ["altman_4=passenger"],
    flags: {
      shortOfferTimer: true
    },
    notes: "Времени на активацию около игровых суток.",
    walkthrough: "https://www.youtube.com/watch?v=Lz_7PVXALaY"
  },
  {
    id: "altman_4=big_kit_2",
    title: "Китобой, часть 2",
    type: "trailer",
    giver: "Джанет Гриффин",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_OV_SB_03],
      pickup: [missionPoints.MP_OV_SB_03],
      finish: [missionPoints.MP_LB_02]
    },
    blockers: ["altman_4=big_kit"]
  },
  {
    id: "altman_4=vis_test",
    parentFor: "altman_4=vis_test_2",
    title: "Батлер в коробке",
    type: "other",
    giver: "Фред Батлер",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_MJ_02,
        missionPoints.MP_motel_MJ_LP_01,
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_BK_MJ_01
      ],
      pickup: [],
      finish: [missionPoints.MP_MJ_02]
    },
    blockers: ["altman_4=car_viever"],
    walkthrough: "https://www.youtube.com/watch?v=UN8h-Isymk0"
  },
  {
    id: "altman_4=vis_test_2",
    title: "Деньги для Лэвиса",
    type: "parcel",
    giver: "Чарльз Лэвис",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MJ_02],
      pickup: [],
      finish: [missionPoints.MP_FR_02]
    },
    blockers: ["altman_4=vis_test"]
  },
  {
    id: "Storm_Express=bad_boy_dead",
    title: "Смерть резкого парня",
    type: "other",
    giver: "Тимоти Беннет",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_MJ_LP_02,
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_PD_09,
        missionPoints.MP_PD_05,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_PL_MJ_02
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_MJ_01]
    },
    blockers: ["Storm_Express=bad_boy"]
  },
  {
    id: "Storm_Express=black_1",
    title: "Черный брат",
    type: "passenger",
    giver: "Тимоти Беннет",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SD_SC_02],
      pickup: [missionPoints.MP_SD_SC_02],
      finish: [missionPoints.MP_SD_03]
    },
    notes: "До выполнения этого задания цепочка от казино продолжаться не будет.",
    walkthrough: "https://www.youtube.com/watch?v=kuXLqrb_x-I"
  },
  {
    id: "qDineev=qPoputchik6",
    title: "Пассажир до Мантики",
    type: "passenger",
    giver: "Сьюзан Хьюитт",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_MW_02
      ],
      pickup: [],
      finish: [missionPoints.MP_MT_04]
    },
    walkthrough: "https://www.youtube.com/watch?v=MFOAcDLaBdQ"
  },
  {
    id: "dnm=hitchhicker5",
    title: "Автостоп",
    type: "passenger",
    giver: "Марта Брайт",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_PS_01
      ],
      pickup: [],
      finish: [missionPoints.MP_gs_BR_01]
    },
    notes: "Открывает цепочку заданий от Mitchel Apple."
  },
  {
    id: "qDineev=qPoputchik7",
    title: "Попутчик до LA",
    type: "passenger",
    giver: "Джейсон Нэш",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_SD_TM_02
      ],
      pickup: [],
      finish: [missionPoints.MP_SD_05]
    },
    walkthrough: "https://www.youtube.com/watch?v=JL89I84oBBI"
  },
  {
    id: "qDineev=star",
    title: `Дорога к "Оскару"`,
    type: "passenger",
    giver: "Сара Вуд",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_TM_01],
      pickup: [missionPoints.MP_TM_01],
      finish: [missionPoints.MP_LA_05]
    }
  },
  {
    id: "qDineev=qTransport5",
    title: "Мулы",
    type: "trailer",
    giver: "Карлос Торрез",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SC_02],
      pickup: [missionPoints.MP_SC_02],
      finish: [missionPoints.MP_BI_02]
    },
    walkthrough: "https://www.youtube.com/watch?v=T_qcselQCHY"
  },
  {
    id: "dnm=hitchhicker2",
    title: "Автостопом по Калифорнии",
    type: "passenger",
    giver: "Сьюзан Хилл",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_TM_01],
      pickup: [missionPoints.MP_TM_01],
      finish: [missionPoints.MP_bar_ST_AL_01]
    },
    blockers: ["qDineev=star"],
    walkthrough: "https://www.youtube.com/watch?v=z7KHESMHAak"
  },
  {
    id: "qDineev=qParcel2",
    title: "Посылка в бар",
    type: "parcel",
    giver: "Маргарет Брукс",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_Alturas_Bar],
      pickup: [missionPoints.MP_Room_Alturas_Bar],
      finish: [missionPoints.MP_bar_RE_ST]
    },
    blockers: ["qDineev=star"]
  },
  {
    id: "altman_4=poezd",
    title: "Дороги должны катиться",
    type: "trailer",
    giver: `"Caltrak"`,
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_OL_05
      ],
      pickup: [missionPoints.MP_OL_05],
      finish: [missionPoints.MP_GS_CF_02]
    },
    notes: `Необходимо прочитать объявление "Надёжный человек для хорошей работы".`
  },
  {
    id: "qDineev=qTransportInfo1",
    title: "Турбина",
    type: "trailer",
    giver: "Барбара Кларк",
    offer: "newspaper",
    locations: {
      offer: [missionPoints.MP_bar_Ok_01],
      pickup: [missionPoints.MP_OK_01],
      finish: [missionPoints.MP_OL_05]
    },
    blockers: ["altman_4=poezd"],
    notes: "$100 000 за доставку. Неустойка более $5 млн."
  },
  {
    id: "qDineev=qPoputchik5",
    title: "Пассажир до Гринфилда",
    type: "passenger",
    giver: "Аманда Хейз",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_SF_03
      ],
      pickup: [],
      finish: [missionPoints.MP_GF_03]
    },
    walkthrough: "https://www.youtube.com/watch?v=XL5hdwIxcng"
  },
  {
    id: "altman_4=flowers",
    title: "Цветы для победителя",
    type: "trailer",
    giver: `"L. A. SHOW"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_LA_01
      ],
      pickup: [missionPoints.MP_Motel_LA_LB_01],
      finish: [missionPoints.MP_LA_02]
    },
    blockers: ["altman_4=casino_man"]
  },
  {
    id: "qDineev=qTransport7",
    title: "Запчасти к вертолету",
    type: "trailer",
    giver: "Гарри Бреннан",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_LA_02],
      pickup: [missionPoints.MP_LA_02],
      finish: [missionPoints.MP_PD_01]
    },
    blockers: ["qDineev=qPoputchik1"],
    notes: "Место подбора груза не указано на карте, сразу даётся конечная точка. Груз берём около базы ЛА."
  },
  {
    id: "altman_4=postman_6",
    title: "Немножечко вуду",
    type: "parcel",
    giver: "Дэвид Хоган",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_OV_10
      ],
      pickup: [],
      finish: [missionPoints.MP_Bar_SB_01]
    },
    blockers: ["qDineev=qTrixy1", "altman_4=passenger"]
  },
  {
    id: "altman_4=rab_2",
    title: "Отпуск для бизнесмена",
    type: "passenger",
    giver: "Грегори Ривера",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_SJ_02
      ],
      pickup: [],
      finish: [missionPoints.MP_KM_02]
    },
    walkthrough: "https://www.youtube.com/watch?v=tFizmd0CO1U"
  },
  {
    id: "altman_4=straus_2",
    title: "Калифорнийский бегун",
    type: "passenger",
    giver: "Джейсон Харрис",
    offer: "news",
    locations: {
      offer: [missionPoints.MP_FR_KM_05],
      pickup: [],
      finish: [missionPoints.MP_KM_02]
    },
    blockers: ["short_army=army_dress"]
  },
  {
    id: "qDineev=qParcel4",
    title: "Посылка Рут Батлер",
    type: "parcel",
    giver: "Рут Батлер",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_MR_01
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_Ok_01]
    },
    blockers: ["qDineev=qPoputchik2"],
    walkthrough: "https://www.youtube.com/watch?v=cvJdY-abUhM"
  },
  {
    id: "qDineev=qPoputchik10",
    title: "Попутчик до Колфакса",
    type: "passenger",
    giver: "Мэри Мелендез",
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_CF_01]
    },
    blockers: ["altman_4=bus"],
    walkthrough: "https://www.youtube.com/watch?v=WLN1h3hgC4E"
  },
  {
    id: "qDineev=qParcel6",
    title: "Застенчивая посылка",
    type: "parcel",
    giver: "Майкл Браун",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [missionPoints.MP_SF_SJ_01],
      finish: [missionPoints.MP_LG_01]
    }
  },
  {
    id: "qDineev=qTransport4bis",
    title: "Осьминог к сроку",
    type: "trailer",
    giver: "Брюс Симонс",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SJ_02,
        missionPoints.MP_SJ_03
      ],
      pickup: [missionPoints.MP_SJ_02],
      finish: [missionPoints.MP_KM_AT_01]
    },
    blockers: ["qDineev=qTransport4"]
  },
  {
    id: "qDineev=qTransport11",
    title: "Прицеп с киви",
    type: "trailer",
    giver: "Дэвид Перез, Trans Tijuana",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_02
      ],
      pickup: [
        missionPoints.MP_KM_02
      ],
      finish: [missionPoints.MP_Bar_SB_01]
    },
    blockers: ["altman_4=rab_2"]
  },
  {
    id: "Storm_Express=storm_5",
    title: "С тонущего корабля",
    type: "passenger",
    giver: "Хосе Паттерсон",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_AT_02],
      pickup: [missionPoints.MP_KM_AT_02],
      finish: [missionPoints.MP_AT_04]
    },
    notes: "Во время выполнения первых заданий от Полковника, персонаж исчезает. Позже снова появляется."
  },
  {
    id: "dnm=package_tv",
    title: "Телевизор для бабушки",
    type: "parcel",
    giver: "Элизабет Беннет",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_RE_MD],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_AL_06]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_RE_ST],
      pickup: [],
      finish: [missionPoints.MP_RE_02]
    },
    blockers: ["qDineev=qParcel5", "altman_4=casino_man"]
  },
  {
    id: "dnm=package_diesel",
    title: "Генератор на ферму",
    type: "parcel",
    giver: "Дэниэл Роуз",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_02],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_BR_MW_03]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_Room_sd_tem_02_bar
      ],
      pickup: [],
      finish: [missionPoints.MP_TM_01]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_Ktlm_Ptrs_Bar],
      pickup: [missionPoints.MP_Room_Ktlm_Ptrs_Bar],
      finish: [missionPoints.MP_Bar_Ptrs_Mn]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_02,
        missionPoints.MP_VV_02
      ],
      pickup: [missionPoints.MP_MJ_BS_02],
      finish: [missionPoints.MP_BS_02]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_SJ_GF_02],
      pickup: [],
      finish: [missionPoints.MP_SF_SJ_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [],
      finish: [missionPoints.MP_SJ_GF_01]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_EU_LG_01
      ],
      pickup: [missionPoints.MP_EU_LG_01],
      finish: [missionPoints.MP_BN_AL_03]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_OkSc
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_sf_sj_truckstop]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_CF_RN
      ],
      pickup: [],
      finish: [missionPoints.MP_gs_RE_01]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_OV_SB_02
      ],
      pickup: [],
      finish: [missionPoints.MP_repair_SB_AT]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_SD_SC_Bar],
      pickup: [missionPoints.MP_SC_01],
      finish: [missionPoints.MP_SD_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_01,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_SC_01,
        missionPoints.MP_TM_01
      ],
      pickup: [missionPoints.MP_SD_04],
      finish: [missionPoints.MP_SC_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SC_01],
      pickup: [],
      finish: [missionPoints.MP_SD_05]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_BN_01],
      pickup: [],
      finish: [missionPoints.MP_RD_05]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_Room_SB_Atsc_Bar
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_sf_sj_truckstop]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_ST_02],
      pickup: [missionPoints.MP_RE_ST_02],
      finish: [missionPoints.MP_BN_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MD_04,
        missionPoints.MP_BI_BR_02
      ],
      pickup: [missionPoints.MP_MW_02],
      finish: [missionPoints.MP_OL_05]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_MJ_BS_01
      ],
      pickup: [],
      finish: [missionPoints.MP_BS_VV_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_WV_06,
        missionPoints.MP_EU_LG_04
      ],
      pickup: [],
      finish: [missionPoints.MP_EU_WV_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_MD_02],
      pickup: [missionPoints.MP_RE_MD_02],
      finish: [missionPoints.MP_office_RE_01]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_LA_SC_01
      ],
      pickup: [],
      finish: [missionPoints.MP_LA_02]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Oxnard_Bar_01],
      pickup: [missionPoints.MP_Oxnard_Bar_01],
      finish: [missionPoints.MP_OV_SB_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_SJ_GF_02
      ],
      pickup: [],
      finish: [missionPoints.MP_GF_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_EU_WV_01],
      pickup: [missionPoints.MP_EU_WV_01],
      finish: [missionPoints.MP_EU_02]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_Ktlm_Ptrs_Bar],
      pickup: [missionPoints.MP_Room_Ktlm_Ptrs_Bar],
      finish: [missionPoints.MP_RE_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_ST_01],
      pickup: [missionPoints.MP_ST_01],
      finish: [missionPoints.MP_RD_BN_01]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_SC_LA_Bar],
      pickup: [missionPoints.MP_Room_SC_LA_Bar],
      finish: [missionPoints.MP_VV_02]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_SD_SC_Bar],
      pickup: [missionPoints.MP_Room_SD_SC_Bar],
      finish: [missionPoints.MP_bar_SF_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_Oxnard_Bar_01
      ],
      pickup: [missionPoints.MP_SB_AT_04],
      finish: [missionPoints.MP_SZ_SS_08]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_04,
        missionPoints.MP_SR_03
      ],
      pickup: [missionPoints.MP_bar_OkSc],
      finish: [missionPoints.MP_SF_SZ_09]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BI_BR_01,
        missionPoints.MP_MD_02,
        missionPoints.MP_MT_11
      ],
      pickup: [missionPoints.MP_BR_03],
      finish: [missionPoints.MP_MT_05]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SZ_SS_09,
        missionPoints.MP_KM_03
      ],
      pickup: [missionPoints.MP_SZ_02],
      finish: [missionPoints.MP_SF_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SS_02,
        missionPoints.MP_MJ_04
      ],
      pickup: [missionPoints.MP_bar_SZ_SS],
      finish: [missionPoints.MP_LG_UK_01]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_SZ_SS_08],
      pickup: [missionPoints.MP_KM_02],
      finish: [missionPoints.MP_OV_09]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_RD,
        missionPoints.MP_bar_eu_lgt_02,
        missionPoints.MP_bar_WV_01
      ],
      pickup: [missionPoints.MP_WV_02],
      finish: [missionPoints.MP_OK_01]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_RE_05
      ],
      pickup: [],
      finish: [missionPoints.MP_MD_03]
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
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_bar_SZ_SS
      ],
      pickup: [],
      finish: [missionPoints.MP_KM_PT_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_MD_02,
        missionPoints.MP_BR_MW_01
      ],
      pickup: [missionPoints.MP_BR_MD_02],
      finish: [missionPoints.MP_BI_04]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_CF_01
      ],
      pickup: [],
      finish: [missionPoints.MP_OL_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OV_SB_03,
        missionPoints.MP_KM_LB_02
      ],
      pickup: [missionPoints.MP_AT_07],
      finish: [missionPoints.MP_SJ_GF_03]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_OV_08
      ],
      pickup: [],
      finish: [missionPoints.MP_BK_02]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_EU_03],
      pickup: [missionPoints.MP_BI_BR_01],
      finish: [missionPoints.MP_BK_MJ_02]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_SF_01],
      pickup: [missionPoints.MP_bar_SF_01],
      finish: [missionPoints.MP_Bar_SF_SZ_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_05,
        missionPoints.MP_PD_01,
        missionPoints.MP_LB_01
      ],
      pickup: [missionPoints.MP_SD_04],
      finish: [missionPoints.MP_RE_05]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SB_AT_01,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [missionPoints.MP_SS_AT_02],
      finish: [missionPoints.MP_SF_SZ_08]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_SJ_02
      ],
      pickup: [missionPoints.MP_SF_SZ_11],
      finish: [missionPoints.MP_Bar_SS]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_01,
        missionPoints.MP_SF_SJ_02,
        missionPoints.MP_SJ_01,
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_OK_02,
        missionPoints.MP_SJ_GF_03
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_sf_sj_truckstop]
    },
    groupId: "trans-tijuana",
    walkthrough: "https://www.youtube.com/watch?v=IXl-yIjaDdU"
  },
  {
    id: "Storm_Express=call_2",
    title: "Эвакуация, продолжение",
    type: "passenger",
    giver: `"Trans Tijuana"`,
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_sf_sj_truckstop],
      pickup: [missionPoints.MP_bar_sf_sj_truckstop],
      finish: [missionPoints.MP_OK_04]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=call"]
  },
  {
    id: "Storm_Express=call_3",
    title: "Пиво - клиентам!",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_EU_WV_01,
        missionPoints.MP_EU_LG_02
      ],
      pickup: [missionPoints.MP_EU_03],
      finish: [missionPoints.MP_EU_LG_01]
    },
    groupId: "trans-tijuana"
  },
  {
    id: "Storm_Express=call_4",
    parentFor: "Storm_Express=call_5",
    title: "Почтовый вызов",
    type: "other",
    giver: `"Trans Tijuana"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SR_05,
        missionPoints.MP_CF_SR_01,
        missionPoints.MP_SR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_CF_SR]
    },
    groupId: "trans-tijuana",
    blockers: ["altman_4=musor_2", "Storm_Express=call", "Storm_Express=call_2", "Storm_Express=call_3"]
  },
  {
    id: "Storm_Express=call_5",
    title: "Почтовая доставка",
    type: "parcel",
    giver: `"Trans Tijuana"`,
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_CF_SR],
      pickup: [],
      finish: [missionPoints.MP_ST_02]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=call_4"]
  },
  {
    id: "Storm_Express=armatura",
    title: "Газета и арматура",
    type: "passenger",
    giver: `Дэвид Гриффин, "Trans Tijuana"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PS_MT_01],
      pickup: [missionPoints.MP_PS_MT_01],
      finish: [missionPoints.MP_MT_03]
    },
    groupId: "trans-tijuana"
  },
  {
    id: "Storm_Express=armatura_2",
    title: "Чужая работа",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [missionPoints.MP_GF_01],
      finish: [missionPoints.MP_AT_07]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=armatura"]
  },
  {
    id: "Storm_Express=storm_1",
    title: "Больные ребра",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_lb],
      pickup: [missionPoints.MP_bar_lb],
      finish: [missionPoints.MP_OV_01]
    },
    groupId: "trans-tijuana",
    walkthrough: "https://www.youtube.com/watch?v=9NS5oc16BUA"
  },
  {
    id: "Storm_Express=storm_2",
    title: "Неисправный рефрижератор",
    type: "trailer",
    giver: `"Trans Tijuana"`,
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_BK_LB_04
      ],
      pickup: [],
      finish: [missionPoints.MP_BK_02]
    },
    groupId: "trans-tijuana",
    blockers: ["Storm_Express=storm_1"]
  },
  {
    id: "short_2_1=pigs",
    title: "Мясо для чемпиона",
    type: "trailer",
    giver: `"Shasta Festival"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_OL_01,
        missionPoints.MP_RD_BN_02,
        missionPoints.MP_RD_BN_01,
        missionPoints.MP_RD_WV_02,
        missionPoints.MP_SR_01,
        missionPoints.MP_OL_SR_01,
        missionPoints.MP_SR_03,
        missionPoints.MP_OL_SR_03,
        missionPoints.MP_Ok_Sr_02
      ],
      pickup: [missionPoints.MP_motel_RD_01],
      finish: [missionPoints.MP_office_BN_01]
    },
    groupId: "rainbow-ltd",
    notes: "Открывает цепочку от Колмена."
  },
  {
    id: "short_2_1=beer",
    title: "Пенистое пиво",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_04,
        missionPoints.MP_RD_01,
        missionPoints.MP_RD_OL_01,
        missionPoints.MP_RD_WV_01,
        missionPoints.MP_WV_06,
        missionPoints.MP_EU_WV_01,
        missionPoints.MP_RD_WV_04,
        missionPoints.MP_RD_OL_02
      ],
      pickup: [missionPoints.MP_WV_03],
      finish: [missionPoints.MP_RD_06]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=wine",
    title: "Вино из солнечного местечка",
    type: "trailer",
    giver: `"Shasta Festival"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_TM_01,
        missionPoints.MP_LA_TM_03,
        missionPoints.MP_SD_TM_02,
        missionPoints.MP_LA_TM_01,
        missionPoints.MP_VV_LA_04,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_LA_03
      ],
      pickup: [missionPoints.MP_TM_02],
      finish: [missionPoints.MP_LA_02]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=promo_mat",
    title: "Реклама в Рино",
    type: "trailer",
    giver: `"Shasta Festival"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_03,
        missionPoints.MP_RE_MD_03,
        missionPoints.MP_RE_04,
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_BN_AL_04,
        missionPoints.MP_AL_06,
        missionPoints.MP_RE_MD_02,
        missionPoints.MP_CF_RN_01,
        missionPoints.MP_ST_AL_01
      ],
      pickup: [missionPoints.MP_ST_02],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=wine", "short_2_1=pigs"]
  },
  {
    id: "short_2_1=horses",
    title: "Пони-экспресс",
    type: "trailer",
    giver: `"Shasta Festival"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PS_MT_01,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_MR_01,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_01,
        missionPoints.MP_MT_07,
        missionPoints.MP_PS_03,
        missionPoints.MP_OK_03
      ],
      pickup: [missionPoints.MP_MW_02],
      finish: [missionPoints.MP_BR_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_LB_04,
        missionPoints.MP_LB_02,
        missionPoints.MP_LA_LB_03,
        missionPoints.MP_PD_05,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LA_01,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_OV_LB_02,
        missionPoints.MP_LA_05,
        missionPoints.MP_OV_LB_01
      ],
      pickup: [missionPoints.MP_SJ_GF_01],
      finish: [missionPoints.MP_OV_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_ST_AL_01,
        missionPoints.MP_RE_04,
        missionPoints.MP_ST_01,
        missionPoints.MP_RE_03,
        missionPoints.MP_RE_MD_03,
        missionPoints.MP_RE_MD_02,
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_CF_RN_01,
        missionPoints.MP_MD_01
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_RE_ST]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=suvenir", "short_2_1=zaglushka"]]
  },
  {
    id: "short_2_1=sword",
    title: "Цветы для старины Билла, часть 2",
    type: "parcel",
    giver: `"Rainbow LTD"`,
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_RE_ST],
      pickup: [missionPoints.MP_bar_RE_ST],
      finish: [missionPoints.MP_bar_scrt04]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=svord_info_1"]
  },
  {
    id: "short_2_1=raduga_1",
    title: "Здоровая конкуренция",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_FR_01,
        missionPoints.MP_MT_12
      ],
      pickup: [missionPoints.MP_MR_01],
      finish: [missionPoints.MP_BK_02]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=beer", "short_2_1=postman_2"]
  },
  {
    id: "short_2_1=suvenir",
    title: "Цветной металл",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SC_02,
        missionPoints.MP_SD_04,
        missionPoints.MP_LA_SC_01,
        missionPoints.MP_SD_03
      ],
      pickup: [missionPoints.MP_SD_SC_Motel],
      finish: [missionPoints.MP_PD_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BN_AL_04,
        missionPoints.MP_AL_01,
        missionPoints.MP_ST_AL_01
      ],
      pickup: [],
      finish: [missionPoints.MP_Room_Alturas_Bar]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Room_Alturas_Bar],
      pickup: [missionPoints.MP_Room_Alturas_Bar],
      finish: [missionPoints.MP_RE_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SR_03,
        missionPoints.MP_CF_SR_01,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_OL_SR_01
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_scrt04]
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
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_scrt04],
      pickup: [],
      finish: [missionPoints.MP_RE_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_SJ_04,
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [missionPoints.MP_GF_03],
      finish: [missionPoints.MP_AT_01]
    },
    groupId: "rainbow-ltd",
    blockers: [["short_2_1=postman_2", "short_2_1=raduga_1"]]
  },
  {
    id: "short_2_1=zaglushka_2",
    title: `"Katapulten" снова в строю?`,
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LB_01,
        missionPoints.MP_SB_02,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LA_05
      ],
      pickup: [missionPoints.MP_OV_03],
      finish: [missionPoints.MP_SJ_GF_01]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=zaglushka"]
  },
  {
    id: "short_2_1=cards",
    title: "Красные пики, черные червы",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_motel_scrt04
      ],
      pickup: [missionPoints.MP_OK_01],
      finish: [missionPoints.MP_MT_09]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=pigs"]
  },
  {
    id: "short_2_1=nm",
    title: `"Nuclear Meltdowns"`,
    type: "passenger",
    giver: "Майкл Дэвенпорт",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_LA_01],
      pickup: [missionPoints.MP_LA_01],
      finish: [missionPoints.MP_Motel_pl]
    },
    groupId: "rainbow-ltd"
  },
  {
    id: "short_2_1=rock",
    title: "Шоу должно начинаться",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_04,
        missionPoints.MP_SB_AT_01,
        missionPoints.MP_SB_02,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_GF_04,
        missionPoints.MP_GF_01,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [missionPoints.MP_AT_02],
      finish: [missionPoints.MP_SF_02]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=sword", "short_2_1=nm"]
  },
  {
    id: "short_2_1=raduga_3",
    title: "Особо выгодный контракт",
    type: "trailer",
    giver: `"Rainbow LTD"."Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_OK_03,
        missionPoints.MP_SF_01,
        missionPoints.MP_SF_SJ_02
      ],
      pickup: [missionPoints.MP_OK_01],
      finish: [missionPoints.MP_CF_01]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock"]
  },
  {
    id: "short_2_1=rock_2",
    title: "На столицу!",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_UK_03,
        missionPoints.MP_OK_01,
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_SF_SJ_04,
        missionPoints.MP_OK_04
      ],
      pickup: [missionPoints.MP_SF_02],
      finish: [missionPoints.MP_office_scrt_05]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock"]
  },
  {
    id: "short_2_1=rock_3",
    title: "Концерт в Мантике",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_CF_03,
        missionPoints.MP_OL_SR_01,
        missionPoints.MP_OL_01,
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_SR_03
      ],
      pickup: [missionPoints.MP_office_scrt_05],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_2"]
  },
  {
    id: "short_2_1=rock_4",
    title: "Транс-ядерное Фресно",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MW_01,
        missionPoints.MP_OK_04,
        missionPoints.MP_OK_03,
        missionPoints.MP_PS_06,
        missionPoints.MP_MR_02
      ],
      pickup: [missionPoints.MP_MT_05],
      finish: [missionPoints.MP_Office_FR_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Office_FR_01,
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_FR_04,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_FR_KM_02,
        missionPoints.MP_BK_FR_02
      ],
      pickup: [missionPoints.MP_Office_FR_01],
      finish: [missionPoints.MP_Office_BK_01]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_4"]
  },
  {
    id: "short_2_1=rock_6",
    title: "Палмдейл Meltdown",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_FR_01,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_BK_LB_04,
        missionPoints.MP_KM_LB_01,
        missionPoints.MP_BK_MJ_01
      ],
      pickup: [missionPoints.MP_Office_BK_01],
      finish: [missionPoints.MP_PD_08]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_5"]
  },
  {
    id: "short_2_1=rock_7",
    title: "Финишная прямая",
    type: "trailer",
    giver: `"Rainbow LTD"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_MJ_04,
        missionPoints.MP_LA_LB_03,
        missionPoints.MP_LA_LB_02
      ],
      pickup: [missionPoints.MP_PD_08],
      finish: [missionPoints.MP_LA_06]
    },
    groupId: "rainbow-ltd",
    blockers: ["short_2_1=rock_6"]
  },
  {
    id: "short_market=market_start",
    title: "Спасенный свет",
    type: "trailer",
    giver: "Джозеф Фернандез",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_RE_ST_01,
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_MD_01,
        missionPoints.MP_SR_05,
        missionPoints.MP_SR_01,
        missionPoints.MP_OL_SR_03,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_Ok_Sr_01
      ],
      pickup: [missionPoints.MP_CF_04],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "reno-electronics",
    notes: "Открывает цепочку от Фернандеза."
  },
  {
    id: "short_market=market_holod",
    title: "Проверка связи",
    type: "trailer",
    giver: "Джозеф Фернандез",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MD_04,
        missionPoints.MP_BR_MW_03,
        missionPoints.MP_BI_BR_01
      ],
      pickup: [missionPoints.MP_BR_03],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_start"]
  },
  {
    id: "short_market=market_slots",
    title: "Детские игры",
    type: "trailer",
    giver: "Джозеф Фернандез",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_MW_02,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_MR_02,
        missionPoints.MP_PS_01,
        missionPoints.MP_OK_03
      ],
      pickup: [missionPoints.MP_MT_07],
      finish: [missionPoints.MP_RE_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_OK_03,
        missionPoints.MP_OK_04,
        missionPoints.MP_SF_SJ_02,
        missionPoints.MP_SF_SJ_01,
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_03
      ],
      pickup: [missionPoints.MP_OK_01],
      finish: [missionPoints.MP_RE_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_02],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_BN_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BR_MW_03,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_BI_BR_01,
        missionPoints.MP_BI_01,
        missionPoints.MP_RE_MD_03,
        missionPoints.MP_RE_05,
        missionPoints.MP_RE_06
      ],
      pickup: [missionPoints.MP_MD_03],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "reno-electronics",
    blockers: ["short_market=market_TV"]
  },
  {
    id: "short_market=market_food",
    title: "Пищевые отходы",
    type: "trailer",
    giver: "Джозеф Фернандез",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_02],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_BI_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_BN_01,
        missionPoints.MP_RD_WV_02,
        missionPoints.MP_OL_SR_02,
        missionPoints.MP_OL_04,
        missionPoints.MP_RD_WV_01
      ],
      pickup: [missionPoints.MP_RD_05],
      finish: [missionPoints.MP_RE_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_MJ_LP_01,
        missionPoints.MP_MJ_04,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_LB_01,
        missionPoints.MP_LA_05,
        missionPoints.MP_OV_LB_03,
        missionPoints.MP_SB_AT_01
      ],
      pickup: [missionPoints.MP_PD_03],
      finish: [missionPoints.MP_RE_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RE_02],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_BR_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SJ_01,
        missionPoints.MP_SJ_03,
        missionPoints.MP_SF_SJ_04
      ],
      pickup: [missionPoints.MP_SJ_03],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "glamour-boutiques",
    notes: "Первое задание для Бутиков Гламур."
  },
  {
    id: "qDineev=qTransport14",
    title: "Деревянные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_WV_03,
        missionPoints.MP_WV_06,
        missionPoints.MP_RD_WV_01
      ],
      pickup: [missionPoints.MP_WV_03],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport13"]
  },
  {
    id: "qDineev=qTransport16",
    title: "Косметика",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_02,
        missionPoints.MP_LA_05,
        missionPoints.MP_LA_SC_02,
        missionPoints.MP_LA_06
      ],
      pickup: [missionPoints.MP_LA_02],
      finish: [missionPoints.MP_SD_05]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport14"]
  },
  {
    id: "qDineev=qTransport15",
    title: "Кожаные аксессуары",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_03,
        missionPoints.MP_KM_01
      ],
      pickup: [missionPoints.MP_KM_02],
      finish: [missionPoints.MP_RE_02]
    },
    groupId: "glamour-boutiques",
    blockers: ["qDineev=qTransport14"]
  },
  {
    id: "qDineev=qTransport18",
    title: "Изысканная соль для ванн",
    type: "trailer",
    giver: "Лаура Роуз, Бутики Гламур",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_01,
        missionPoints.MP_MJ_03
      ],
      pickup: [missionPoints.MP_MJ_02],
      finish: [missionPoints.MP_RE_02]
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
    offer: "roadside",
    locations: {
      offer: [
        missionPoints.MP_OV_10
      ],
      pickup: [],
      finish: [missionPoints.MP_Motel_OV_SB_01]
    },
    groupId: "trixy",
    notes: "Открывает цепочку заданий от Трикси."
  },
  {
    id: "qDineev=qTrixy2",
    title: "Покатушки с Трикси",
    type: "passenger",
    giver: "Трикси",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Bar_SB_01],
      pickup: [],
      finish: [missionPoints.MP_bar_sf_sj_truckstop]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy1"]
  },
  {
    id: "qDineev=qTrixy2a",
    title: "Пакет для Лэвиса",
    type: "parcel",
    giver: "Джеймс Райт",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_sf_sj_truckstop],
      pickup: [missionPoints.MP_bar_sf_sj_truckstop],
      finish: [missionPoints.MP_CF_03]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy2"]
  },
  {
    id: "qDineev=qTrixy3",
    title: "Опять Трикси",
    type: "passenger",
    giver: "Трикси",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_UK_02,
        missionPoints.MP_SF_03
      ],
      pickup: [missionPoints.MP_SF_UK_03],
      finish: [missionPoints.MP_GF_AT_02]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy2"],
    flags: {
      shortOfferTimer: true
    },
    notes: "На то, чтобы подобрать Трикси, времени даётся очень мало. Однако кататься она готова более 180 мин."
  },
  {
    id: "qDineev=qTrixy4",
    title: "Скотовоз",
    type: "trailer",
    giver: "Трикси",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_UK_02,
        missionPoints.MP_SF_04,
        missionPoints.MP_SD_06,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_SD_TM_02
      ],
      pickup: [missionPoints.MP_SD_TM_01],
      finish: [missionPoints.MP_AL_03]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy3"],
    notes: "Крайне выгодное задание. После сдачи появляются: газета в нескольких барах и сообщение по СВ-радио."
  },
  {
    id: "qDineev=qTrixy5",
    title: "Встреча с Трикси",
    type: "passenger",
    giver: "Трикси",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_MR_02,
        missionPoints.MP_MR_MT_01
      ],
      pickup: [missionPoints.MP_bar_Mr_Fr],
      finish: [missionPoints.MP_Bar_Atsc]
    },
    groupId: "trixy",
    blockers: ["qDineev=qTrixy4"]
  },
  {
    id: "qDineev=qTrixy6",
    title: `"Просто посылка"`,
    type: "parcel",
    giver: "Трикси",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LB_01,
        missionPoints.MP_LB_02,
        missionPoints.MP_bar_lb
      ],
      pickup: [missionPoints.MP_bar_lb],
      finish: [missionPoints.MP_RE_MD_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Bar_Ptrs_Mn,
        missionPoints.MP_PS_03,
        missionPoints.MP_MT_12,
        missionPoints.MP_OK_03,
        missionPoints.MP_KM_PT_01
      ],
      pickup: [missionPoints.MP_Bar_Ptrs_Mn],
      finish: [missionPoints.MP_RE_MD_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_04,
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_KM_02,
        missionPoints.MP_SJ_01,
        missionPoints.MP_SJ_03
      ],
      pickup: [missionPoints.MP_GF_02],
      finish: [missionPoints.MP_SF_SJ_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_03,
        missionPoints.MP_MT_01,
        missionPoints.MP_KM_PT_02,
        missionPoints.MP_MR_MT_01
      ],
      pickup: [missionPoints.MP_PS_MT_02],
      finish: [missionPoints.MP_SF_SJ_01]
    },
    groupId: "south-sf-airport",
    walkthrough: "https://www.youtube.com/watch?v=ONIHWzTV7eM"
  },
  {
    id: "short_aeroport=aero_meteo",
    title: "Дорогой металлолом",
    type: "trailer",
    giver: `"SF South Airport"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [missionPoints.MP_SF_SJ_01],
      finish: [missionPoints.MP_CF_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PS_01,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_MT_02,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_FR_05,
        missionPoints.MP_OK_03,
        missionPoints.MP_BK_FR_02,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_MT_SR_02
      ],
      pickup: [missionPoints.MP_Mc_Fr_02],
      finish: [missionPoints.MP_SF_SJ_01]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_beisbol"]
  },
  {
    id: "short_aeroport=aero_radio",
    title: "Под списание",
    type: "trailer",
    giver: `"SF South Airport"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [missionPoints.MP_SF_SJ_01],
      finish: [missionPoints.MP_OK_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_03,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_01,
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_OL_SR_03
      ],
      pickup: [missionPoints.MP_OK_02],
      finish: [missionPoints.MP_SF_SJ_01]
    },
    groupId: "south-sf-airport",
    blockers: ["short_port=musor_4", ["short_aeroport=aero_meteo", "short_aeroport=aero_radio"]]
  },
  {
    id: "short_aeroport=aero_util",
    title: "Запрещенные предметы",
    type: "trailer",
    giver: `"SF South Airport"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [missionPoints.MP_SF_SJ_01],
      finish: [missionPoints.MP_MT_11]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_ST_AL_01,
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_RE_06,
        missionPoints.MP_CF_SR_02,
        missionPoints.MP_BR_MW_01,
        missionPoints.MP_BR_MW_02,
        missionPoints.MP_BR_01
      ],
      pickup: [missionPoints.MP_MD_03],
      finish: [missionPoints.MP_SF_SJ_01]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_stanok"]
  },
  {
    id: "short_aeroport=aero_bagaj",
    title: "Потерявшийся багаж",
    type: "trailer",
    giver: `"SF South Airport"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SF_SJ_01],
      pickup: [missionPoints.MP_SF_SJ_01],
      finish: [missionPoints.MP_SR_01]
    },
    groupId: "south-sf-airport",
    blockers: ["short_aeroport=aero_scaner"]
  },
  {
    id: "short_aeroport=aero_fuel",
    title: "Редкое топливо",
    type: "trailer",
    giver: `"SF South Airport"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_MJ_02,
        missionPoints.MP_BK_06,
        missionPoints.MP_BK_03,
        missionPoints.MP_MJ_LP_03,
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_PD_09,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_BK_LB_03,
        missionPoints.MP_LA_LB_04
      ],
      pickup: [missionPoints.MP_MJ_02],
      finish: [missionPoints.MP_SF_SJ_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_PS_01,
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_UK_02,
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_OL_SR_02,
        missionPoints.MP_MT_01,
        missionPoints.MP_CF_SR_02,
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_OK_03
      ],
      pickup: [],
      finish: [missionPoints.MP_OK_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OK_01],
      pickup: [],
      finish: [missionPoints.MP_MT_06]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_lift"]
  },
  {
    id: "short_ufo=ufo_animal",
    title: "УФО-овцы",
    type: "trailer",
    giver: `"Маджестик-13"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_BK_FR_02,
        missionPoints.MP_FR_01,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_MT_12,
        missionPoints.MP_FR_KM_02
      ],
      pickup: [missionPoints.MP_Mc_Fr_02],
      finish: [missionPoints.MP_MT_06]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_CF_RN_01,
        missionPoints.MP_MD_04,
        missionPoints.MP_ST_AL_02,
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_RE_ST_02
      ],
      pickup: [missionPoints.MP_RE_MD_01],
      finish: [missionPoints.MP_MT_06]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PD_09,
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_MJ_LP_04,
        missionPoints.MP_BK_07,
        missionPoints.MP_LA_LB_02
      ],
      pickup: [missionPoints.MP_MJ_02],
      finish: [missionPoints.MP_MT_06]
    },
    groupId: "majestic-13",
    blockers: [["short_ufo=ufo_eqip", "short_ufo=ufo_rosuel"]]
  },
  {
    id: "short_ufo=ufo_lab",
    title: "Мобильная лаборатория",
    type: "trailer",
    giver: `"Маджестик-13"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MT_06],
      pickup: [missionPoints.MP_MT_06],
      finish: [missionPoints.MP_RD_BN_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_SF_SJ_01,
        missionPoints.MP_GF_04,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_KM_AT_02
      ],
      pickup: [missionPoints.MP_SJ_02],
      finish: [missionPoints.MP_MT_06]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_ST_AL_01,
        missionPoints.MP_BN_AL_02,
        missionPoints.MP_BN_AL_04,
        missionPoints.MP_ST_01,
        missionPoints.MP_RE_ST_01,
        missionPoints.MP_BN_AL_01
      ],
      pickup: [missionPoints.MP_AL_07],
      finish: [missionPoints.MP_MT_06]
    },
    groupId: "majestic-13",
    blockers: [["short_ufo=ufo_eqip", "short_ufo=ufo_disk"]]
  },
  {
    id: "short_ufo=ufo_shar",
    title: "Шпионский шар",
    type: "trailer",
    giver: `"Маджестик-13"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MT_06],
      pickup: [missionPoints.MP_MT_06],
      finish: [missionPoints.MP_BR_MW_01]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_art"]
  },
  {
    id: "short_ufo=ufo_list",
    title: "Список Шелдона",
    type: "trailer",
    giver: `"Маджестик-13"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_07,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_KM_02,
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_MR_02,
        missionPoints.MP_BK_LB_02
      ],
      pickup: [missionPoints.MP_FR_03],
      finish: [missionPoints.MP_MT_06]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_04,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_FR_01,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_OK_01,
        missionPoints.MP_KM_AT_02
      ],
      pickup: [missionPoints.MP_PS_04],
      finish: [missionPoints.MP_MT_06]
    },
    groupId: "majestic-13",
    blockers: ["short_ufo=ufo_list"]
  },
  {
    id: `short_ufo=ufo_ot"ezd`,
    title: "УФО-эвакуация",
    type: "trailer",
    giver: "Маджестик-13",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MT_06],
      pickup: [missionPoints.MP_MT_06],
      finish: [missionPoints.MP_BS_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_WV_04,
        missionPoints.MP_EU_WV_01,
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_OK_01,
        missionPoints.MP_CF_SR_02,
        missionPoints.MP_OL_SR_01,
        missionPoints.MP_RD_BN_01,
        missionPoints.MP_BN_AL_01,
        missionPoints.MP_MT_SR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_RD_05]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_05],
      pickup: [missionPoints.MP_RD_05],
      finish: [missionPoints.MP_BI_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_FR_02,
        missionPoints.MP_BK_FR_02,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_BR_MW_03,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_OK_03,
        missionPoints.MP_PS_02,
        missionPoints.MP_OK_04
      ],
      pickup: [missionPoints.MP_MR_01],
      finish: [missionPoints.MP_RD_05]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_05],
      pickup: [missionPoints.MP_RD_05],
      finish: [missionPoints.MP_OK_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MW_01,
        missionPoints.MP_BR_MW_03,
        missionPoints.MP_OK_04,
        missionPoints.MP_OK_03,
        missionPoints.MP_PS_01,
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_KM_PT_01,
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_MT_SR_02
      ],
      pickup: [missionPoints.MP_MT_07],
      finish: [missionPoints.MP_BS_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_02,
        missionPoints.MP_SF_03,
        missionPoints.MP_OK_01,
        missionPoints.MP_OK_04,
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_SJ_02,
        missionPoints.MP_SF_AA_01
      ],
      pickup: [missionPoints.MP_SF_SJ_04],
      finish: [missionPoints.MP_RD_05]
    },
    groupId: "ca-daylight",
    blockers: [["short_video=video_clip", "short_video=video_retrans"]]
  },
  {
    id: "short_video=video_beisboll",
    title: "Калифорнийский бейсбол",
    type: "trailer",
    giver: `"CA daylight"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_05],
      pickup: [missionPoints.MP_RD_05],
      finish: [missionPoints.MP_FR_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_LB_02,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_SB_01,
        missionPoints.MP_KM_02,
        missionPoints.MP_BK_LB_03
      ],
      pickup: [missionPoints.MP_AT_02],
      finish: [missionPoints.MP_BK_MJ_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_EU_WV_01,
        missionPoints.MP_RD_WV_03,
        missionPoints.MP_LG_UK_01,
        missionPoints.MP_LG_02,
        missionPoints.MP_UK_04
      ],
      pickup: [missionPoints.MP_EU_03],
      finish: [missionPoints.MP_RD_05]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SB_AT_03,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_OV_LB_01,
        missionPoints.MP_LB_01,
        missionPoints.MP_OV_11,
        missionPoints.MP_LA_01,
        missionPoints.MP_OV_SB_02
      ],
      pickup: [missionPoints.MP_OV_SB_03],
      finish: [missionPoints.MP_RD_05]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_RD_05],
      pickup: [missionPoints.MP_RD_05],
      finish: [missionPoints.MP_BN_01]
    },
    groupId: "ca-daylight",
    blockers: ["short_video=video_clip"]
  },
  {
    id: "short_casino=casino_bandit",
    title: "Однорукий бандит",
    type: "trailer",
    giver: `"New El Rancho"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_06,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_LA_02,
        missionPoints.MP_LA_03,
        missionPoints.MP_LA_SC_02
      ],
      pickup: [missionPoints.MP_SC_02],
      finish: [missionPoints.MP_SD_05]
    },
    groupId: "new-el-rancho",
    notes: "Открывает цепочку заданий от Казино.",
    walkthrough: "https://www.youtube.com/watch?v=N7Q7YFddVyg"
  },
  {
    id: "short_casino=casino_box",
    title: "Чемпион мира",
    type: "trailer",
    giver: `"New El Rancho"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_03,
        missionPoints.MP_LA_01,
        missionPoints.MP_OV_11,
        missionPoints.MP_LA_TM_01,
        missionPoints.MP_LA_SC_02
      ],
      pickup: [missionPoints.MP_LA_05],
      finish: [missionPoints.MP_SD_05]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OV_11,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_LB_01,
        missionPoints.MP_LA_01,
        missionPoints.MP_SB_02
      ],
      pickup: [missionPoints.MP_OV_05],
      finish: [missionPoints.MP_SD_03]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SD_03],
      pickup: [missionPoints.MP_SD_03],
      finish: [missionPoints.MP_TM_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_LB_01,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_MJ_02,
        missionPoints.MP_OV_LB_03,
        missionPoints.MP_MJ_BS_01
      ],
      pickup: [missionPoints.MP_PD_02],
      finish: [missionPoints.MP_SD_05]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_bar", "short_casino=casino_ruletka_2"]]
  },
  {
    id: "short_casino=casino_generator",
    title: "Аварийное освещение",
    type: "trailer",
    giver: `"New El Rancho"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BS_VV_01,
        missionPoints.MP_BS_VV_02,
        missionPoints.MP_LA_03,
        missionPoints.MP_LA_05,
        missionPoints.MP_TM_02,
        missionPoints.MP_TM_01
      ],
      pickup: [missionPoints.MP_VV_LA_03],
      finish: [missionPoints.MP_SD_05]
    },
    groupId: "new-el-rancho",
    blockers: [["short_casino=casino_vip", "short_casino=casino_hotel"]]
  },
  {
    id: "short_casino=casino_seif",
    title: `Сейф для "New El Rancho"`,
    type: "trailer",
    giver: `"New El Rancho"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_02,
        missionPoints.MP_PD_09,
        missionPoints.MP_PD_05,
        missionPoints.MP_BK_07,
        missionPoints.MP_MJ_LP_04,
        missionPoints.MP_MJ_BS_01
      ],
      pickup: [missionPoints.MP_MJ_01],
      finish: [missionPoints.MP_SD_05]
    },
    groupId: "new-el-rancho",
    blockers: ["short_casino=casino_generator"]
  },
  {
    id: "short_casino=casino_bar",
    title: "Вино для казино",
    type: "trailer",
    giver: `"New El Rancho"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_VV_LA_01,
        missionPoints.MP_LA_04,
        missionPoints.MP_LA_SC_02,
        missionPoints.MP_VV_LA_03,
        missionPoints.MP_LA_SC_01
      ],
      pickup: [missionPoints.MP_TM_01],
      finish: [missionPoints.MP_SD_05]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_LB_01,
        missionPoints.MP_BK_LB_01,
        missionPoints.MP_OV_LB_01,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LA_05,
        missionPoints.MP_PD_02,
        missionPoints.MP_OV_11
      ],
      pickup: [missionPoints.MP_LB_02],
      finish: [missionPoints.MP_SD_05]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SD_03],
      pickup: [missionPoints.MP_SD_03],
      finish: [missionPoints.MP_SD_TM_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_PS_02,
        missionPoints.MP_PS_MT_02,
        missionPoints.MP_PS_04,
        missionPoints.MP_KM_PT_01
      ],
      pickup: [],
      finish: [missionPoints.MP_PS_01]
    },
    groupId: "mitchells-apple",
    blockers: ["dnm=hitchhicker5"],
    notes: `Необходимо прочитать объявление "Mitchel's Apple ищет водителя".`
  },
  {
    id: "short_1=frukt_2",
    title: "Дыни Митчела",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PS_01],
      pickup: [],
      finish: [missionPoints.MP_motel_Ok_01]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt"]
  },
  {
    id: "short_1=appricot_1",
    title: "Силиконовые абрикосы",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MT_02,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_MT_07,
        missionPoints.MP_MR_01
      ],
      pickup: [missionPoints.MP_PS_01],
      finish: [missionPoints.MP_SJ_01]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt_2"]
  },
  {
    id: "short_1=navoz_1",
    title: "Срочная доставка удобрений",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_FR_02,
        missionPoints.MP_BK_FR_04,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_FR_KM_02,
        missionPoints.MP_KM_03,
        missionPoints.MP_KM_01,
        missionPoints.MP_KM_LB_01,
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_FR_03
      ],
      pickup: [missionPoints.MP_FR_KM_04],
      finish: [missionPoints.MP_PS_01]
    },
    groupId: "mitchells-apple",
    blockers: ["short_1=frukt_2"]
  },
  {
    id: "short_1=appls_1",
    title: "Яблочный Кевин",
    type: "trailer",
    giver: `"Mitchell's Apple"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_MD_04,
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_RE_04,
        missionPoints.MP_CF_RN_01,
        missionPoints.MP_RE_02,
        missionPoints.MP_MD_01,
        missionPoints.MP_BR_MD_01,
        missionPoints.MP_RE_ST_01
      ],
      pickup: [missionPoints.MP_RE_MD_02],
      finish: [missionPoints.MP_MD_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_05,
        missionPoints.MP_SD_04,
        missionPoints.MP_SD_07,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_SD_TM_02,
        missionPoints.MP_SD_SC_01,
        missionPoints.MP_SD_SC_02,
        missionPoints.MP_SC_02
      ],
      pickup: [missionPoints.MP_SD_01],
      finish: [missionPoints.MP_PS_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_PT_03,
        missionPoints.MP_PS_MT_01,
        missionPoints.MP_PS_01,
        missionPoints.MP_KM_PT_02,
        missionPoints.MP_KM_PT_04
      ],
      pickup: [missionPoints.MP_PS_01],
      finish: [missionPoints.MP_Bar_Ptrs_Mn_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PS_01],
      pickup: [],
      finish: [missionPoints.MP_MR_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_04,
        missionPoints.MP_OK_02,
        missionPoints.MP_OK_03,
        missionPoints.MP_SF_SJ_02,
        missionPoints.MP_SF_SJ_01,
        missionPoints.MP_SF_02,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_Ok_Sr_01,
        missionPoints.MP_MT_SR_02
      ],
      pickup: [],
      finish: [missionPoints.MP_Bar_Ptrs_Mn_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_PS_01],
      pickup: [],
      finish: [missionPoints.MP_MT_10]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MR_01,
        missionPoints.MP_Mc_Fr_01,
        missionPoints.MP_FR_03,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_FR_KM_02,
        missionPoints.MP_BK_FR_01,
        missionPoints.MP_KM_LB_02,
        missionPoints.MP_BK_MJ_02,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_MJ_LP_03
      ],
      pickup: [missionPoints.MP_MT_10],
      finish: [missionPoints.MP_PS_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OK_03,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_01,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_KM_PT_02
      ],
      pickup: [missionPoints.MP_PS_01],
      finish: [missionPoints.MP_MT_10]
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
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_bar_Ok_01,
        missionPoints.MP_Bar_Gf_Atsc,
        missionPoints.MP_bar_sf_sj_truckstop,
        missionPoints.MP_Bar_SF_UK_01,
        missionPoints.MP_bar_UK_01,
        missionPoints.MP_Room_Alturas_Bar,
        missionPoints.MP_bar_ST_AL_01,
        missionPoints.MP_bar_RE_ST,
        missionPoints.MP_bar_BN_AL_01,
        missionPoints.MP_bar_CF_SR,
        missionPoints.MP_bar_RD,
        missionPoints.MP_bar_RE_MD,
        missionPoints.MP_bar_scrt04,
        missionPoints.MP_bar_OL,
        missionPoints.MP_bar_BR_MD_01,
        missionPoints.MP_bar_MT_MW_01,
        missionPoints.MP_bar_OkSc,
        missionPoints.MP_bar_BI_BR_01,
        missionPoints.MP_bar_WV_01,
        missionPoints.MP_bar_eu_wv03,
        missionPoints.MP_bar_eu_lgt_02,
        missionPoints.MP_bar_Mr_Fr,
        missionPoints.MP_Room_Bakersfield_Bar,
        missionPoints.MP_bar_LP_BI_01,
        missionPoints.MP_bar_MJ_LP_01,
        missionPoints.MP_bar_MJ_01,
        missionPoints.MP_bar_MJ_BS_01,
        missionPoints.MP_bar_BS_01,
        missionPoints.MP_bar_VV_LA_01,
        missionPoints.MP_bar_LA_TM_01,
        missionPoints.MP_Room_sd_tem_02_bar,
        missionPoints.MP_Room_SD_SC_Bar,
        missionPoints.MP_Bar_LA_LB_01,
        missionPoints.MP_Bar_pl,
        missionPoints.MP_Oxnard_Bar_01,
        missionPoints.MP_Bar_OV_SB_01,
        missionPoints.MP_Room_Bakersfield_Bar02,
        missionPoints.MP_Bar_BK_LB_01,
        missionPoints.MP_Bar_SB_01,
        missionPoints.MP_Room_SB_Atsc_Bar,
        missionPoints.MP_Room_Ktlm_Atsc_Bar,
        missionPoints.MP_Bar_Atsc,
        missionPoints.MP_Bar_Ptrs_Mn_02,
        missionPoints.MP_bar_sj_gf_01
      ],
      pickup: [missionPoints.MP_SF_SJ_03],
      finish: [missionPoints.MP_OK_02]
    },
    groupId: "oakland-port",
    blockers: ["altman_4=ko_ko"]
  },
  {
    id: "short_port=musor_5",
    title: "Бетон для Посейдона",
    type: "trailer",
    giver: `"Poseidon oil inc"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_MW_02,
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_MR_02,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_OK_03,
        missionPoints.MP_PS_02
      ],
      pickup: [missionPoints.MP_MT_11],
      finish: [missionPoints.MP_OK_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_TM_02,
        missionPoints.MP_LA_TM_03,
        missionPoints.MP_VV_LA_05,
        missionPoints.MP_LA_TM_01,
        missionPoints.MP_SD_TM_01
      ],
      pickup: [missionPoints.MP_TM_01],
      finish: [missionPoints.MP_OK_02]
    },
    groupId: "oakland-port",
    blockers: ["short_port=musor_4"]
  },
  {
    id: "short_port=port_oil",
    title: "Морская нефть",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OK_02],
      pickup: [],
      finish: [missionPoints.MP_gas_sj_02]
    },
    groupId: "oakland-port",
    blockers: ["short_port=wine_2"]
  },
  {
    id: "short_port=port_motor",
    title: "Портовые краны",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_CF_SR_02,
        missionPoints.MP_OL_SR_02,
        missionPoints.MP_OL_SR_01,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MT_SR_02
      ],
      pickup: [missionPoints.MP_SR_02],
      finish: [missionPoints.MP_OK_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RD_WV_04,
        missionPoints.MP_RD_BN_01,
        missionPoints.MP_OL_04,
        missionPoints.MP_BN_01
      ],
      pickup: [missionPoints.MP_RD_06],
      finish: [missionPoints.MP_OK_01]
    },
    groupId: "oakland-port",
    blockers: [["short_port=port_coal", "short_port=port_motor"]]
  },
  {
    id: "short_port=port_comp",
    title: "Доставка компьютеров",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OK_01],
      pickup: [],
      finish: [missionPoints.MP_SF_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_03,
        missionPoints.MP_OK_04,
        missionPoints.MP_OK_03,
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_PS_02,
        missionPoints.MP_MT_07
      ],
      pickup: [],
      finish: [missionPoints.MP_OK_01]
    },
    groupId: "oakland-port",
    blockers: ["short_port=port_comp"]
  },
  {
    id: "short_port=avto_2",
    title: "Вечное топливо, продолжение",
    type: "trailer",
    giver: `"Nippon Hydro Ltd."`,
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OK_01],
      pickup: [],
      finish: [missionPoints.MP_gs_LA_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_ST_02,
        missionPoints.MP_CF_RN_01,
        missionPoints.MP_RE_MD_02,
        missionPoints.MP_RE_MD_01
      ],
      pickup: [],
      finish: [missionPoints.MP_RE_02]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_RE_02],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_OK_01]
    },
    groupId: "oakland-port",
    blockers: ["short_port=truba"]
  },
  {
    id: "short_port=port_coal",
    title: "Уголь",
    type: "trailer",
    giver: "Джеффри Дэвис, Порт Окленда",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_OK_01],
      pickup: [],
      finish: [missionPoints.MP_MT_11]
    },
    groupId: "oakland-port",
    blockers: ["short_port=truba_2"]
  },
  {
    id: "altman_4=krok",
    title: "Крокодил из Рединга",
    type: "other",
    giver: `"Redding's Builders"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OL_02,
        missionPoints.MP_RD_BN_02,
        missionPoints.MP_RD_WV_01
      ],
      pickup: [],
      finish: [missionPoints.MP_RD_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_MD_03,
        missionPoints.MP_RE_05
      ],
      pickup: [missionPoints.MP_RE_02],
      finish: [missionPoints.MP_RD_05]
    },
    groupId: "reddings-builders"
  },
  {
    id: "qDineev=qTransport8",
    title: "Бревна для строителей",
    type: "trailer",
    giver: `"Redding's Builders"`,
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_WV_06
      ],
      pickup: [missionPoints.MP_WV_05],
      finish: [missionPoints.MP_RD_05]
    },
    groupId: "reddings-builders",
    notes: "Исключение! При выезде с базы Уивервилла звонок приходит даже если вы с грузом."
  },
  {
    id: "altman_4=most",
    title: "Бульдозер едет в Реддинг",
    type: "trailer",
    giver: `"Redding's Builders"`,
    offer: "bar",
    locations: {
      offer: [
        missionPoints.MP_SR_05,
        missionPoints.MP_bar_RD
      ],
      pickup: [missionPoints.MP_SR_05],
      finish: [missionPoints.MP_RD_05]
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
    offer: "newspaper",
    locations: {
      offer: [
        missionPoints.MP_bar_RD,
        missionPoints.MP_bar_WV_01,
        missionPoints.MP_bar_OL,
        missionPoints.MP_bar_CF_SR,
        missionPoints.MP_bar_eu_wv03,
        missionPoints.MP_bar_RD
      ],
      pickup: [missionPoints.MP_RD_06],
      finish: [missionPoints.MP_CF_03]
    },
    groupId: "reddings-builders"
  },
  {
    id: "short_avtoservis=avto_shina",
    title: "Большие колеса",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_RE_ST_01,
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_MD_01,
        missionPoints.MP_SR_01,
        missionPoints.MP_SR_05,
        missionPoints.MP_SR_03
      ],
      pickup: [missionPoints.MP_CF_01],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: ["altman_4=bus"],
    notes: "Открывает цепочку заданий от Ловкого Чарли.",
    walkthrough: "https://www.youtube.com/watch?v=NnYQuobWSYc"
  },
  {
    id: "short_avtoservis=avto_lift",
    title: "Подъемник для Ловкого Чарли",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_UK_03,
        missionPoints.MP_SF_UK_02,
        missionPoints.MP_OK_01,
        missionPoints.MP_OK_04,
        missionPoints.MP_SF_SJ_04,
        missionPoints.MP_SF_SJ_03,
        missionPoints.MP_OK_03
      ],
      pickup: [missionPoints.MP_SF_04],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: ["short_avtoservis=avto_shina"],
    walkthrough: "https://www.youtube.com/watch?v=DmzMo4hocQQ"
  },
  {
    id: "short_avtoservis=avto_jeep",
    title: "R'n'B Джип",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_01,
        missionPoints.MP_OV_SB_03,
        missionPoints.MP_OV_SB_02,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LB_01,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_LA_05,
        missionPoints.MP_BK_LB_03
      ],
      pickup: [missionPoints.MP_OV_07],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: [["short_avtoservis=avto_lift", "short_avtoservis=avto_vint"]],
    walkthrough: "https://www.youtube.com/watch?v=rfMYvXOQuYs"
  },
  {
    id: "short_avtoservis=avto_baggy",
    parentFor: "short_avtoservis=avto_retro",
    title: "Бигфут",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_MD_01,
        missionPoints.MP_RE_MD_02,
        missionPoints.MP_RE_ST_02,
        missionPoints.MP_RE_ST_01,
        missionPoints.MP_CF_SR_01
      ],
      pickup: [missionPoints.MP_RE_06],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: [["short_avtoservis=avto_uaguar", "short_avtoservis=avto_jeep"]]
  },
  {
    id: "short_avtoservis=avto_retro",
    title: "Ретро-кабриолет",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MT_05],
      pickup: [missionPoints.MP_MT_05],
      finish: [missionPoints.MP_OV_SB_03]
    },
    groupId: "manteca-auto-repair",
    blockers: ["short_avtoservis=avto_baggy"],
    walkthrough: "https://www.youtube.com/watch?v=VkuvwtrHPpc"
  },
  {
    id: "short_avtoservis=avto_bolid",
    title: "Формула Раз",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_FR_02,
        missionPoints.MP_BK_MJ_02,
        missionPoints.MP_MJ_03,
        missionPoints.MP_BK_LB_04,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_KM_02,
        missionPoints.MP_KM_LB_01
      ],
      pickup: [missionPoints.MP_BK_02],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: [["short_avtoservis=avto_retro", "short_avtoservis=avto_jeep"]],
    walkthrough: "https://www.youtube.com/watch?v=aCDFlU3naIM"
  },
  {
    id: "short_avtoservis=avto_vint",
    parentFor: "short_avtoservis=avto_uaguar",
    title: "Винтовая тяга",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_Ok_Sr_02,
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_UK_03,
        missionPoints.MP_SF_SJ_02,
        missionPoints.MP_SF_SJ_01,
        missionPoints.MP_OK_03
      ],
      pickup: [missionPoints.MP_OK_02],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: ["short_avtoservis=avto_lift"],
    walkthrough: "https://www.youtube.com/watch?v=wWg-rIzvG0M"
  },
  {
    id: "short_avtoservis=avto_uaguar",
    title: `Призовой "Ягуар"`,
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_MT_05],
      pickup: [missionPoints.MP_MT_05],
      finish: [missionPoints.MP_office_RE_01]
    },
    groupId: "manteca-auto-repair",
    blockers: ["short_avtoservis=avto_vint"]
  },
  {
    id: "short_avtoservis=avto_plazma",
    title: "Рекламная плазма",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_SB_AT_01,
        missionPoints.MP_GF_04
      ],
      pickup: [missionPoints.MP_AT_01],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: [["short_avtoservis=avto_bolid", "short_avtoservis=avto_baggy"]],
    walkthrough: "https://www.youtube.com/watch?v=o7fTbo-j1SY"
  },
  {
    id: "short_avtoservis=avto_bmp",
    title: "Бронированная Рэп-Машина",
    type: "trailer",
    giver: "Ловкий Чарли",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_LB_02,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_FR_KM_02,
        missionPoints.MP_BK_05,
        missionPoints.MP_FR_02,
        missionPoints.MP_BK_06,
        missionPoints.MP_BK_MJ_01
      ],
      pickup: [missionPoints.MP_KM_02],
      finish: [missionPoints.MP_MT_05]
    },
    groupId: "manteca-auto-repair",
    blockers: ["short_avtoservis=avto_plazma"]
  },
  {
    id: "short_army=army_start",
    parentFor: "short_army=army_dizel",
    title: "Добро пожаловать в армию!",
    type: "other",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_PT_03,
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_BK_LB_01,
        missionPoints.MP_BK_LB_03,
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_AT_02
      ],
      pickup: [],
      finish: [missionPoints.MP_KM_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_02],
      pickup: [],
      finish: [missionPoints.MP_KM_AT_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_GF_AT_02,
        missionPoints.MP_OV_SB_03,
        missionPoints.MP_OV_SB_02
      ],
      pickup: [],
      finish: [missionPoints.MP_SB_AT_02]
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
    offer: "other",
    locations: {
      offer: [missionPoints.MP_SB_AT_02],
      pickup: [],
      finish: [missionPoints.MP_OV_SB_03]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_draiver", ["short_army=army_mans", "short_army=army_dizel"]]
  },
  {
    id: "short_army=army_beton",
    title: "Исполнительный солдат",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_LA_LB_03,
        missionPoints.MP_LA_01,
        missionPoints.MP_LA_LB_01
      ],
      pickup: [missionPoints.MP_PD_01],
      finish: [missionPoints.MP_PL_MJ_01]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_draiver_2", "short_army=army_mans"]]
  },
  {
    id: "short_army=army_mans",
    title: "Осторожно, люди",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_FR_05,
        missionPoints.MP_BK_FR_04,
        missionPoints.MP_FR_01,
        missionPoints.MP_BK_FR_02,
        missionPoints.MP_BK_03,
        missionPoints.MP_Mc_Fr_01
      ],
      pickup: [missionPoints.MP_FR_KM_04],
      finish: [missionPoints.MP_MJ_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_LB_02,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_FR_KM_01,
        missionPoints.MP_KM_PT_03,
        missionPoints.MP_KM_AT_02
      ],
      pickup: [],
      finish: [missionPoints.MP_KM_02]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_KM_02],
      pickup: [],
      finish: [missionPoints.MP_Office_FR_01]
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
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_Office_FR_01],
      pickup: [],
      finish: [missionPoints.MP_MR_02]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_1"]
  },
  {
    id: "short_army=army_cel_3",
    title: "Цель номер три",
    type: "other",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [missionPoints.MP_MR_02],
      pickup: [],
      finish: [missionPoints.MP_MT_02]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_2"]
  },
  {
    id: "short_army=army_med",
    title: "Солдатский аспирин",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_SJ_02,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_04,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [missionPoints.MP_GF_01],
      finish: [missionPoints.MP_KM_01]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_3"]
  },
  {
    id: "short_army=army_dress",
    title: "Новая форма",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SB_01,
        missionPoints.MP_OV_SB_03,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_LA_01,
        missionPoints.MP_LB_01,
        missionPoints.MP_LA_LB_03
      ],
      pickup: [missionPoints.MP_OV_03],
      finish: [missionPoints.MP_KM_01]
    },
    groupId: "colonel-alan-bennet",
    blockers: ["short_army=army_cel_3"]
  },
  {
    id: "short_army=army_food",
    title: "Полевая кухня",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MJ_BS_01,
        missionPoints.MP_VV_LA_01,
        missionPoints.MP_VV_LA_04,
        missionPoints.MP_MJ_BS_01
      ],
      pickup: [missionPoints.MP_BS_01],
      finish: [missionPoints.MP_VV_01]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_med", "short_army=army_dress"]]
  },
  {
    id: "short_army=army_mex",
    title: "Госпомощь",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_SC_01,
        missionPoints.MP_SC_02,
        missionPoints.MP_SD_04
      ],
      pickup: [missionPoints.MP_SD_03],
      finish: [missionPoints.MP_SD_Tem_Motel01]
    },
    groupId: "colonel-alan-bennet",
    blockers: [["short_army=army_dress", "short_army=army_med"]]
  },
  {
    id: "short_army=army_dizel_2",
    title: "Топливо для полковника",
    type: "trailer",
    giver: "Полковник Алан Беннет",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_01,
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_KM_PT_03,
        missionPoints.MP_KM_PT_04,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_KM_LB_02
      ],
      pickup: [missionPoints.MP_KM_02],
      finish: [missionPoints.MP_BI_04]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_03,
        missionPoints.MP_BK_06,
        missionPoints.MP_BK_04,
        missionPoints.MP_FR_KM_03,
        missionPoints.MP_FR_KM_05,
        missionPoints.MP_FR_05,
        missionPoints.MP_FR_02,
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_FR_01
      ],
      pickup: [],
      finish: [missionPoints.MP_BK_FR_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MR_MT_01,
        missionPoints.MP_MR_01,
        missionPoints.MP_PS_01,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_SR_02,
        missionPoints.MP_OK_04
      ],
      pickup: [],
      finish: [missionPoints.MP_MT_11]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koleso_n"]
  },
  {
    id: "o'Leary=girl_helper",
    title: "Хороший парень",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OV_LB_03,
        missionPoints.MP_LA_05,
        missionPoints.MP_LA_01,
        missionPoints.MP_PD_09,
        missionPoints.MP_PD_05,
        missionPoints.MP_LB_02,
        missionPoints.MP_BK_LB_03
      ],
      pickup: [],
      finish: [missionPoints.MP_LA_LB_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BN_AL_02,
        missionPoints.MP_BN_AL_01,
        missionPoints.MP_ST_02,
        missionPoints.MP_RE_ST_02
      ],
      pickup: [],
      finish: [missionPoints.MP_Room_Alturas_Bar]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=girl_helper"]
  },
  {
    id: "o'Leary=lunch_n",
    title: "Вкусная и здоровая пища",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_01,
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_OV_LB_01,
        missionPoints.MP_OV_05,
        missionPoints.MP_OV_SB_02
      ],
      pickup: [],
      finish: [missionPoints.MP_Oxnard_Bar_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_OV_11,
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_OV_LB_03,
        missionPoints.MP_LA_LB_03
      ],
      pickup: [],
      finish: [missionPoints.MP_LA_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=lunch_n"]
  },
  {
    id: "o'Leary=cinema_2",
    title: "Премьерный показ",
    type: "passenger",
    giver: "Дороти",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_LA_01],
      pickup: [],
      finish: [missionPoints.MP_LA_02]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=cinema"]
  },
  {
    id: "o'Leary=biliard",
    title: "На бильярде",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_04,
        missionPoints.MP_SJ_01,
        missionPoints.MP_SJ_03,
        missionPoints.MP_SF_SJ_04
      ],
      pickup: [],
      finish: [missionPoints.MP_GF_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=cinema_2"]
  },
  {
    id: "o'Leary=golden_gate",
    title: "Золотые Ворота",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_AA_01,
        missionPoints.MP_SF_03,
        missionPoints.MP_SF_UK_02,
        missionPoints.MP_SF_UK_01
      ],
      pickup: [],
      finish: [missionPoints.MP_SF_UK_03]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_AL_07,
        missionPoints.MP_BN_AL_04
      ],
      pickup: [],
      finish: [missionPoints.MP_ST_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=golden_gate"]
  },
  {
    id: "o'Leary=big_gonki2",
    title: "Monster Truck шоу",
    type: "passenger",
    giver: "Дороти",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_ST_01],
      pickup: [missionPoints.MP_ST_01],
      finish: [missionPoints.MP_gs_RE_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BS_VV_01,
        missionPoints.MP_MJ_BS_01,
        missionPoints.MP_BS_VV_02
      ],
      pickup: [],
      finish: [missionPoints.MP_BS_02]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=big_gonki2"]
  },
  {
    id: "o'Leary=koncert_4",
    title: "Кантри",
    type: "passenger",
    giver: "Дороти",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BS_02],
      pickup: [],
      finish: [missionPoints.MP_gs_VV_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BR_MW_01,
        missionPoints.MP_BR_MW_02,
        missionPoints.MP_MD_04
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_BR_MD_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=koncert_4"]
  },
  {
    id: "o'Leary=bowling_2_n",
    title: "Боулинг",
    type: "passenger",
    giver: "Дороти",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_bar_BR_MD_01],
      pickup: [],
      finish: [missionPoints.MP_BR_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_RE_06,
        missionPoints.MP_CF_RN_02
      ],
      pickup: [],
      finish: [missionPoints.MP_CF_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=bowling_2_n"]
  },
  {
    id: "o'Leary=truks_2",
    title: "Бей по мячу!",
    type: "passenger",
    giver: "Дороти",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_CF_01],
      pickup: [],
      finish: [missionPoints.MP_office_scrt_05]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=truks_nn"]
  },
  {
    id: "o'Leary=prezent",
    title: "Дела семейные",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BK_MJ_01,
        missionPoints.MP_PL_MJ_01,
        missionPoints.MP_MJ_LP_01,
        missionPoints.MP_PD_08,
        missionPoints.MP_MJ_BS_02
      ],
      pickup: [],
      finish: [missionPoints.MP_MJ_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=truks_2"]
  },
  {
    id: "o'Leary=retro_n",
    title: "К истокам",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SJ_GF_01,
        missionPoints.MP_GF_AT_02
      ],
      pickup: [],
      finish: [missionPoints.MP_GF_02]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_LB_01,
        missionPoints.MP_BK_LB_03,
        missionPoints.MP_BK_LB_02
      ],
      pickup: [],
      finish: [missionPoints.MP_Bar_BK_LB_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LA_LB_04,
        missionPoints.MP_LA_LB_03,
        missionPoints.MP_LA_LB_02,
        missionPoints.MP_LA_01,
        missionPoints.MP_LA_LB_01,
        missionPoints.MP_OV_LB_03
      ],
      pickup: [],
      finish: [missionPoints.MP_Bar_OV_SB_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=drunk"]
  },
  {
    id: "o'Leary=beach_2",
    title: "Калифорнийский мохито",
    type: "passenger",
    giver: "Дороти",
    offer: "bar",
    locations: {
      offer: [missionPoints.MP_Bar_OV_SB_01],
      pickup: [],
      finish: [missionPoints.MP_Bar_SB_01]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=beach"]
  },
  {
    id: "o'Leary=real_carnival_2",
    title: "Карнавал в Мантике",
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_MT_SR_03,
        missionPoints.MP_MT_SR_01,
        missionPoints.MP_MT_MW_01,
        missionPoints.MP_MR_MT_01
      ],
      pickup: [],
      finish: [missionPoints.MP_MT_10]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=beach_2"]
  },
  {
    id: "o'Leary=rancho",
    title: `Ранчо "Deadwood"`,
    type: "other",
    giver: "Дороти",
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_LP_BI_04,
        missionPoints.MP_LP_BI_01
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_LP_BI_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BN_03,
        missionPoints.MP_BN_AL_01
      ],
      pickup: [],
      finish: [missionPoints.MP_BN_AL_03]
    },
    groupId: "dorothy-oleary",
    blockers: ["o'Leary=rancho"]
  },
  {
    id: "o'Leary=shar_2",
    title: "С высоты птичьего полета",
    type: "passenger",
    giver: "Дороти",
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_BN_AL_03],
      pickup: [],
      finish: [missionPoints.MP_AL_06]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SD_SC_02,
        missionPoints.MP_SD_SC_01,
        missionPoints.MP_SD_TM_01,
        missionPoints.MP_TM_01
      ],
      pickup: [],
      finish: [missionPoints.MP_SD_01]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_SD_01],
      pickup: [missionPoints.MP_SD_01],
      finish: [missionPoints.MP_SD_SC_Motel]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_SF_04,
        missionPoints.MP_OK_01,
        missionPoints.MP_SJ_02
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_sf_sj_truckstop]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_BR_MW_01,
        missionPoints.MP_BR_MW_02,
        missionPoints.MP_BR_MD_01,
        missionPoints.MP_BR_01
      ],
      pickup: [],
      finish: [missionPoints.MP_bar_RE_MD]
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
    offer: "roadside",
    locations: {
      offer: [missionPoints.MP_bar_RE_MD],
      pickup: [],
      finish: [missionPoints.MP_RE_01]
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
    offer: "radio",
    locations: {
      offer: [
        missionPoints.MP_KM_AT_02,
        missionPoints.MP_SB_AT_03
      ],
      pickup: [],
      finish: [missionPoints.MP_AT_07]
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
