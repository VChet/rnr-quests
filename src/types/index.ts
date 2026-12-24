import type { Coordinates } from "./map";

export interface QuestLocation {
  description: string
  /** In-game id */
  id?: string
  mapPoint?: Coordinates
}

type QuestType = "passenger" | "parcel" | "trailer" | "other";
type QuestOfferMethod = "radio" | "news" | "roadside" | "bar" | "newspaper" | "other";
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
    offer: QuestLocation[]
    pickup: [] | [QuestLocation]
    finish: [QuestLocation]
  }
  groupId?: QuestGroup["id"]
  /** Starts next quest after completion */
  parentFor?: Quest["id"]
  blockers?: QuestBlocker[]
  flags?: {
    shortOfferTimer?: true
    shortDeliveryTimer?: true
    persistentObject?: true
    requiresMonsterCup?: true
    requiresBgPlus?: true
  }
  notes?: string
  walkthrough?: string
}
