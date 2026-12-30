import type { NonEmptyArray } from ".";
import type { Point } from "./map";

export interface QuestLocation {
  description: string
  mapPoint: Point
  /** In-game id */
  id?: string
}

type QuestType = "passenger" | "package" | "trailer" | "visit";
type QuestOfferMethod = "radio" | "news" | "roadside" | "bar" | "newspaper" | "visit";
export type QuestBlocker = Quest["id"] | Quest["id"][];

export interface QuestGroup {
  id: string
  title: string
  description?: string
}

export interface Quest {
  id: string
  title: string
  type: QuestType
  giver: string
  offer: QuestOfferMethod
  locations: {
    offer: NonEmptyArray<QuestLocation>
    pickup: QuestLocation | null
    finish: QuestLocation
  }
  groupId?: QuestGroup["id"]
  /** Starts next quest after completion */
  parentFor?: Quest["id"]
  blockers?: QuestBlocker[]
  flags?: {
    shortOfferTimer?: true
    shortDeliveryTimer?: true
    requiresMonsterCup?: true
    requiresBgPlus?: true
  }
  notes?: string
  walkthrough?: string
}
