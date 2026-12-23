import type { QuestLocation } from "@/types";
import type { Coordinates } from "@/types/map";

const cities = {
  Alturas: { x: 1206, y: 165 },
  Atascadero: { x: 765, y: 2004 },
  Bakersfield: { x: 1200, y: 1827 },
  Barstow: { x: 1672, y: 2100 },
  Bishop: { x: 1359, y: 1278 },
  Bridgeport: { x: 1269, y: 1065 },
  Burney: { x: 936, y: 237 },
  Colfax: { x: 939, y: 675 },
  Eureka: { x: 84, y: 414 },
  Fresno: { x: 1062, y: 1540 },
  Greenfield: { x: 705, y: 1658 },
  KettlemanCity: { x: 996, y: 1791 },
  Lebec: { x: 1290, y: 2124 },
  Leggett: { x: 90, y: 606 },
  LonePine: { x: 1401, y: 1605 },
  LosAngeles: { x: 1392, y: 2460 },
  Manteca: { x: 768, y: 1242 },
  Merced: { x: 963, y: 1374 },
  Minden: { x: 1182, y: 780 },
  MiWukVillage: { x: 1020, y: 1107 },
  Mojave: { x: 1386, y: 1947 },
  Oakland: { x: 500, y: 1146 },
  Orland: { x: 651, y: 621 },
  Oxnard: { x: 1182, y: 2289 },
  Pacifica: { x: 177, y: 1332 },
  Palmdale: { x: 1470, y: 2232 },
  Patterson: { x: 780, y: 1500 },
  Redding: { x: 642, y: 424 },
  Reno: { x: 1167, y: 549 },
  Sacramento: { x: 714, y: 868 },
  SanClemente: { x: 1558, y: 2670 },
  SanDiego: { x: 1647, y: 2855 },
  SanFrancisco: { x: 260, y: 1245 },
  SanJose: { x: 613, y: 1474 },
  SanSimeon: { x: 531, y: 1791 },
  SantaBarbara: { x: 915, y: 2223 },
  SantaCruz: { x: 312, y: 1629 },
  Standish: { x: 1182, y: 384 },
  Temecula: { x: 1674, y: 2532 },
  Ukiah: { x: 156, y: 819 },
  Victorville: { x: 1632, y: 2238 },
  Weaverville: { x: 363, y: 386 }
} as const satisfies Record<string, Coordinates>;

const cityPoints: Set<Coordinates> = new Set(Object.values(cities));
export function isCityPoint(point: Coordinates): boolean {
  return cityPoints.has(point);
}

const mapPoints = {
  BakersfieldJunction: { x: 1126, y: 1935 },
  BishopCity: { x: 1387, y: 1301 },
  BridgeportTruckStop: { x: 1222, y: 995 },
  BurneyTruckStop: { x: 1009, y: 195 },
  BurneyViewpoint: { x: 849, y: 331 },
  LebecNorthTruckStop: { x: 1255, y: 2071 },
  LebecOxnardLA: { x: 1348, y: 2327 },
  LebecSouthTruckStop: { x: 1314, y: 2256 },
  LeggettTruckStop: { x: 96, y: 533 },
  LonePineTruckStop: { x: 1371, y: 1508 },
  MojaveBarstow: { x: 1570, y: 2021 },
  MojaveTruckStop: { x: 1376, y: 1897 },
  MojaveWindmills: { x: 1324, y: 1856 },
  OaklandPort: { x: 475, y: 1108 },
  OaklandSanJose: { x: 362, y: 1377 },
  OaklandTruckStop: { x: 521, y: 1179 },
  OxnardNorthExit: { x: 1107, y: 2260 },
  OxnardNorthTruckStop: { x: 1089, y: 2285 },
  OxnardPacificHwy: { x: 1125, y: 2319 },
  PattersonNorthTruckStop: { x: 734, y: 1393 },
  PattersonSouthTruckStop: { x: 931, y: 1668 },
  RedRockCanyon: { x: 1441, y: 1789 },
  RenoColfax: { x: 1001, y: 608 },
  RenoMinden: { x: 1186, y: 659 },
  SacramentoManteca: { x: 723, y: 1076 },
  SacramentoTruckStop: { x: 775, y: 838 },
  SanClementeNorthTruckStop: { x: 1540, y: 2538 },
  SanClementeSouthTruckStop: { x: 1609, y: 2710 },
  SanFranciscoGoldenGate: { x: 211, y: 1129 },
  SanJoseTruckStop: { x: 426, y: 1377 },
  SantaBarbaraBoatStation: { x: 1008, y: 2286 },
  SantaBarbaraTruckStop: { x: 824, y: 2173 },
  SantaCruzBar: { x: 431, y: 1664 },
  StandishNorthTruckStop: { x: 1227, y: 342 },
  StandishSouthTruckStop: { x: 1139, y: 426 },
  VictorvilleTruckStop: { x: 1632, y: 2322 },
  WeavervilleRedding: { x: 498, y: 429 }
} as const satisfies Record<string, Coordinates>;

