/* eslint-disable max-lines */
import type { Point } from "@/types/map";
import type { QuestLocation } from "@/types/quests";

const cities = {
  Alturas: { x: 1209, y: 166 },
  Atascadero: { x: 764, y: 2006 },
  Bakersfield: { x: 1200, y: 1827 },
  Barstow: { x: 1672, y: 2100 },
  Bishop: { x: 1359, y: 1278 },
  Bridgeport: { x: 1267, y: 1063 },
  Burney: { x: 936, y: 240 },
  Colfax: { x: 939, y: 675 },
  Eureka: { x: 84, y: 414 },
  Fresno: { x: 1062, y: 1540 },
  Greenfield: { x: 705, y: 1658 },
  KettlemanCity: { x: 994, y: 1789 },
  Lebec: { x: 1290, y: 2122 },
  Leggett: { x: 90, y: 610 },
  LonePine: { x: 1401, y: 1605 },
  LosAngeles: { x: 1392, y: 2460 },
  Manteca: { x: 768, y: 1244 },
  Merced: { x: 963, y: 1374 },
  Minden: { x: 1183, y: 782 },
  MiWukVillage: { x: 1020, y: 1107 },
  Mojave: { x: 1386, y: 1947 },
  Oakland: { x: 500, y: 1146 },
  Orland: { x: 654, y: 624 },
  Oxnard: { x: 1180, y: 2288 },
  Pacifica: { x: 177, y: 1332 },
  Palmdale: { x: 1470, y: 2232 },
  Patterson: { x: 780, y: 1499 },
  Redding: { x: 642, y: 424 },
  Reno: { x: 1167, y: 549 },
  Sacramento: { x: 713, y: 866 },
  SanClemente: { x: 1559, y: 2669 },
  SanDiego: { x: 1647, y: 2855 },
  SanFrancisco: { x: 260, y: 1245 },
  SanJose: { x: 613, y: 1474 },
  SanSimeon: { x: 531, y: 1791 },
  SantaBarbara: { x: 914, y: 2222 },
  SantaCruz: { x: 312, y: 1629 },
  Standish: { x: 1182, y: 384 },
  Temecula: { x: 1673, y: 2535 },
  Ukiah: { x: 160, y: 820 },
  Victorville: { x: 1630, y: 2240 },
  Weaverville: { x: 363, y: 386 }
} as const satisfies Record<string, Point>;

const cityPoints: Set<Point> = new Set(Object.values(cities));
export function isCityPoint(point: Point): boolean {
  return cityPoints.has(point);
}

const mapPoints = {
  BakersfieldJunction: { x: 1126, y: 1935 },
  BishopCity: { x: 1387, y: 1301 },
  BridgeportTruckStop: { x: 1222, y: 995 },
  BurneyTruckStop: { x: 1020, y: 211 },
  ColfaxNorthTruckStop: { x: 1001, y: 608 },
  LebecNorthTruckStop: { x: 1255, y: 2071 },
  LebecOxnardLA: { x: 1348, y: 2327 },
  LebecSouthTruckStop: { x: 1314, y: 2256 },
  LeggettTruckStop: { x: 96, y: 533 },
  MojaveTruckStop: { x: 1376, y: 1897 },
  OaklandSanJose: { x: 362, y: 1377 },
  OxnardNorthTruckStop: { x: 1089, y: 2285 },
  OxnardPacificHwy: { x: 1125, y: 2319 },
  PattersonNorthTruckStop: { x: 734, y: 1393 },
  PattersonSouthTruckStop: { x: 931, y: 1668 },
  RedRockCanyon: { x: 1441, y: 1789 },
  RenoMinden: { x: 1186, y: 659 },
  SacramentoManteca: { x: 723, y: 1076 },
  SacramentoTruckStop: { x: 775, y: 838 },
  SanClementeSouthTruckStop: { x: 1609, y: 2710 },
  SanFranciscoGoldenGate: { x: 211, y: 1129 },
  SantaBarbaraTruckStop: { x: 824, y: 2173 },
  VictorvilleTruckStop: { x: 1632, y: 2322 }
} as const satisfies Record<string, Point>;

export const locations = { ...cities, ...mapPoints };

export const storyPoints = {
  SP_Oxnard_Police: {
    id: "SP_Oxnard_Police",
    description: "Окснард, полицейский участок",
    mapPoint: locations.OxnardPacificHwy
  },
  SP_Topo_Office: {
    id: "SP_Topo_Office",
    description: "Окснард, офис компании Flat Sole",
    mapPoint: cities.Oxnard
  },
  SP_truckstop_BR_MD_01: {
    id: "SP_truckstop_BR_MD_01",
    description: "Тракстоп около Бриджпорта",
    mapPoint: mapPoints.BridgeportTruckStop
  },
  SP_EnemyBaseTunnel: {
    id: "SP_EnemyBaseTunnel",
    description: "База в горах восточнее Ми-Вук-Виллидж",
    mapPoint: { x: 1143, y: 1030 }
  }
};

