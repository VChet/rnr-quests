import type { Quest } from "./quests";

export interface Point {
  x: number
  y: number
}
export interface Size {
  width: number
  height: number
}
export interface Viewport extends Point, Size {}

type LocationType = keyof Quest["locations"];
export interface MapMarker {
  id: string
  quests: Quest[]
  type: LocationType | "multiple"
  description: string
  coords: Point
}
export interface MapRoute {
  id: string
  target: Exclude<LocationType, "offer">
  from: Point
  to: Point
}
