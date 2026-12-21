import type { Coordinates } from "./map";

interface QuestLocation {
  description: string
  mapPoint?: Coordinates
}

type QuestType = "passenger" | "parcel" | "trailer" | "other";
type QuestAcquisitionMethod = "radio" | "news" | "roadside" | "bar" | "newspaper" | "other";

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
  acquisition: QuestAcquisitionMethod
  locations: {
    acquisition: QuestLocation[]
    start: QuestLocation[]
    finish: QuestLocation[]
  }
  groupId?: QuestGroup["id"]
  blockers?: Quest["id"][]
  flags?: {
    shortAcquisitionTimer?: true
    shortDeliveryTimer?: true
    persistentObject?: true
    requiresMonsterCup?: true
    requiresBgPlus?: true
  }
  notes?: string
  walkthrough?: string
}
