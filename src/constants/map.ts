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
  AlturasCenter: {
    id: "MP_AL_06",
    description: "Альтурас, центр города",
    mapPoint: cities.Alturas
  },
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
  BishopSouth: {
    id: "MP_BI_01",
    description: "Бишоп, южный въезд в город (у автобусной остановки)",
    mapPoint: { x: 1387, y: 1350 }
  },
  BishopCity: {
    id: "MP_BI_02",
    description: "Бишоп, центр города, около гостиницы",
    mapPoint: mapPoints.BishopCity
  },
  BishopCafe: {
    id: "MP_BI_03",
    description: "Бишоп, центр города, напротив кафе",
    mapPoint: mapPoints.BishopCity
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
  BarstowWarehouse: {
    id: "MP_BS_01",
    description: "У самого въезда на базу Барстоу",
    mapPoint: cities.Barstow
  },
  EurekaTurn: {
    id: "MP_EU_02",
    description: "Юрика, центр города, после поворота",
    mapPoint: cities.Eureka
  },
  EurekaCenter: {
    id: "MP_EU_03",
    description: "Юрика, центр города",
    mapPoint: cities.Eureka
  },
  LeggettBear: {
    id: "MP_EU_LG_01",
    description: "Не доезжая Легетта, площадка с медведем перед кемпингом",
    mapPoint: mapPoints.LeggettTruckStop
  },
  EurekaTruckStop: {
    id: "MP_EU_WV_01",
    description: "Пригород Юрики, в сторону Уивервилля",
    mapPoint: { x: 263, y: 352 }
  },
  FresnoKettlemanConstruction: {
    id: "MP_FR_KM_04",
    description: "Фресно - Кетлмен-Сити, у закрытой части строящейся дороги",
    mapPoint: { x: 1114, y: 1623 }
  },
  FresnoKettleman: {
    id: "MP_FR_KM_05",
    description: "Фресно - Кетлмен-Сити, после СТО",
    mapPoint: { x: 1047, y: 1742 }
  },
  VictorvilleGasStation: {
    id: "MP_gs_VV_02",
    description: "Викторвилл, заправка напротив базы",
    mapPoint: cities.Victorville
  },
  KettlemanEast: {
    id: "MP_KM_01",
    description: "Чуть восточнее выезда с базы Кетлмен-Сити",
    mapPoint: cities.KettlemanCity
  },
  KettlemanAtascadero: {
    id: "MP_KM_AT_02",
    description: "Кетлмен-Сити - Атаскадеро",
    mapPoint: { x: 867, y: 1905 }
  },
  LosAngelesLebecTunnelExit: {
    id: "MP_LA_01",
    description: "Выезд из тоннеля при повороте на Лебек со стороны ЛА",
    mapPoint: mapPoints.LebecOxnardLA
  },
  LosAngelesWarehouse: {
    id: "MP_LA_02",
    description: "Лос-Анджелес, у выезда с базы",
    mapPoint: { x: 1428, y: 2498 }
  },
  SanClementeTemeculaLosAngelesJunction: {
    id: "MP_LA_05",
    description: "На разъезде Сан-Клементе-Темекьюла-ЛА",
    mapPoint: { x: 1417, y: 2409 }
  },
  LebecPalmdale: {
    id: "MP_LA_LB_03",
    description: "Недалеко от Лебека в сторону Палмдейла",
    mapPoint: { x: 1372, y: 2195 }
  },
  LosAngelesSanClemente: {
    id: "MP_LA_SC_02",
    description: "Лос-Анджелес - Сан-Клементе, с другой стороны от тракстопа",
    mapPoint: { x: 1525, y: 2539 }
  },
  LebecNorthTruckStopExit: {
    id: "MP_LB_01",
    description: "Лебек, небольшой домик между тракстопом и базой",
    mapPoint: cities.Lebec
  },
  LebecOutskirts: {
    id: "MP_LB_02",
    description: "Лебек, за тракстопом, в глубине за деревьями и складом",
    mapPoint: { x: 1238, y: 2048 }
  },
  MindenSouth: {
    id: "MP_MD_03",
    description: "Минден, у южного выезда из города",
    mapPoint: { x: 1211, y: 860 }
  },
  MojaveWarehouse: {
    id: "MP_MJ_01",
    description: "Мохаве, между въездом и выездом с базы",
    mapPoint: cities.Mojave
  },
  MojaveWarehouseEntry: {
    id: "MP_MJ_02",
    description: "Мохаве, напротив въезда на базу",
    mapPoint: cities.Mojave
  },
  MojaveTruckStop: {
    id: "MP_MJ_03",
    description: "Мохаве, тракстоп",
    mapPoint: mapPoints.MojaveTruckStop
  },
  VictorvilleTruckStopMotel: {
    id: "MP_motel_VV_LA_01",
    description: "Тракстоп около Викторвилла, мотель",
    mapPoint: mapPoints.VictorvilleTruckStop
  },
  MantecaAutoService: {
    id: "MP_MT_05",
    description: "Мантика, двор автосервиса напротив въезда на базу",
    mapPoint: cities.Manteca
  },
  MantecaMansion: {
    id: "MP_MT_06",
    description: "Мантика, двор особняка напротив базы",
    mapPoint: cities.Manteca
  },
  MantecaRailwayWarehouse: {
    id: "MP_MT_07",
    description: "Мантика, склад около ж/д путей",
    mapPoint: cities.Manteca
  },
  MantecaWarehouse: {
    id: "MP_MT_11",
    description: "Мантика, склад за базой",
    mapPoint: cities.Manteca
  },
  MiWukVillageWarehouse: {
    id: "MP_MW_01",
    description: "У въезда на базу Ми-Вук-Виллидж",
    mapPoint: cities.MiWukVillage
  },
  BishopOffice: {
    id: "MP_office_BI_01",
    description: "Бишоп, у офиса",
    mapPoint: cities.Bishop
  },
  FresnoOffice: {
    id: "MP_Office_FR_01",
    description: "Фресно, у офиса",
    mapPoint: cities.Fresno
  },
  OaklandPort: {
    id: "MP_OK_01",
    description: "Окленд, стоянка порта, въезд с моста Bay Bridge",
    mapPoint: mapPoints.OaklandPort
  },
  OaklandRoundaboutEntrance: {
    id: "MP_OK_04",
    description: "У въезда на разворот-развязку со стороны Окленда",
    mapPoint: { x: 557, y: 1212 }
  },
  OaklandSacramentoEastTruckStop: {
    id: "MP_Ok_Sr_02",
    description: "Между Оклендом и Сакраменто, чуть восточнее тракстопа",
    mapPoint: { x: 605, y: 961 }
  },
  OrlandWarehouse: {
    id: "MP_OL_05",
    description: "Орленд, напротив базы",
    mapPoint: cities.Orland
  },
  OxnardGasStation: {
    id: "MP_OV_01",
    description: "Окснард, северное ответвление, около АЗС",
    mapPoint: mapPoints.OxnardPacificHwy
  },
  Oxnard: {
    id: "MP_OV_11",
    description: "Около Окснарда",
    mapPoint: cities.Oxnard
  },
  OxnardNorthExit: {
    id: "MP_OV_SB_01",
    description: "Окснард, северный выезд, у поворота на Лебек, под рекламным щитом",
    mapPoint: mapPoints.OxnardNorthExit
  },
  SantaBarbaraBoatStation: {
    id: "MP_OV_SB_03",
    description: "Недалеко от Окснарда со стороны Санта-Барбары (напротив лодочной станции)",
    mapPoint: mapPoints.SantaBarbaraBoatStation
  },
  OxnardBar: {
    id: "MP_Oxnard_Bar_01",
    description: "Бар на тракстопе в Окснарде",
    mapPoint: cities.Oxnard
  },
  PalmdaleWarehouse: {
    id: "MP_PD_01",
    description: "Площадка перед въездом в базу Палмдейл",
    mapPoint: cities.Palmdale
  },
  PalmdaleOffice: {
    id: "MP_PD_08",
    description: "Севернее Палмдейла, у разворота где офис",
    mapPoint: { x: 1428, y: 2106 }
  },
  MojaveRangeEntrance: {
    id: "MP_PL_MJ_01",
    description: "Южнее Мохаве, недалеко от отдельно стоящего мотеля, у закрытого въезда на полигон",
    mapPoint: cities.Mojave
  },
  PattersonTruckStopWarehouse: {
    id: "MP_PS_MT_01",
    description: "Склад напротив тракстопа Паттерсона",
    mapPoint: cities.Patterson
  },
  ReddingCenter: {
    id: "MP_RD_05",
    description: "Реддинг, центр города",
    mapPoint: cities.Redding
  },
  BurneyViewpoint: {
    id: "MP_RD_BN_01",
    description: "Смотровая площадка Берни",
    mapPoint: mapPoints.BurneyViewpoint
  },
  ReddingWeaverville: {
    id: "MP_RD_WV_01",
    description: "Между Уивервиллом и Реддингом",
    mapPoint: mapPoints.WeavervilleRedding
  },
  RenoGasStation: {
    id: "MP_RE_01",
    description: "Рино, у заправки",
    mapPoint: cities.Reno
  },
  RenoWarehouse: {
    id: "MP_RE_02",
    description: "Рино, за базой",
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
  RenoSouthExit: {
    id: "MP_RE_MD_03",
    description: "Рино, южный выезд",
    mapPoint: cities.Reno
  },
  StandishReno: {
    id: "MP_RE_ST_02",
    description: "На полпути от Стэндиша к Рино, не доезжая до тракстопа",
    mapPoint: { x: 1122, y: 421 }
  },
  AlturasTruckStopBar: {
    id: "MP_Room_Alturas_Bar",
    description: "Бар около Альтураса",
    mapPoint: { x: 1172, y: 124 }
  },
  KettlemanPattersonTruckStopBar: {
    id: "MP_Room_Ktlm_Ptrs_Bar",
    description: "Бар на тракстопе между Кетлмен-Сити и Паттерсоном",
    mapPoint: mapPoints.PattersonSouthTruckStop
  },
  SanClementeNorthTruckStopBar: {
    id: "MP_Room_SC_LA_Bar",
    description: "Бар на тракстопе между Лос-Анджелес и Сан-Клементе",
    mapPoint: mapPoints.SanClementeNorthTruckStop
  },
  SanClementeSouthTruckStopBar: {
    id: "MP_Room_SD_SC_Bar",
    description: "Бар на тракстопе между Сан-Клементе и Сан-Диего",
    mapPoint: mapPoints.SanClementeSouthTruckStop
  },
  SanClementeWarehouse: {
    id: "MP_SC_02",
    description: "Около въезда на базу Сан-Клементе",
    mapPoint: cities.SanClemente
  },
  SanDiegoNorth: {
    id: "MP_SD_01",
    description: "Около выезда из Сан-Диего в сторону Лос-Анджелеса",
    mapPoint: { x: 1627, y: 2784 }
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
  SanClementeSanDiego: {
    id: "MP_SD_SC_02",
    description: "Между Сан-Клементе и Сан-Диего",
    mapPoint: { x: 1579, y: 2713 }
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
  SanFranciscoOaklandEntry: {
    id: "MP_SF_02",
    description: "Сан-Франциско, при въезде в город из Окленда",
    mapPoint: cities.SanFrancisco
  },
  SanJoseOaklandTurn: {
    id: "MP_SF_SJ_01",
    description: "Севернее Сан-Хосе, немного не доезжая поворота на Окленд",
    mapPoint: mapPoints.OaklandSanJose
  },
  GoldenGateNorthViewpoint: {
    id: "MP_SF_UK_03",
    description: `Смотровая площадка у северного въезда на мост "Золотые ворота"`,
    mapPoint: { x: 194, y: 1030 }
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
  TemeculaFromSanDiego: {
    id: "MP_TM_01",
    description: "Южнее базы Темекьюла (со стороны Сан-Диего)",
    mapPoint: { x: 1692, y: 2583 }
  },
  TemeculaToSanDiego: {
    id: "MP_TM_02",
    description: "Темекьюла, в сторону Сан-Диего, небольшая стоянка в стороне от дороги",
    mapPoint: cities.Temecula
  }
} as const satisfies Record<string, QuestLocation>;

export const locations = { ...cities, ...mapPoints };