export const missionPoints = {
  LebecNorthTruckStopBar: {
    id: "MP_bar_lb",
    description: "Бар на тракстопе около Лебека",
    mapPoint: mapPoints.LebecNorthTruckStop
  },
  OaklandTruckStopBar: {
    id: "MP_bar_Ok_01",
    description: "Бар на тракстопе между Оклендом и Мантикой",
    mapPoint: mapPoints.OaklandTruckStop
  },
  PattersonNorthTruckStopBar: {
    id: "MP_Bar_Ptrs_Mn",
    description: "Бар на тракстопе чуть севернее Паттерсона",
    mapPoint: mapPoints.PattersonNorthTruckStop
  },
  MindenBar: {
    id: "MP_bar_RE_MD",
    description: "Бар Миндена",
    mapPoint: { x: 1192, y: 753 }
  },
  StandishSouthTruckStopBar: {
    id: "MP_bar_RE_ST",
    description: "Бар на тракстопе между Стэндишем и Рино",
    mapPoint: mapPoints.StandishSouthTruckStop
  },
  SanFranciscoBar: {
    id: "MP_bar_SF_01",
    description: "Бар в Сан-Франциско",
    mapPoint: cities.SanFrancisco
  },
  SanJoseNorthTruckStopBar: {
    id: "MP_bar_sf_sj_truckstop",
    description: "Бар тракстопа севернее Сан-Хосе",
    mapPoint: mapPoints.SanJoseTruckStop
  },
  BurneyTruckStop: {
    id: "MP_BN_AL_03",
    description: "Поворот на тракстоп между Берни и Альтурасом",
    mapPoint: mapPoints.BurneyTruckStop
  },
  BridgeportNorth: {
    id: "MP_BR_MD_02",
    description: "Севернее Бриджпорта",
    mapPoint: { x: 1233, y: 1020 }
  },
  MiWukVillageEast: {
    id: "MP_BR_MW_03",
    description: "Восточнее Ми-Вук-Виллидж",
    mapPoint: { x: 1083, y: 1086 }
  },
  LeggettBear: {
    id: "MP_EU_LG_01",
    description: "Не доезжая Легетта, площадка с медведем перед кемпингом",
    mapPoint: mapPoints.LeggettTruckStop
  },
  EurekaCity: {
    id: "MP_EU_02",
    description: "Юрика, центр города, после поворота",
    mapPoint: cities.Eureka
  },
  EurekaTruckStop: {
    id: "MP_EU_WV_01",
    description: "Пригород Юрики, в сторону Уивервилля",
    mapPoint: { x: 263, y: 352 }
  },
  FresnoKettleman: {
    id: "MP_FR_KM_05",
    description: "Фресно - Кетлмен-Сити, после СТО",
    mapPoint: { x: 1047, y: 1742 }
  },
  LosAngelesWarehouse: {
    id: "MP_LA_02",
    description: "Лос-Анджелес, у выезда с базы",
    mapPoint: { x: 1428, y: 2498 }
  },
  SanClementeTemeculaLosAngelesJunction: {
    id: "MP_LA_05",
    description: "На разъезде Сан-Клементе-Темекьюла-ЛА",
    mapPoint: { x: 1475, y: 2410 }
  },
  LebecOutskirts: {
    id: "MP_LB_02",
    description: "Лебек, за тракстопом, в глубине за деревьями и складом",
    mapPoint: { x: 1238, y: 2048 }
  },
  MojaveWarehouse: {
    id: "MP_MJ_02",
    description: "Мохаве, напротив въезда на базу",
    mapPoint: cities.Mojave
  },
  MojaveTruckStop: {
    id: "MP_MJ_03",
    description: "Мохаве, тракстоп",
    mapPoint: mapPoints.MojaveTruckStop
  },
  OaklandPort: {
    id: "MP_OK_01",
    description: "Окленд, стоянка порта, въезд с моста Bay Bridge",
    mapPoint: mapPoints.OaklandPort
  },
  OrlandWarehouse: {
    id: "MP_OL_05",
    description: "Орленд, напротив базы",
    mapPoint: cities.Orland
  },
  OxnardNorthExit: {
    id: "MP_OV_SB_01",
    description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом",
    mapPoint: mapPoints.OxnardNorthExit
  },
  OxnardBar: {
    id: "MP_Oxnard_Bar_01",
    description: "Бар на тракстопе в Окснарде",
    mapPoint: cities.Oxnard
  },
  PalmdaleOffice: {
    id: "MP_PD_08",
    description: "Севернее Палмдейла, у разворота где офис",
    mapPoint: { x: 1428, y: 2106 }
  },
  RenoGasStation: {
    id: "MP_RE_01",
    description: "Рино, у заправки",
    mapPoint: cities.Reno
  },
  RenoColfax: {
    id: "MP_RE_06",
    description: "На разделительной между Рино и Колфаксом, не доезжая тракстопа",
    mapPoint: { x: 1032, y: 579 }
  },
  RenoMindenViewpoint: {
    id: "MP_RE_MD_02",
    description: "Между Рино и Минденом, смотровая площадка",
    mapPoint: mapPoints.RenoMinden
  },
  AlturasTruckStopBar: {
    id: "MP_Room_Alturas_Bar",
    description: "Бар около Альтураса",
    mapPoint: { x: 1172, y: 124 }
  },
  SanClementeNorthTruckStopBar: {
    id: "MP_Room_SC_LA_Bar",
    description: "Бар на тракстопе между ЛА и Сан-Клементе",
    mapPoint: mapPoints.SanClementeNorthTruckStop
  },
  SanClementeSouthTruckStopBar: {
    id: "MP_Room_SD_SC_Bar",
    description: "Бар на тракстопе между Сан-Клементе и Сан-Диего",
    mapPoint: mapPoints.SanClementeSouthTruckStop
  },
  SanDiegoWaterfront: {
    id: "MP_SD_03",
    description: "Сан-Диего, напротив набережной",
    mapPoint: { x: 1626, y: 2815 }
  },
  SanDiegoWaterfrontTurn: {
    id: "MP_SD_05",
    description: "Сан-Диего, около поворота с набережной",
    mapPoint: { x: 1633, y: 2828 }
  },
  SanClementeSanDiegoMotel: {
    id: "MP_SD_SC_Motel",
    description: "Мотель на тракстопе между Сан-Клементе и Сан-Диего",
    mapPoint: mapPoints.SanClementeSouthTruckStop
  },
  SanDiegoTemeculaJunction: {
    id: "MP_SD_TM_01",
    description: "Сан-Диего - Темекьюла в начале развязки, напротив площадки со стоянкой",
    mapPoint: { x: 1702, y: 2742 }
  },
  SanJoseOaklandTurn: {
    id: "MP_SF_SJ_01",
    description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд",
    mapPoint: mapPoints.OaklandSanJose
  },
  SanJoseNorthGasStation: {
    id: "MP_SJ_03",
    description: "Севернее Сан-Хосе, напротив АЗС",
    mapPoint: cities.SanJose
  },
  SanJoseGreenfieldPowerPlant: {
    id: "MP_SJ_GF_01",
    description: "Сан-Хосе - Гринфилд рядом с электростанцией",
    mapPoint: { x: 650, y: 1552 }
  },
  Sacramento: {
    id: "MP_SR_05",
    description: "Сакраменто, напротив базы, у съезда в сторону Колфакса",
    mapPoint: { x: 819, y: 857 }
  },
  StandishWarehouse: {
    id: "MP_ST_01",
    description: "Стэндиш, напротив выезда с базы",
    mapPoint: cities.Standish
  },
  SanSimeonSantaCruz: {
    id: "MP_SZ_SS_08",
    description: "Сан-Симион - Санта-Круз",
    mapPoint: { x: 409, y: 1694 }
  },
  TemeculaWarehouse: {
    id: "MP_TM_01",
    description: "Недалеко от базы Темекьюла (со стороны Сан-Диего)",
    mapPoint: { x: 1681, y: 2566 }
  }
} as const satisfies Record<string, QuestLocation>;

export const locations = { ...cities, ...mapPoints };
