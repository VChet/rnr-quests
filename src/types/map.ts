import type { Quest } from ".";

type LocationType = keyof Quest["locations"];
type MarkerType = LocationType | "union";

export interface Coordinates {
  x: number
  y: number
}

export interface MapMarker {
  id: string
  quests: Quest[]
  type: MarkerType
  description: string
  coords: Coordinates
}

export interface MapRoute {
  id: string
  type: "to-start" | "to-finish"
  from: Coordinates
  to: Coordinates
}
