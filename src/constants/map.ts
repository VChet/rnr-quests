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

const locations = {
  BurneyBar: { x: 1009, y: 195 },
  BurneyViewpoint: { x: 849, y: 331 },
  LebecTruckStop: { x: 1255, y: 2071 },
  LeggettTruckStop: { x: 96, y: 533 },
  LonePineTruckStop: { x: 1371, y: 1508 },
  MantecaSacramento: { x: 723, y: 1076 },
  MojaveWindmills: { x: 1324, y: 1856 },
  OaklandPort: { x: 475, y: 1108 },
  OaklandTruckStop: { x: 521, y: 1179 },
  OxnardNorthExit: { x: 1107, y: 2260 },
  OxnardNorthTruckStop: { x: 1089, y: 2285 },
  OxnardPacificHwy: { x: 1125, y: 2319 },
  PattersonNorthTruckStop: { x: 734, y: 1393 },
  PattersonSouthTruckStop: { x: 931, y: 1668 },
  SanFranciscoGoldenGate: { x: 211, y: 1129 },
  SanJoseTruckStop: { x: 426, y: 1377 },
  SantaBarbaraBoatStation: { x: 1008, y: 2286 },
  SantaBarbaraTruckStop: { x: 824, y: 2173 },
  SantaCruzBar: { x: 431, y: 1664 },
  StandishTruckStop: { x: 1227, y: 342 }
} as const satisfies Record<string, Coordinates>;

export default { ...cities, ...locations };
