import type { Quest } from ".";

type LocationType = keyof Quest["locations"];

export interface Coordinates {
  x: number
  y: number
}

export interface MapMarker {
  id: string
  quests: Quest[]
  type: LocationType | "multiple"
  description: string
  coords: Coordinates
}

export interface MapRoute {
  id: string
  target: Exclude<LocationType, "offer">
  from: Coordinates
  to: Coordinates
}
