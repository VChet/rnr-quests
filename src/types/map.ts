import type { Quest } from ".";

type LocationType = keyof Quest["locations"];

export interface Coordinates {
  x: number
  y: number
}

export interface MapMarker {
  id: string
  quests: Quest[]
  type: LocationType | "union"
  description: string
  coords: Coordinates
}

export interface MapRoute {
  id: string
  target: Exclude<LocationType, "acquisition">
  from: Coordinates
  to: Coordinates
}