export const missionPoints = {
  MP_AL_01: {
    id: "MP_AL_01",
    description: "Альтурас",
    mapPoint: cities.Alturas
  },
  MP_AL_02: {
    id: "MP_AL_02",
    description: "Альтурас",
    mapPoint: cities.Alturas
  },
  MP_AL_03: {
    id: "MP_AL_03",
    description: "Альтурас, на углу",
    mapPoint: cities.Alturas
  },
  MP_AL_05: {
    id: "MP_AL_05",
    description: "Со стороны базы Альтурас, ближе к городу",
    mapPoint: cities.Alturas
  },
  MP_AL_06: {
    id: "MP_AL_06",
    description: "Альтурас, центр города",
    mapPoint: cities.Alturas
  },
  MP_AL_07: {
    id: "MP_AL_07",
    description: "Альтурас, около южного выезда из города",
    mapPoint: cities.Alturas
  },
  MP_AT_01: {
    id: "MP_AT_01",
    description: "Атаскадеро, площадка между базой и тракстопом, у поворота",
    mapPoint: cities.Atascadero
  },
  MP_AT_02: {
    id: "MP_AT_02",
    description: "Атаскадеро, площадка справа при подъезде к тракстопу, ближе к повороту с трассы",
    mapPoint: cities.Atascadero
  },
  MP_AT_04: {
    id: "MP_AT_04",
    description: "За АЗС у шоссе в Атаскадеро",
    mapPoint: cities.Atascadero
  },
  MP_AT_06: {
    id: "MP_AT_06",
    description: "Атаскадеро, площадка справа при подъезде к тракстопу",
    mapPoint: cities.Atascadero
  },
  MP_AT_07: {
    id: "MP_AT_07",
    description: "Атаскадеро, площадка при выезде с дальней стоянки, около тракстопа",
    mapPoint: cities.Atascadero
  },
  MP_BI_01: {
    id: "MP_BI_01",
    description: "Бишоп, южный въезд в город, около автобусной остановки",
    mapPoint: { x: 1387, y: 1350 }
  },
  MP_BI_02: {
    id: "MP_BI_02",
    description: "Бишоп, центр города, около гостиницы",
    mapPoint: mapPoints.BishopCity
  },
  MP_BI_03: {
    id: "MP_BI_03",
    description: "Бишоп, центр города, напротив кафе",
    mapPoint: mapPoints.BishopCity
  },
  MP_BI_04: {
    id: "MP_BI_04",
    description: "Бишоп, около АЗС на повороте",
    mapPoint: mapPoints.BishopCity
  },
  MP_BI_BR_01: {
    id: "MP_BI_BR_01",
    description: "Бишоп - Бриджпорт",
    mapPoint: { x: 1322, y: 1202 }
  },
  MP_BI_BR_02: {
    id: "MP_BI_BR_02",
    description: "Бишоп - Бриджпорт",
    mapPoint: { x: 1322, y: 1202 }
  },
  MP_BK_02: {
    id: "MP_BK_02",
    description: "Бейкерсфилд, севернее офиса у съезда с базы",
    mapPoint: cities.Bakersfield
  },
  MP_BK_03: {
    id: "MP_BK_03",
    description: "Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_BK_04: {
    id: "MP_BK_04",
    description: "Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_BK_05: {
    id: "MP_BK_05",
    description: "Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_BK_06: {
    id: "MP_BK_06",
    description: "Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_BK_07: {
    id: "MP_BK_07",
    description: "Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_BK_FR_01: {
    id: "MP_BK_FR_01",
    description: "Бейкерсфилд - Фресно",
    mapPoint: { x: 1173, y: 1689 }
  },
  MP_BK_FR_02: {
    id: "MP_BK_FR_02",
    description: "Бейкерсфилд - Фресно",
    mapPoint: { x: 1173, y: 1689 }
  },
  MP_BK_FR_03: {
    id: "MP_BK_FR_03",
    description: "Разъезд с ремонтируемой дорогой напротив тракстопа Фресно",
    mapPoint: { x: 1146, y: 1664 }
  },
  MP_BK_FR_04: {
    id: "MP_BK_FR_04",
    description: "Под мостом на разъезде Фресно-тракстоп-ремонтируемая дорога",
    mapPoint: { x: 1146, y: 1664 }
  },
  MP_BK_LB_01: {
    id: "MP_BK_LB_01",
    description: "Бейкерсфилд - Лебек",
    mapPoint: { x: 1142, y: 1907 }
  },
  MP_BK_LB_02: {
    id: "MP_BK_LB_02",
    description: "Бейкерсфилд - Лебек",
    mapPoint: { x: 1142, y: 1907 }
  },
  MP_BK_LB_03: {
    id: "MP_BK_LB_03",
    description: "Бейкерсфилд - Лебек",
    mapPoint: mapPoints.BakersfieldJunction
  },
  MP_BK_LB_04: {
    id: "MP_BK_LB_04",
    description: "При подъезде из Лебека к развилке Бейкерсфилда",
    mapPoint: mapPoints.BakersfieldJunction
  },
  MP_BK_MJ_01: {
    id: "MP_BK_MJ_01",
    description: "Бейкерсфилд - Мохаве, район ветряков",
    mapPoint: { x: 1321, y: 1858 }
  },
  MP_BK_MJ_02: {
    id: "MP_BK_MJ_02",
    description: "Мохаве - Бейкерсфилд, не доезжая до ветряков",
    mapPoint: { x: 1335, y: 1855 }
  },
  MP_BN_01: {
    id: "MP_BN_01",
    description: "Берни, у западного выезда из города",
    mapPoint: cities.Burney
  },
  MP_BN_03: {
    id: "MP_BN_03",
    description: "Берни, напротив базы",
    mapPoint: cities.Burney
  },
  MP_BN_AL_01: {
    id: "MP_BN_AL_01",
    description: "Недалеко от Берни, при движении со стороны Альтураса",
    mapPoint: mapPoints.BurneyTruckStop
  },
  MP_BN_AL_02: {
    id: "MP_BN_AL_02",
    description: "Берни - Альтурас",
    mapPoint: { x: 1004, y: 181 }
  },
  MP_BN_AL_03: {
    id: "MP_BN_AL_03",
    description: "Берни - Альтурас, поворот на тракстоп",
    mapPoint: mapPoints.BurneyTruckStop
  },
  MP_BN_AL_04: {
    id: "MP_BN_AL_04",
    description: "Альтурас - Берни, между тракстопами, у горы",
    mapPoint: { x: 1079, y: 165 }
  },
  MP_BR_01: {
    id: "MP_BR_01",
    description: "В Бриджпорте у поворота на озеро",
    mapPoint: cities.Bridgeport
  },
  MP_BR_02: {
    id: "MP_BR_02",
    description: "Бриджпорт, у южного выезда из города",
    mapPoint: cities.Bridgeport
  },
  MP_BR_03: {
    id: "MP_BR_03",
    description: "Бриджпорт, площадка напротив выезда с базы",
    mapPoint: cities.Bridgeport
  },
  MP_BR_04: {
    id: "MP_BR_04",
    description: "Бриджпорт, напротив выезда с базы",
    mapPoint: cities.Bridgeport
  },
  MP_BR_MD_01: {
    id: "MP_BR_MD_01",
    description: "Бриджпорт - Минден, на обочине около тракстопа",
    mapPoint: mapPoints.BridgeportTruckStop
  },
  MP_BR_MD_02: {
    id: "MP_BR_MD_02",
    description: "Севернее Бриджпорта",
    mapPoint: { x: 1233, y: 1020 }
  },
  MP_BR_MW_01: {
    id: "MP_BR_MW_01",
    description: "Бриджпортом - Ми-Вук-Виллидж, небольшая площадка около посёлка в горах",
    mapPoint: { x: 1127, y: 1064 }
  },
  MP_BR_MW_02: {
    id: "MP_BR_MW_02",
    description: "Бриджпорт -Ми-Вук-Виллидж",
    mapPoint: { x: 1112, y: 1083 }
  },
  MP_BR_MW_03: {
    id: "MP_BR_MW_03",
    description: "Восточнее Ми-Вук-Виллидж",
    mapPoint: { x: 1083, y: 1086 }
  },
  MP_BS_01: {
    id: "MP_BS_01",
    description: "У самого въезда на базу Барстоу",
    mapPoint: cities.Barstow
  },
  MP_BS_02: {
    id: "MP_BS_02",
    description: "Барстоу, у въезда на тракстоп",
    mapPoint: cities.Barstow
  },
  MP_BS_VV_01: {
    id: "MP_BS_VV_01",
    description: "Немного севернее Викторвилла",
    mapPoint: cities.Victorville
  },
  MP_BS_VV_02: {
    id: "MP_BS_VV_02",
    description: "Барстоу - Викторвилл",
    mapPoint: { x: 1653, y: 2175 }
  },
  MP_Bar_Atsc: {
    id: "MP_Bar_Atsc",
    description: "Бар на тракстопе в Атаскадеро",
    mapPoint: cities.Atascadero
  },
  MP_Bar_BK_FR_01: {
    id: "MP_Bar_BK_FR_01",
    description: "Бар на тракстопе чуть южнее Фресно",
    mapPoint: { x: 1178, y: 1639 }
  },
  MP_Bar_BK_LB_01: {
    id: "MP_Bar_BK_LB_01",
    description: "Бар на тракстопе между Бейкерсфилдом и Лебеком",
    mapPoint: mapPoints.LebecNorthTruckStop
  },
  MP_Bar_Gf_Atsc: {
    id: "MP_Bar_Gf_Atsc",
    description: "Бар между Гринфилд и Атаскадеро",
    mapPoint: { x: 733, y: 1730 }
  },
  MP_Bar_LA_LB_01: {
    id: "MP_Bar_LA_LB_01",
    description: "Бар между Лос-Анджелес и Лебек",
    mapPoint: mapPoints.LebecSouthTruckStop
  },
  MP_Bar_OV_SB_01: {
    id: "MP_Bar_OV_SB_01",
    description: "Бар на тракстопе чуть севернее Окснарда",
    mapPoint: mapPoints.OxnardNorthTruckStop
  },
  MP_Bar_Ptrs_Mn: {
    id: "MP_Bar_Ptrs_Mn",
    description: "Бар на тракстопе чуть севернее Паттерсона",
    mapPoint: mapPoints.PattersonNorthTruckStop
  },
  MP_Bar_Ptrs_Mn_02: {
    id: "MP_Bar_Ptrs_Mn_02",
    description: "Бар между Мантикой и Паттерсоном",
    mapPoint: mapPoints.PattersonNorthTruckStop
  },
  MP_Bar_SB_01: {
    id: "MP_Bar_SB_01",
    description: "Бар в Санта-Барбаре",
    mapPoint: cities.SantaBarbara
  },
  MP_Bar_SF_SZ_01: {
    id: "MP_Bar_SF_SZ_01",
    description: "Бар между Сан-Франциско и Санта-Круз",
    mapPoint: { x: 155, y: 1371 }
  },
  MP_Bar_SF_UK_01: {
    id: "MP_Bar_SF_UK_01",
    description: "Бар между Сан-Франциско и Юкайя",
    mapPoint: { x: 194, y: 1030 }
  },
  MP_Bar_SS: {
    id: "MP_Bar_SS",
    description: "Бар в Сан-Симионе",
    mapPoint: cities.SanSimeon
  },
  MP_Bar_manteca: {
    id: "MP_Bar_manteca",
    description: "Бар в Мантика",
    mapPoint: cities.Manteca
  },
  MP_Bar_pl: {
    id: "MP_Bar_pl",
    description: "Бар в Палмдейл",
    mapPoint: cities.Palmdale
  },
  MP_CF_01: {
    id: "MP_CF_01",
    description: "Колфакс, напротив базы",
    mapPoint: cities.Colfax
  },
  MP_CF_02: {
    id: "MP_CF_02",
    description: "Колфакс, ближе к выезду с базы, у церкви",
    mapPoint: cities.Colfax
  },
  MP_CF_03: {
    id: "MP_CF_03",
    description: "Колфакс, около выезда с базы",
    mapPoint: cities.Colfax
  },
  MP_CF_04: {
    id: "MP_CF_04",
    description: "Колфакс, около АЗС напротив базы",
    mapPoint: cities.Colfax
  },
  MP_CF_RN_01: {
    id: "MP_CF_RN_01",
    description: "Колфакс - Рино",
    mapPoint: mapPoints.ColfaxNorthTruckStop
  },
  MP_CF_RN_02: {
    id: "MP_CF_RN_02",
    description: "Рино - Колфакс, при подъезде к Колфаксу",
    mapPoint: mapPoints.ColfaxNorthTruckStop
  },
  MP_CF_SR_01: {
    id: "MP_CF_SR_01",
    description: "Колфакс - Сакраменто",
    mapPoint: cities.Colfax
  },
  MP_CF_SR_02: {
    id: "MP_CF_SR_02",
    description: "Колфакс - Сакраменто",
    mapPoint: { x: 890, y: 773 }
  },
  MP_EU_01: {
    id: "MP_EU_01",
    description: "Юрика",
    mapPoint: cities.Eureka
  },
  MP_EU_02: {
    id: "MP_EU_02",
    description: "Юрика, центр города, после поворота",
    mapPoint: cities.Eureka
  },
  MP_EU_03: {
    id: "MP_EU_03",
    description: "Юрика, центр города",
    mapPoint: cities.Eureka
  },
  MP_EU_LG_01: {
    id: "MP_EU_LG_01",
    description: "Не доезжая Легетта, площадка с медведем перед кемпингом",
    mapPoint: cities.Leggett
  },
  MP_EU_LG_02: {
    id: "MP_EU_LG_02",
    description: "У тракстопа севернее Легетта",
    mapPoint: mapPoints.LeggettTruckStop
  },
  MP_EU_LG_04: {
    id: "MP_EU_LG_04",
    description: "Юрика - Легетт",
    mapPoint: { x: 64, y: 481 }
  },
  MP_EU_WV_01: {
    id: "MP_EU_WV_01",
    description: "Пригород Юрики, в сторону Уивервилля",
    mapPoint: { x: 263, y: 352 }
  },
  MP_FR_01: {
    id: "MP_FR_01",
    description: "Фресно, у съезда от базы в сторону Мерседа",
    mapPoint: cities.Fresno
  },
  MP_FR_02: {
    id: "MP_FR_02",
    description: "Фресно, не доезжая базы, на разделительной полосе около поворота на Кетлмен-Сити",
    mapPoint: cities.Fresno
  },
  MP_FR_03: {
    id: "MP_FR_03",
    description: "Недалеко от Фресно, у поворота на Кетлмен-Сити",
    mapPoint: cities.Fresno
  },
  MP_FR_04: {
    id: "MP_FR_04",
    description: "Южнее Фресно, у тракстопа напротив строящийся дороги",
    mapPoint: { x: 1129, y: 1630 }
  },
  MP_FR_05: {
    id: "MP_FR_05",
    description: "На повороте от Фресно к Кетлмен-Сити, около АЗС",
    mapPoint: { x: 1114, y: 1623 }
  },
  MP_FR_06: {
    id: "MP_FR_06",
    description: "На повороте от Кетлмен-Сити к Фресно, после АЗС",
    mapPoint: cities.Fresno
  },
  MP_FR_KM_01: {
    id: "MP_FR_KM_01",
    description: "Фресно - Кетлмен-Сити",
    mapPoint: { x: 1072, y: 1697 }
  },
  MP_FR_KM_02: {
    id: "MP_FR_KM_02",
    description: "Фресно - Кетлмен-Сити",
    mapPoint: { x: 1072, y: 1697 }
  },
  MP_FR_KM_03: {
    id: "MP_FR_KM_03",
    description: "Кетлмен-Сити - Фресно, на строящейся дороге у развязки",
    mapPoint: { x: 1078, y: 1727 }
  },
  MP_FR_KM_04: {
    id: "MP_FR_KM_04",
    description: "Фресно - Кетлмен-Сити, у закрытой части строящейся дороги",
    mapPoint: { x: 1114, y: 1623 }
  },
  MP_FR_KM_05: {
    id: "MP_FR_KM_05",
    description: "Фресно - Кетлмен-Сити, после СТО",
    mapPoint: { x: 1047, y: 1742 }
  },
  MP_GF_01: {
    id: "MP_GF_01",
    description: "Гринфилд, не доезжая до базы с севера, парковка за домами",
    mapPoint: { x: 690, y: 1635 }
  },
  MP_GF_02: {
    id: "MP_GF_02",
    description: "Гринфилд, в дальней западной части города между домами",
    mapPoint: cities.Greenfield
  },
  MP_GF_03: {
    id: "MP_GF_03",
    description: "Гринфилд, центр города, напротив базы",
    mapPoint: cities.Greenfield
  },
  MP_GF_04: {
    id: "MP_GF_04",
    description: "Гринфилд",
    mapPoint: cities.Greenfield
  },
  MP_GF_AT_01: {
    id: "MP_GF_AT_01",
    description: "Гринфилд - Атаскадеро",
    mapPoint: { x: 730, y: 1800 }
  },
  MP_GF_AT_02: {
    id: "MP_GF_AT_02",
    description: "Гринфилд, чуть южнее тракстопа со стороны Атаскадеро",
    mapPoint: { x: 728, y: 1756 }
  },
  MP_GS_CF_02: {
    id: "MP_GS_CF_02",
    description: "АЗС напротив базы Колфакс",
    mapPoint: cities.Colfax
  },
  MP_KM_01: {
    id: "MP_KM_01",
    description: "Чуть восточнее выезда с базы Кетлмен-Сити",
    mapPoint: cities.KettlemanCity
  },
  MP_KM_02: {
    id: "MP_KM_02",
    description: "Кетлмен-Сити, кафе рядом с базой",
    mapPoint: cities.KettlemanCity
  },
  MP_KM_03: {
    id: "MP_KM_03",
    description: "Кетлмен-Сити, напротив АЗС",
    mapPoint: cities.KettlemanCity
  },
  MP_KM_AT_01: {
    id: "MP_KM_AT_01",
    description: "Атаскадеро - Кетлмен-Сити, не доезжая тракстопа",
    mapPoint: { x: 936, y: 1923 }
  },
  MP_KM_AT_02: {
    id: "MP_KM_AT_02",
    description: "Кетлмен-Сити - Атаскадеро",
    mapPoint: { x: 867, y: 1905 }
  },
  MP_KM_LB_01: {
    id: "MP_KM_LB_01",
    description: "Кетлмен-Сити - Лебек",
    mapPoint: { x: 1160, y: 1974 }
  },
  MP_KM_LB_02: {
    id: "MP_KM_LB_02",
    description: "Кетлмен-Сити - Лебек",
    mapPoint: { x: 1160, y: 1974 }
  },
  MP_KM_PT_01: {
    id: "MP_KM_PT_01",
    description: "Тракстоп между Кетлмен-Сити - Паттерсоном",
    mapPoint: mapPoints.PattersonSouthTruckStop
  },
  MP_KM_PT_02: {
    id: "MP_KM_PT_02",
    description: "Кетлмен-Сити - Паттерсон",
    mapPoint: mapPoints.PattersonSouthTruckStop
  },
  MP_KM_PT_03: {
    id: "MP_KM_PT_03",
    description: "У южного въезда на тракстоп между Кетлмен-Сити и Паттерсоном",
    mapPoint: { x: 933, y: 1704 }
  },
  MP_KM_PT_04: {
    id: "MP_KM_PT_04",
    description: "Кетлмен-Сити - Паттерсон",
    mapPoint: { x: 941, y: 1803 }
  },
  MP_Ktlm_Ptrs_Motel: {
    id: "MP_Ktlm_Ptrs_Motel",
    description: "Мотель на тракстопе южнее Паттерсона",
    mapPoint: mapPoints.PattersonSouthTruckStop
  },
  MP_LA_01: {
    id: "MP_LA_01",
    description: "Выезд из тоннеля при повороте на Лебек со стороны Лос-Анджелеса",
    mapPoint: mapPoints.LebecOxnardLA
  },
  MP_LA_02: {
    id: "MP_LA_02",
    description: "Лос-Анджелес, у выезда с базы",
    mapPoint: { x: 1428, y: 2498 }
  },
  MP_LA_03: {
    id: "MP_LA_03",
    description: "Лос-Анджелес",
    mapPoint: { x: 1428, y: 2498 }
  },
  MP_LA_04: {
    id: "MP_LA_04",
    description: "Лос-Анджелес",
    mapPoint: { x: 1428, y: 2498 }
  },
  MP_LA_05: {
    id: "MP_LA_05",
    description: "На разъезде Сан-Клементе - Темекьюла - Лос-Анджелес",
    mapPoint: { x: 1417, y: 2409 }
  },
  MP_LA_06: {
    id: "MP_LA_06",
    description: "Лос-Анджелес, на повороте: база Лос-Анджелес - Кетлмен-Сити, пересечение I10 и I110",
    mapPoint: { x: 1403, y: 2388 }
  },
  MP_LA_LB_01: {
    id: "MP_LA_LB_01",
    description: "Лос-Анджелес - Лебек",
    mapPoint: mapPoints.LebecOxnardLA
  },
  MP_LA_LB_02: {
    id: "MP_LA_LB_02",
    description: "Лос-Анджелес - Лебек",
    mapPoint: mapPoints.LebecOxnardLA
  },
  MP_LA_LB_03: {
    id: "MP_LA_LB_03",
    description: "Недалеко от Лебека в сторону Палмдейла",
    mapPoint: { x: 1372, y: 2195 }
  },
  MP_LA_LB_04: {
    id: "MP_LA_LB_04",
    description: "Лос-Анджелес - Лебек",
    mapPoint: { x: 1372, y: 2195 }
  },
  MP_LA_SC_01: {
    id: "MP_LA_SC_01",
    description: "У въезда на базу Сан-Клементе",
    mapPoint: cities.SanClemente
  },
  MP_LA_SC_02: {
    id: "MP_LA_SC_02",
    description: "Лос-Анджелес - Сан-Клементе, с другой стороны от тракстопа",
    mapPoint: { x: 1525, y: 2539 }
  },
  MP_LA_TM_01: {
    id: "MP_LA_TM_01",
    description: "Лос-Анджелес - Темекьюла",
    mapPoint: { x: 1531, y: 2411 }
  },
  MP_LA_TM_03: {
    id: "MP_LA_TM_03",
    description: "Лос-Анджелес - Темекьюла",
    mapPoint: { x: 1531, y: 2411 }
  },
  MP_LB_01: {
    id: "MP_LB_01",
    description: "Лебек, небольшой домик между тракстопом и базой",
    mapPoint: cities.Lebec
  },
  MP_LB_02: {
    id: "MP_LB_02",
    description: "Лебек, за тракстопом, в глубине за деревьями и складом",
    mapPoint: { x: 1238, y: 2048 }
  },
  MP_LG_01: {
    id: "MP_LG_01",
    description: "Легетт, напротив базы",
    mapPoint: cities.Leggett
  },
  MP_LG_02: {
    id: "MP_LG_02",
    description: "Легетт",
    mapPoint: cities.Leggett
  },
  MP_LG_UK_01: {
    id: "MP_LG_UK_01",
    description: "Легетт, перекрёсток напротив базы",
    mapPoint: cities.Leggett
  },
  MP_LP_BI_01: {
    id: "MP_LP_BI_01",
    description: "Лон-Пайн - Бишоп",
    mapPoint: { x: 1411, y: 1438 }
  },
  MP_LP_BI_04: {
    id: "MP_LP_BI_04",
    description: "Лон-Пайн - Бишоп",
    mapPoint: { x: 1411, y: 1438 }
  },
  MP_MD_01: {
    id: "MP_MD_01",
    description: "Минден",
    mapPoint: cities.Minden
  },
  MP_MD_02: {
    id: "MP_MD_02",
    description: "Минден",
    mapPoint: cities.Minden
  },
  MP_MD_03: {
    id: "MP_MD_03",
    description: "Минден, у южного выезда из города",
    mapPoint: { x: 1211, y: 860 }
  },
  MP_MD_04: {
    id: "MP_MD_04",
    description: "В Миндене",
    mapPoint: cities.Minden
  },
  MP_MJ_01: {
    id: "MP_MJ_01",
    description: "Мохаве, между въездом и выездом с базы",
    mapPoint: cities.Mojave
  },
  MP_MJ_02: {
    id: "MP_MJ_02",
    description: "Мохаве, напротив въезда на базу",
    mapPoint: cities.Mojave
  },
  MP_MJ_03: {
    id: "MP_MJ_03",
    description: "Мохаве, тракстоп",
    mapPoint: mapPoints.MojaveTruckStop
  },
  MP_MJ_04: {
    id: "MP_MJ_04",
    description: "Мохаве",
    mapPoint: mapPoints.MojaveTruckStop
  },
  MP_MJ_BS_01: {
    id: "MP_MJ_BS_01",
    description: "Мохаве - Барстоу",
    mapPoint: { x: 1570, y: 2021 }
  },
  MP_MJ_BS_02: {
    id: "MP_MJ_BS_02",
    description: "На обочине по дороге из Мохаве в Барстоу перед 2-мя мостами",
    mapPoint: { x: 1508, y: 2003 }
  },
  MP_MJ_LP_01: {
    id: "MP_MJ_LP_01",
    description: "Не доезжая тракстопа из Мохаве в Лон-Пайн, Red Rock Canyon",
    mapPoint: mapPoints.RedRockCanyon
  },
  MP_MJ_LP_02: {
    id: "MP_MJ_LP_02",
    description: "Мохаве - Лон-Пайн",
    mapPoint: mapPoints.RedRockCanyon
  },
  MP_MJ_LP_03: {
    id: "MP_MJ_LP_03",
    description: "Мохаве - Лон-Пайн",
    mapPoint: mapPoints.RedRockCanyon
  },
  MP_MJ_LP_04: {
    id: "MP_MJ_LP_04",
    description: "Мохаве - Лон-Пайн",
    mapPoint: mapPoints.RedRockCanyon
  },
  MP_MR_01: {
    id: "MP_MR_01",
    description: "Около въезда на базу Мерседа",
    mapPoint: cities.Merced
  },
  MP_MR_02: {
    id: "MP_MR_02",
    description: "Мерсед, на мосту, ведущему с базы, слева по ходу движения",
    mapPoint: cities.Merced
  },
  MP_MR_MT_01: {
    id: "MP_MR_MT_01",
    description: "Между Мерсед и Мантика",
    mapPoint: { x: 842, y: 1317 }
  },
  MP_MT_01: {
    id: "MP_MT_01",
    description: "Мантика, восточный въезд",
    mapPoint: { x: 812, y: 1228 }
  },
  MP_MT_02: {
    id: "MP_MT_02",
    description: "Около Мантики, немного в сторону Ми-Вук-Виллидж, справа, площадка у дома",
    mapPoint: cities.Manteca
  },
  MP_MT_03: {
    id: "MP_MT_03",
    description: "Мантика, немного в сторону Ми-Вук-Виллидж, у рыбного магазина с плакатом рекламы кваса",
    mapPoint: cities.Manteca
  },
  MP_MT_04: {
    id: "MP_MT_04",
    description: "Мантика, перед АЗС, не доезжая базы",
    mapPoint: { x: 799, y: 1223 }
  },
  MP_MT_05: {
    id: "MP_MT_05",
    description: "Мантика, двор автосервиса напротив въезда на базу",
    mapPoint: cities.Manteca
  },
  MP_MT_06: {
    id: "MP_MT_06",
    description: "Мантика, двор особняка напротив базы",
    mapPoint: { x: 782, y: 1221 }
  },
  MP_MT_07: {
    id: "MP_MT_07",
    description: "Мантика, склад около ж/д путей",
    mapPoint: cities.Manteca
  },
  MP_MT_09: {
    id: "MP_MT_09",
    description: "Мантика, у шоссе напротив базы",
    mapPoint: cities.Manteca
  },
  MP_MT_10: {
    id: "MP_MT_10",
    description: "Мантика, склад налево от въезда на базу",
    mapPoint: cities.Manteca
  },
  MP_MT_11: {
    id: "MP_MT_11",
    description: "Мантика, склад за базой",
    mapPoint: cities.Manteca
  },
  MP_MT_12: {
    id: "MP_MT_12",
    description: "Мантика",
    mapPoint: cities.Manteca
  },
  MP_MT_MW_01: {
    id: "MP_MT_MW_01",
    description: "Между Мантика и Ми-Вук-Виллидж",
    mapPoint: { x: 898, y: 1226 }
  },
  MP_MT_MW_02: {
    id: "MP_MT_MW_02",
    description: "Между Мантика и Ми-Вук-Виллидж",
    mapPoint: { x: 929, y: 1205 }
  },
  MP_MT_SR_01: {
    id: "MP_MT_SR_01",
    description: "Между Мантика и Сакраменто",
    mapPoint: mapPoints.SacramentoManteca
  },
  MP_MT_SR_02: {
    id: "MP_MT_SR_02",
    description: "Недалеко от Мантики в сторону Сакраменто, чуть в стороне от трассы",
    mapPoint: mapPoints.SacramentoManteca
  },
  MP_MT_SR_03: {
    id: "MP_MT_SR_03",
    description: "Между Мантика и Сакраменто",
    mapPoint: mapPoints.SacramentoManteca
  },
  MP_MW_01: {
    id: "MP_MW_01",
    description: "У въезда на базу Ми-Вук-Виллидж",
    mapPoint: cities.MiWukVillage
  },
  MP_MW_02: {
    id: "MP_MW_02",
    description: "Ми-Вук-Виллидж, напротив АЗС",
    mapPoint: cities.MiWukVillage
  },
  MP_Mc_Fr_01: {
    id: "MP_Mc_Fr_01",
    description: "Фресно - Мерсед, перед развязкой на тракстоп",
    mapPoint: { x: 1000, y: 1461 }
  },
  MP_Mc_Fr_02: {
    id: "MP_Mc_Fr_02",
    description: "Мерсед - Фресно, южнее выезда с тракстопа",
    mapPoint: { x: 986, y: 1464 }
  },
  MP_Motel_LA_LB_01: {
    id: "MP_Motel_LA_LB_01",
    description: "Мотель на тракстопе между Лебеком и Лос-Анджелесом",
    mapPoint: mapPoints.LebecSouthTruckStop
  },
  MP_Motel_OV_SB_01: {
    id: "MP_Motel_OV_SB_01",
    description: "Мотель на тракстопе между Окснардом и Санта-Барбарой",
    mapPoint: mapPoints.OxnardNorthTruckStop
  },
  MP_Motel_lb: {
    id: "MP_Motel_lb",
    description: "Мотель на тракстопе около Лебека",
    mapPoint: mapPoints.LebecNorthTruckStop
  },
  MP_Motel_pl: {
    id: "MP_Motel_pl",
    description: "Мотель на тракстопе около Палмдейла",
    mapPoint: cities.Palmdale
  },
  MP_OK_01: {
    id: "MP_OK_01",
    description: "Окленд, стоянка порта, въезд с моста Bay Bridge",
    mapPoint: { x: 478, y: 1121 }
  },
  MP_OK_02: {
    id: "MP_OK_02",
    description: "Окленд, стоянка порта, выезд на мост Bay Bridge",
    mapPoint: { x: 475, y: 1108 }
  },
  MP_OK_03: {
    id: "MP_OK_03",
    description: "Южнее Окленда, около развязки",
    mapPoint: { x: 583, y: 1222 }
  },
  MP_OK_04: {
    id: "MP_OK_04",
    description: "У въезда на разворот-развязку со стороны Окленда",
    mapPoint: { x: 557, y: 1212 }
  },
  MP_OL_01: {
    id: "MP_OL_01",
    description: "Орленд",
    mapPoint: cities.Orland
  },
  MP_OL_02: {
    id: "MP_OL_02",
    description: "Орленд",
    mapPoint: cities.Orland
  },
  MP_OL_04: {
    id: "MP_OL_04",
    description: "Орленд, у развязки, при движении в сторону Сакраменто",
    mapPoint: cities.Orland
  },
  MP_OL_05: {
    id: "MP_OL_05",
    description: "Орленд, напротив базы",
    mapPoint: cities.Orland
  },
  MP_OL_SR_01: {
    id: "MP_OL_SR_01",
    description: "Между Орленд и Сакраменто",
    mapPoint: { x: 663, y: 706 }
  },
  MP_OL_SR_02: {
    id: "MP_OL_SR_02",
    description: "Между Орлендом и поворотом на Сакраменто",
    mapPoint: { x: 663, y: 706 }
  },
  MP_OL_SR_03: {
    id: "MP_OL_SR_03",
    description: "Между Орленд и Сакраменто",
    mapPoint: { x: 663, y: 706 }
  },
  MP_OV_01: {
    id: "MP_OV_01",
    description: "Окснард, северное ответвление, около АЗС",
    mapPoint: mapPoints.OxnardPacificHwy
  },
  MP_OV_03: {
    id: "MP_OV_03",
    description: "Окснард, северное ответвление, около от ж/д путей",
    mapPoint: mapPoints.OxnardPacificHwy
  },
  MP_OV_05: {
    id: "MP_OV_05",
    description: "Окснард, северное ответвление, около ж/д путей",
    mapPoint: mapPoints.OxnardPacificHwy
  },
  MP_OV_06: {
    id: "MP_OV_06",
    description: "Окснард",
    mapPoint: cities.Oxnard
  },
  MP_OV_07: {
    id: "MP_OV_07",
    description: "Окснард, недалеко от офиса компании Flat Sole",
    mapPoint: cities.Oxnard
  },
  MP_OV_08: {
    id: "MP_OV_08",
    description: "Окснард, недалеко от офиса компании Flat Sole",
    mapPoint: cities.Oxnard
  },
  MP_OV_09: {
    id: "MP_OV_09",
    description: "Окснард, рядом с базой, напротив офиса",
    mapPoint: cities.Oxnard
  },
  MP_OV_10: {
    id: "MP_OV_10",
    description: "Окснард, напротив тракстопа",
    mapPoint: cities.Oxnard
  },
  MP_OV_11: {
    id: "MP_OV_11",
    description: "Около Окснарда",
    mapPoint: cities.Oxnard
  },
  MP_OV_LB_01: {
    id: "MP_OV_LB_01",
    description: "Между Окснард и Лебек",
    mapPoint: cities.Oxnard
  },
  MP_OV_LB_02: {
    id: "MP_OV_LB_02",
    description: "Между Окснард и Лебек",
    mapPoint: cities.Oxnard
  },
  MP_OV_LB_03: {
    id: "MP_OV_LB_03",
    description: "Около Окснарда",
    mapPoint: cities.Oxnard
  },
  MP_OV_SB_01: {
    id: "MP_OV_SB_01",
    description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом",
    mapPoint: { x: 1107, y: 2260 }
  },
  MP_OV_SB_02: {
    id: "MP_OV_SB_02",
    description: "Недалеко от пересечения Окснард - Санта-Барбара - Лебек",
    mapPoint: { x: 1062, y: 2291 }
  },
  MP_OV_SB_03: {
    id: "MP_OV_SB_03",
    description: "Недалеко от Окснарда со стороны Санта-Барбары, напротив лодочной станции",
    mapPoint: { x: 1008, y: 2286 }
  },
  MP_Office_BK_01: {
    id: "MP_Office_BK_01",
    description: "Офис в Бейкерсфилде",
    mapPoint: cities.Bakersfield
  },
  MP_Office_FR_01: {
    id: "MP_Office_FR_01",
    description: "Офис в Фресно",
    mapPoint: cities.Fresno
  },
  MP_Ok_Sr_01: {
    id: "MP_Ok_Sr_01",
    description: "Окленд - Сакраменто",
    mapPoint: { x: 605, y: 961 }
  },
  MP_Ok_Sr_02: {
    id: "MP_Ok_Sr_02",
    description: "Окленд - Сакраменто, чуть восточнее тракстопа",
    mapPoint: { x: 605, y: 961 }
  },
  MP_Oxnard_Bar_01: {
    id: "MP_Oxnard_Bar_01",
    description: "Бар на тракстопе в Окснарде",
    mapPoint: cities.Oxnard
  },
  MP_Oxnard_Motel_01: {
    id: "MP_Oxnard_Motel_01",
    description: "Мотель на тракстопе в Окснарде",
    mapPoint: cities.Oxnard
  },
  MP_PD_01: {
    id: "MP_PD_01",
    description: "Площадка перед въездом в базу Палмдейл",
    mapPoint: cities.Palmdale
  },
  MP_PD_02: {
    id: "MP_PD_02",
    description: "Палмдейл, напротив АЗС перед базой, площадка у домика",
    mapPoint: cities.Palmdale
  },
  MP_PD_03: {
    id: "MP_PD_03",
    description: "Палмдейл, площадка около шоссе у поворота к тракстопу",
    mapPoint: cities.Palmdale
  },
  MP_PD_05: {
    id: "MP_PD_05",
    description: "Палмдейл",
    mapPoint: cities.Palmdale
  },
  MP_PD_06: {
    id: "MP_PD_06",
    description: "Склад напротив тракстопа в Палмдейле",
    mapPoint: { x: 1439, y: 2154 }
  },
  MP_PD_08: {
    id: "MP_PD_08",
    description: "Севернее Палмдейла, у разворота где офис",
    mapPoint: { x: 1428, y: 2106 }
  },
  MP_PD_09: {
    id: "MP_PD_09",
    description: "Между Мохаве и Палмдейлом",
    mapPoint: { x: 1435, y: 2120 }
  },
  MP_PL_MJ_01: {
    id: "MP_PL_MJ_01",
    description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон",
    mapPoint: { x: 1405, y: 2008 }
  },
  MP_PL_MJ_02: {
    id: "MP_PL_MJ_02",
    description: "Между Палмдейлом и Мохаве, на разделительной",
    mapPoint: { x: 1392, y: 1999 }
  },
  MP_PS_01: {
    id: "MP_PS_01",
    description: "Напротив офиса в Паттерсоне, у северного переезда через водный канал",
    mapPoint: { x: 779, y: 1461 }
  },
  MP_PS_02: {
    id: "MP_PS_02",
    description: "Паттерсон, под мостом на дополнительной дороге между базой и офисом",
    mapPoint: cities.Patterson
  },
  MP_PS_03: {
    id: "MP_PS_03",
    description: "Паттерсон",
    mapPoint: cities.Patterson
  },
  MP_PS_04: {
    id: "MP_PS_04",
    description: "Паттерсон, дополнительная дорога со стороны офиса, на углу, у выезда с базы, около южного переезда через водный канал",
    mapPoint: cities.Patterson
  },
  MP_PS_06: {
    id: "MP_PS_06",
    description: "Паттерсон, напротив базы, под мостом",
    mapPoint: cities.Patterson
  },
  MP_PS_MT_01: {
    id: "MP_PS_MT_01",
    description: "Склад напротив тракстопа Паттерсона",
    mapPoint: cities.Patterson
  },
  MP_PS_MT_02: {
    id: "MP_PS_MT_02",
    description: "Паттерсон, около АЗС с противоположной стороны от тракстопа",
    mapPoint: mapPoints.PattersonNorthTruckStop
  },
  MP_RD_01: {
    id: "MP_RD_01",
    description: "Реддинг",
    mapPoint: cities.Redding
  },
  MP_RD_03: {
    id: "MP_RD_03",
    description: "Около Реддинга, немного в сторону Берни",
    mapPoint: cities.Redding
  },
  MP_RD_04: {
    id: "MP_RD_04",
    description: "Реддинг, у поворота на Орленд",
    mapPoint: cities.Redding
  },
  MP_RD_05: {
    id: "MP_RD_05",
    description: "Реддинг, западный въезд в город",
    mapPoint: { x: 604, y: 418 }
  },
  MP_RD_06: {
    id: "MP_RD_06",
    description: "Реддинг, около АЗС, на въезде со стороны Уивервилла",
    mapPoint: { x: 604, y: 418 }
  },
  MP_RD_BN_01: {
    id: "MP_RD_BN_01",
    description: "Смотровая площадка Берни",
    mapPoint: { x: 849, y: 331 }
  },
  MP_RD_BN_02: {
    id: "MP_RD_BN_02",
    description: "Около Реддинга, немного в сторону Берни",
    mapPoint: cities.Redding
  },
  MP_RD_OL_01: {
    id: "MP_RD_OL_01",
    description: "Между Реддинг и Орленд",
    mapPoint: { x: 652, y: 522 }
  },
  MP_RD_OL_02: {
    id: "MP_RD_OL_02",
    description: "Между Реддинг и Орленд",
    mapPoint: { x: 664, y: 567 }
  },
  MP_RD_WV_01: {
    id: "MP_RD_WV_01",
    description: "Реддинг - Уивервилл",
    mapPoint: { x: 511, y: 440 }
  },
  MP_RD_WV_02: {
    id: "MP_RD_WV_02",
    description: "Реддинг - Уивервилл",
    mapPoint: { x: 493, y: 428 }
  },
  MP_RD_WV_03: {
    id: "MP_RD_WV_03",
    description: "Реддинг - Уивервилл",
    mapPoint: { x: 522, y: 445 }
  },
  MP_RD_WV_04: {
    id: "MP_RD_WV_04",
    description: "Реддинг - Уивервилл",
    mapPoint: { x: 522, y: 445 }
  },
  MP_RE_01: {
    id: "MP_RE_01",
    description: "Рино, около АЗС",
    mapPoint: cities.Reno
  },
  MP_RE_02: {
    id: "MP_RE_02",
    description: "Рино, за базой",
    mapPoint: cities.Reno
  },
  MP_RE_03: {
    id: "MP_RE_03",
    description: "На разъезде у базы Рино, при подъезде со стороны Колфакса",
    mapPoint: cities.Reno
  },
  MP_RE_04: {
    id: "MP_RE_04",
    description: "Рино",
    mapPoint: cities.Reno
  },
  MP_RE_05: {
    id: "MP_RE_05",
    description: "По дороге из Рино в сторону Миндена",
    mapPoint: cities.Reno
  },
  MP_RE_06: {
    id: "MP_RE_06",
    description: "Рино - Колфакс, не доезжая тракстопа",
    mapPoint: { x: 1032, y: 579 }
  },
  MP_RE_MD_01: {
    id: "MP_RE_MD_01",
    description: "Между Рино и Минденом",
    mapPoint: mapPoints.RenoMinden
  },
  MP_RE_MD_02: {
    id: "MP_RE_MD_02",
    description: "Между Рино и Минденом, смотровая площадка",
    mapPoint: mapPoints.RenoMinden
  },
  MP_RE_MD_03: {
    id: "MP_RE_MD_03",
    description: "Рино, южный выезд",
    mapPoint: cities.Reno
  },
  MP_RE_MD_04: {
    id: "MP_RE_MD_04",
    description: "Между Рино и Минден",
    mapPoint: { x: 1179, y: 616 }
  },
  MP_RE_ST_01: {
    id: "MP_RE_ST_01",
    description: "Между Рино и Стэндиш",
    mapPoint: { x: 1144, y: 455 }
  },
  MP_RE_ST_02: {
    id: "MP_RE_ST_02",
    description: "На полпути от Стэндиша к Рино, не доезжая до тракстопа",
    mapPoint: { x: 1122, y: 421 }
  },
  MP_Room_Alturas_Bar: {
    id: "MP_Room_Alturas_Bar",
    description: "Бар около Альтураса",
    mapPoint: { x: 1172, y: 124 }
  },
  MP_Room_Bakersfield_Bar: {
    id: "MP_Room_Bakersfield_Bar",
    description: "Бар в Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_Room_Bakersfield_Bar02: {
    id: "MP_Room_Bakersfield_Bar02",
    description: "Бар в Бейкерсфилд",
    mapPoint: cities.Bakersfield
  },
  MP_Room_Ktlm_Atsc_Bar: {
    id: "MP_Room_Ktlm_Atsc_Bar",
    description: "Бар между Кетлмен-Сити и Атаскадеро",
    mapPoint: { x: 983, y: 1908 }
  },
  MP_Room_Ktlm_Ptrs_Bar: {
    id: "MP_Room_Ktlm_Ptrs_Bar",
    description: "Бар на тракстопе между Кетлмен-Сити и Паттерсоном",
    mapPoint: mapPoints.PattersonSouthTruckStop
  },
  MP_Room_SB_Atsc_Bar: {
    id: "MP_Room_SB_Atsc_Bar",
    description: "Бар на тракстопе между Санта-Барбарой и Атаскадеро",
    mapPoint: mapPoints.SantaBarbaraTruckStop
  },
  MP_Room_SC_LA_Bar: {
    id: "MP_Room_SC_LA_Bar",
    description: "Бар на тракстопе между Лос-Анджелес и Сан-Клементе",
    mapPoint: { x: 1540, y: 2538 }
  },
  MP_Room_SD_SC_Bar: {
    id: "MP_Room_SD_SC_Bar",
    description: "Бар на тракстопе между Сан-Клементе и Сан-Диего",
    mapPoint: mapPoints.SanClementeSouthTruckStop
  },
  MP_Room_sd_tem_02_bar: {
    id: "MP_Room_sd_tem_02_bar",
    description: "Бар на тракстопе около Сан-Диего, при движении в сторону Темекьюлы",
    mapPoint: { x: 1731, y: 2735 }
  },
  MP_SB_01: {
    id: "MP_SB_01",
    description: "Севернее Санта-Барбары, выезд с ближайшего разворота в сторону Окснарда",
    mapPoint: cities.SantaBarbara
  },
  MP_SB_02: {
    id: "MP_SB_02",
    description: "Санта-Барбара",
    mapPoint: cities.SantaBarbara
  },
  MP_SB_AT_01: {
    id: "MP_SB_AT_01",
    description: "Между Санта-Барбарой и Атаскадеро",
    mapPoint: { x: 840, y: 2143 }
  },
  MP_SB_AT_02: {
    id: "MP_SB_AT_02",
    description: "Между Санта-Барбарой и Атаскадеро",
    mapPoint: { x: 840, y: 2143 }
  },
  MP_SB_AT_03: {
    id: "MP_SB_AT_03",
    description: "Южнее Атаскадеро у закрытого поворота, при движении в сторону Санта-Барбары",
    mapPoint: { x: 796, y: 2063 }
  },
  MP_SB_AT_04: {
    id: "MP_SB_AT_04",
    description: "На подъезде к Атаскадеро с юга",
    mapPoint: { x: 787, y: 2056 }
  },
  MP_SC_01: {
    id: "MP_SC_01",
    description: "Сан-Клементе, южное направление, небольшая площадка у закрытого поворота",
    mapPoint: cities.SanClemente
  },
  MP_SC_02: {
    id: "MP_SC_02",
    description: "Около въезда на базу Сан-Клементе",
    mapPoint: cities.SanClemente
  },
  MP_SD_01: {
    id: "MP_SD_01",
    description: "Около выезда из Сан-Диего в сторону Лос-Анджелеса",
    mapPoint: { x: 1627, y: 2784 }
  },
  MP_SD_02: {
    id: "MP_SD_02",
    description: "Набережная Сан-Диего",
    mapPoint: { x: 1627, y: 2784 }
  },
  MP_SD_03: {
    id: "MP_SD_03",
    description: "Сан-Диего, напротив набережной",
    mapPoint: { x: 1626, y: 2815 }
  },
  MP_SD_04: {
    id: "MP_SD_04",
    description: "В Сан-Диего, южное направление, около Convention Center",
    mapPoint: cities.SanDiego
  },
  MP_SD_05: {
    id: "MP_SD_05",
    description: "Сан-Диего, около поворота с набережной",
    mapPoint: { x: 1633, y: 2828 }
  },
  MP_SD_06: {
    id: "MP_SD_06",
    description: "Сан-Диего",
    mapPoint: cities.SanDiego
  },
  MP_SD_07: {
    id: "MP_SD_07",
    description: "Сан-Диего",
    mapPoint: cities.SanDiego
  },
  MP_SD_SC_01: {
    id: "MP_SD_SC_01",
    description: "Между Сан-Диего и Сан-Клементе",
    mapPoint: { x: 1614, y: 2761 }
  },
  MP_SD_SC_02: {
    id: "MP_SD_SC_02",
    description: "Между Сан-Клементе и Сан-Диего",
    mapPoint: { x: 1579, y: 2713 }
  },
  MP_SD_SC_Motel: {
    id: "MP_SD_SC_Motel",
    description: "Мотель на тракстопе между Сан-Клементе и Сан-Диего",
    mapPoint: mapPoints.SanClementeSouthTruckStop
  },
  MP_SD_TM_01: {
    id: "MP_SD_TM_01",
    description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой",
    mapPoint: { x: 1702, y: 2742 }
  },
  MP_SD_TM_02: {
    id: "MP_SD_TM_02",
    description: "Между Темекьюлой и Сан-Диего",
    mapPoint: { x: 1680, y: 2660 }
  },
  MP_SD_Tem_Motel01: {
    id: "MP_SD_Tem_Motel01",
    description: "Мотель на тракстопе около Сан-Диего, при движении в сторону Темекьюлы",
    mapPoint: cities.SanDiego
  },
  MP_SF_01: {
    id: "MP_SF_01",
    description: "Сан-Франциско, в черте города",
    mapPoint: { x: 302, y: 1255 }
  },
  MP_SF_02: {
    id: "MP_SF_02",
    description: "Сан-Франциско, при въезде в город из Окленда",
    mapPoint: { x: 302, y: 1242 }
  },
  MP_SF_03: {
    id: "MP_SF_03",
    description: `Сан-Франциско, недалеко от въезда в город со стороны моста "Золотые ворота"`,
    mapPoint: { x: 279, y: 1198 }
  },
  MP_SF_04: {
    id: "MP_SF_04",
    description: "Недалеко от северного выезда из Сан-Франциско",
    mapPoint: cities.SanFrancisco
  },
  MP_SF_AA_01: {
    id: "MP_SF_AA_01",
    description: "Севернее Сан-Франциско",
    mapPoint: { x: 232, y: 1189 }
  },
  MP_SF_SJ_01: {
    id: "MP_SF_SJ_01",
    description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд",
    mapPoint: mapPoints.OaklandSanJose
  },
  MP_SF_SJ_02: {
    id: "MP_SF_SJ_02",
    description: "Между Сан-Франциско и Сан-Хосе",
    mapPoint: { x: 380, y: 1397 }

  },
  MP_SF_SJ_03: {
    id: "MP_SF_SJ_03",
    description: "Севернее Сан-Хосе, недалеко от поворота на тракстоп со стороны Окленда",
    mapPoint: mapPoints.OaklandSanJose
  },
  MP_SF_SJ_04: {
    id: "MP_SF_SJ_04",
    description: "Сан-Хосе, севернее базы, не доезжая тракстопа, рядом со зданием аэропорта",
    mapPoint: cities.SanJose
  },
  MP_SF_SZ_08: {
    id: "MP_SF_SZ_08",
    description: "Пасифика, центр города у жилых домов",
    mapPoint: cities.Pacifica
  },
  MP_SF_SZ_09: {
    id: "MP_SF_SZ_09",
    description: "Пасифика, в центре, напротив АЗС",
    mapPoint: cities.Pacifica
  },
  MP_SF_SZ_11: {
    id: "MP_SF_SZ_11",
    description: "Между Сан-Франциско и Санта-Круз",
    mapPoint: cities.SanFrancisco
  },
  MP_SF_UK_01: {
    id: "MP_SF_UK_01",
    description: "Мост около Юкайи",
    mapPoint: { x: 167, y: 889 }
  },
  MP_SF_UK_02: {
    id: "MP_SF_UK_02",
    description: "Между Сан-Франциско и Юкайя",
    mapPoint: { x: 183, y: 985 }
  },
  MP_SF_UK_03: {
    id: "MP_SF_UK_03",
    description: `Смотровая площадка у северного въезда на мост "Золотые ворота"`,
    mapPoint: { x: 213, y: 1065 }
  },
  MP_SJ_01: {
    id: "MP_SJ_01",
    description: "Сан-Хосе, около АЗС рядом с базой",
    mapPoint: { x: 591, y: 1453 }
  },
  MP_SJ_02: {
    id: "MP_SJ_02",
    description: "У поворота к базе Сан-Хосе, при движении в сторону Гринфилда",
    mapPoint: cities.SanJose
  },
  MP_SJ_03: {
    id: "MP_SJ_03",
    description: "Севернее Сан-Хосе, напротив АЗС",
    mapPoint: { x: 532, y: 1429 }
  },
  MP_SJ_GF_01: {
    id: "MP_SJ_GF_01",
    description: "Сан-Хосе - Гринфилд рядом с электростанцией",
    mapPoint: { x: 650, y: 1552 }
  },
  MP_SJ_GF_02: {
    id: "MP_SJ_GF_02",
    description: "Между Сан-Хосе и Гринфилд",
    mapPoint: { x: 650, y: 1552 }
  },
  MP_SJ_GF_03: {
    id: "MP_SJ_GF_03",
    description: "Между Гринфилдом и Сан-Хосе",
    mapPoint: { x: 674, y: 1588 }
  },
  MP_SR_01: {
    id: "MP_SR_01",
    description: "Недалеко от Сакраменто, сразу за развязкой",
    mapPoint: cities.Sacramento
  },
  MP_SR_02: {
    id: "MP_SR_02",
    description: "Сакраменто, у выезда с тракстопа",
    mapPoint: mapPoints.SacramentoTruckStop
  },
  MP_SR_03: {
    id: "MP_SR_03",
    description: "Недалеко от поворота от Сакраменто, при движении в сторону Орленда",
    mapPoint: cities.Sacramento
  },
  MP_SR_05: {
    id: "MP_SR_05",
    description: "Сакраменто, напротив базы, у съезда в сторону Колфакса",
    mapPoint: { x: 819, y: 857 }
  },
  MP_SS_02: {
    id: "MP_SS_02",
    description: "Сан-Симеон",
    mapPoint: cities.SanSimeon
  },
  MP_SS_AT_02: {
    id: "MP_SS_AT_02",
    description: "Атаскадеро, под мостом",
    mapPoint: cities.Atascadero
  },
  MP_ST_01: {
    id: "MP_ST_01",
    description: "Стэндиш, напротив выезда с базы",
    mapPoint: cities.Standish
  },
  MP_ST_02: {
    id: "MP_ST_02",
    description: "Стэндиш, напротив АЗС",
    mapPoint: cities.Standish
  },
  MP_ST_AL_01: {
    id: "MP_ST_AL_01",
    description: "Между Стэндиш и Альтурас",
    mapPoint: { x: 1200, y: 274 }
  },
  MP_ST_AL_02: {
    id: "MP_ST_AL_02",
    description: "При подъезде к базе Альтурас, при движении из Стэндиша",
    mapPoint: cities.Alturas
  },
  MP_SZ_02: {
    id: "MP_SZ_02",
    description: "Рино, у развязки со стороны Колфакса",
    mapPoint: cities.Reno
  },
  MP_SZ_SS_08: {
    id: "MP_SZ_SS_08",
    description: "Сан-Симион - Санта-Круз",
    mapPoint: { x: 409, y: 1694 }
  },
  MP_SZ_SS_09: {
    id: "MP_SZ_SS_09",
    description: "Между Санта-Круз и Сан-Симеон",
    mapPoint: { x: 425, y: 1747 }
  },
  MP_TM_01: {
    id: "MP_TM_01",
    description: "Южнее базы Темекьюла, при движении со стороны Сан-Диего",
    mapPoint: { x: 1692, y: 2583 }
  },
  MP_TM_02: {
    id: "MP_TM_02",
    description: "Темекьюла, в сторону Сан-Диего, небольшая стоянка в стороне от дороги",
    mapPoint: cities.Temecula
  },
  MP_UK_04: {
    id: "MP_UK_04",
    description: "Юкайя",
    mapPoint: cities.Ukiah
  },
  MP_VV_01: {
    id: "MP_VV_01",
    description: "Викторвилл, на въезде в город, не доезжая базы, под рекламным щитом",
    mapPoint: cities.Victorville
  },
  MP_VV_02: {
    id: "MP_VV_02",
    description: "Викторвилл, возле железнодорожных путей",
    mapPoint: cities.Victorville
  },
  MP_VV_LA_01: {
    id: "MP_VV_LA_01",
    description: "Между Викторвилл и Лос-Анджелес",
    mapPoint: { x: 1560, y: 2401 }
  },
  MP_VV_LA_03: {
    id: "MP_VV_LA_03",
    description: "Викторвилл, около тракстопа",
    mapPoint: mapPoints.VictorvilleTruckStop
  },
  MP_VV_LA_04: {
    id: "MP_VV_LA_04",
    description: "Между Викторвилл и Лос-Анджелес",
    mapPoint: { x: 1560, y: 2401 }
  },
  MP_VV_LA_05: {
    id: "MP_VV_LA_05",
    description: "Между Викторвилл и Лос-Анджелес",
    mapPoint: { x: 1560, y: 2401 }
  },
  MP_WV_01: {
    id: "MP_WV_01",
    description: "Уивервилл, у въезда в город, при движении со стороны Реддинга",
    mapPoint: cities.Weaverville
  },
  MP_WV_02: {
    id: "MP_WV_02",
    description: "Уивервилл, центр города",
    mapPoint: cities.Weaverville
  },
  MP_WV_03: {
    id: "MP_WV_03",
    description: "Уивервилл, центр города, напротив выезда с базы",
    mapPoint: cities.Weaverville
  },
  MP_WV_04: {
    id: "MP_WV_04",
    description: "Уивервилл, центр города",
    mapPoint: cities.Weaverville
  },
  MP_WV_05: {
    id: "MP_WV_05",
    description: "Уивервилл, центр города",
    mapPoint: cities.Weaverville
  },
  MP_WV_06: {
    id: "MP_WV_06",
    description: "Уивервилл",
    mapPoint: cities.Weaverville
  },
  MP_bar_BI_BR_01: {
    id: "MP_bar_BI_BR_01",
    description: "Бар на тракстопе между Бишопом и Бриджпортом",
    mapPoint: { x: 1301, y: 1147 }
  },
  MP_bar_BN_AL_01: {
    id: "MP_bar_BN_AL_01",
    description: "Бар около Берни, между Берни и Альтурасом",
    mapPoint: mapPoints.BurneyTruckStop
  },
  MP_bar_BR_MD_01: {
    id: "MP_bar_BR_MD_01",
    description: "Бар на тракстопе около Бриджпорта",
    mapPoint: mapPoints.BridgeportTruckStop
  },
  MP_bar_BS_01: {
    id: "MP_bar_BS_01",
    description: "Бар в Барстоу",
    mapPoint: cities.Barstow
  },
  MP_bar_CF_RN: {
    id: "MP_bar_CF_RN",
    description: "Бар на тракстопе севернее Колфакса",
    mapPoint: mapPoints.ColfaxNorthTruckStop
  },
  MP_bar_CF_SR: {
    id: "MP_bar_CF_SR",
    description: "Бар на тракстопе южнее Колфакса",
    mapPoint: { x: 897, y: 716 }
  },
  MP_bar_LA_TM_01: {
    id: "MP_bar_LA_TM_01",
    description: "Бар между Лос-Анджелес и Темекьюла",
    mapPoint: { x: 1608, y: 2421 }
  },
  MP_bar_LP_BI_01: {
    id: "MP_bar_LP_BI_01",
    description: "Бар на тракстопе между Бишопом и Лон-Пайн",
    mapPoint: { x: 1371, y: 1508 }
  },
  MP_bar_MJ_01: {
    id: "MP_bar_MJ_01",
    description: "Бар на тракстопе в Мохаве",
    mapPoint: mapPoints.MojaveTruckStop
  },
  MP_bar_MJ_BS_01: {
    id: "MP_bar_MJ_BS_01",
    description: "Бар между Мохаве и Барстоу",
    mapPoint: { x: 1598, y: 2011 }
  },
  MP_bar_MJ_LP_01: {
    id: "MP_bar_MJ_LP_01",
    description: "Бар между Мохаве и Лон-Пайн",
    mapPoint: { x: 1450, y: 1756 }
  },
  MP_bar_MT_MW_01: {
    id: "MP_bar_MT_MW_01",
    description: "Бар между Мантикой и Ми-Вук-Виллидж",
    mapPoint: { x: 950, y: 1139 }
  },
  MP_bar_Mr_Fr: {
    id: "MP_bar_Mr_Fr",
    description: "Бар на тракстопе около Мерседа",
    mapPoint: { x: 976, y: 1453 }
  },
  MP_bar_OL: {
    id: "MP_bar_OL",
    description: "Бар на тракстопе Орленда",
    mapPoint: { x: 695, y: 666 }
  },
  MP_bar_OkSc: {
    id: "MP_bar_OkSc",
    description: "Бар между Оклендом и развязкой на Сакраменто",
    mapPoint: { x: 591, y: 1003 }
  },
  MP_bar_Ok_01: {
    id: "MP_bar_Ok_01",
    description: "Бар на тракстопе между Оклендом и Мантикой",
    mapPoint: { x: 521, y: 1179 }
  },
  MP_bar_RD: {
    id: "MP_bar_RD",
    description: "Бар около Реддинга",
    mapPoint: { x: 634, y: 382 }
  },
  MP_bar_RE_MD: {
    id: "MP_bar_RE_MD",
    description: "Бар Миндена",
    mapPoint: { x: 1192, y: 753 }
  },
  MP_bar_RE_ST: {
    id: "MP_bar_RE_ST",
    description: "Бар на тракстопе между Стэндишем и Рино",
    mapPoint: { x: 1139, y: 426 }
  },
  MP_bar_SF_01: {
    id: "MP_bar_SF_01",
    description: "Бар в Сан-Франциско",
    mapPoint: cities.SanFrancisco
  },
  MP_bar_ST_AL_01: {
    id: "MP_bar_ST_AL_01",
    description: "Бар между Стэндишем и Альтурасом",
    mapPoint: { x: 1227, y: 342 }
  },
  MP_bar_SZ_SS: {
    id: "MP_bar_SZ_SS",
    description: "Бар между Сан-Симион и Санта-Круз",
    mapPoint: { x: 431, y: 1664 }
  },
  MP_bar_UK_01: {
    id: "MP_bar_UK_01",
    description: "Бар в Юкайя",
    mapPoint: { x: 155, y: 858 }
  },
  MP_bar_VV_LA_01: {
    id: "MP_bar_VV_LA_01",
    description: "Бар между Викторвилл и Лос-Анджелес",
    mapPoint: mapPoints.VictorvilleTruckStop
  },
  MP_bar_WV_01: {
    id: "MP_bar_WV_01",
    description: "Бар в Уивервилле",
    mapPoint: cities.Weaverville
  },
  MP_bar_eu_lgt_02: {
    id: "MP_bar_eu_lgt_02",
    description: "Бар тракстопа между Юрикой и Легеттом",
    mapPoint: mapPoints.LeggettTruckStop
  },
  MP_bar_eu_wv03: {
    id: "MP_bar_eu_wv03",
    description: "Бар между Юрика и Уивервилл",
    mapPoint: { x: 248, y: 343 }
  },
  MP_bar_lb: {
    id: "MP_bar_lb",
    description: "Бар на тракстопе около Лебека",
    mapPoint: mapPoints.LebecNorthTruckStop
  },
  MP_bar_scrt04: {
    id: "MP_bar_scrt04",
    description: "Бар на тракстопе западнее Сакраменто",
    mapPoint: mapPoints.SacramentoTruckStop
  },
  MP_bar_sf_sj_truckstop: {
    id: "MP_bar_sf_sj_truckstop",
    description: "Бар на тракстопе севернее Сан-Хосе",
    mapPoint: { x: 426, y: 1377 }
  },
  MP_bar_sj_gf_01: {
    id: "MP_bar_sj_gf_01",
    description: "Бар между Сан-Хосе и Гринфилд",
    mapPoint: { x: 651, y: 1582 }
  },
  MP_gas_sj_02: {
    id: "MP_gas_sj_02",
    description: "Сан-Хосе, около АЗС рядом с базой",
    mapPoint: cities.SanJose
  },
  MP_gs_BR_01: {
    id: "MP_gs_BR_01",
    description: "АЗС около базы Бриджпорта",
    mapPoint: cities.Bridgeport
  },
  MP_gs_LA_01: {
    id: "MP_gs_LA_01",
    description: "АЗС у выезда с базы Лос-Анджелес",
    mapPoint: cities.LosAngeles
  },
  MP_gs_Ok_01: {
    id: "MP_gs_Ok_01",
    description: "АЗС в Окленде",
    mapPoint: { x: 521, y: 1179 }
  },
  MP_gs_RE_01: {
    id: "MP_gs_RE_01",
    description: "АЗС в Рино",
    mapPoint: cities.Reno
  },
  MP_gs_UK_01: {
    id: "MP_gs_UK_01",
    description: "АЗС на тракстопе Юкайи",
    mapPoint: cities.Ukiah
  },
  MP_gs_VV_02: {
    id: "MP_gs_VV_02",
    description: "АЗС напротив базы Викторвилл",
    mapPoint: cities.Victorville
  },
  MP_motel_MJ_LP_01: {
    id: "MP_motel_MJ_LP_01",
    description: "Мотель между Мохаве и Лон-Пайн",
    mapPoint: { x: 1450, y: 1756 }
  },
  MP_motel_Mr_Fr: {
    id: "MP_motel_Mr_Fr",
    description: "Мотель между Мерсед и Фресно",
    mapPoint: { x: 974, y: 1449 }
  },
  MP_motel_Ok_01: {
    id: "MP_motel_Ok_01",
    description: "Мотель на тракстопе в Окленде, при движении в сторону Мантики",
    mapPoint: { x: 521, y: 1179 }
  },
  MP_motel_RD_01: {
    id: "MP_motel_RD_01",
    description: "Мотель на тракстопе в Реддинге",
    mapPoint: { x: 634, y: 382 }
  },
  MP_motel_VV_LA_01: {
    id: "MP_motel_VV_LA_01",
    description: "Мотель на тракстопе около Викторвилла",
    mapPoint: mapPoints.VictorvilleTruckStop
  },
  MP_motel_scrt04: {
    id: "MP_motel_scrt04",
    description: "Мотель между Колфаксом и Рино, при движении в сторону Рино",
    mapPoint: mapPoints.ColfaxNorthTruckStop
  },
  MP_office_BI_01: {
    id: "MP_office_BI_01",
    description: "Офис в Бишопе",
    mapPoint: cities.Bishop
  },
  MP_office_BN_01: {
    id: "MP_office_BN_01",
    description: "Офис в Берни",
    mapPoint: cities.Burney
  },
  MP_office_OL_01: {
    id: "MP_office_OL_01",
    description: "Офис в Орленде",
    mapPoint: cities.Orland
  },
  MP_office_OV_01: {
    id: "MP_office_OV_01",
    description: "Офис в Окснарде",
    mapPoint: cities.Oxnard
  },
  MP_office_Ptrs_01: {
    id: "MP_office_Ptrs_01",
    description: "Офис в Паттерсонe",
    mapPoint: { x: 779, y: 1461 }
  },
  MP_office_RE_01: {
    id: "MP_office_RE_01",
    description: "Офис в Рино",
    mapPoint: cities.Reno
  },
  MP_office_scrt_05: {
    id: "MP_office_scrt_05",
    description: "Офис в Сакраменто",
    mapPoint: cities.Sacramento
  },
  MP_repair_LA_LB: {
    id: "MP_repair_LA_LB",
    description: "СТО на тракстопе между Лебеком и Лос-Анджелесом",
    mapPoint: mapPoints.LebecSouthTruckStop
  },
  MP_repair_SB_AT: {
    id: "MP_repair_SB_AT",
    description: "СТО на тракстопе между Санта-Барбарой и Атаскадеро",
    mapPoint: mapPoints.SantaBarbaraTruckStop
  }
} as const satisfies Record<string, QuestLocation>;
