interface MapPoint {
  x: number
  y: number
}
interface QuestLocation {
  description: string
  mapPoint?: MapPoint
  screenshot?: string
}

type QuestType = "passenger" | "parcel" | "trailer" | "other";
type QuestAcquisitionMethod = "radio" | "news" | "roadside" | "bar" | "other";

export interface QuestGroup {
  id: string
  title: string
  description?: string
}

export interface Quest {
  id: string
  title: string
  type: QuestType
  giver: string | null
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
    requiresStoryCompletion?: true
    requiresMonsterCup?: true
    requiresBgPlus?: true
  }
  notes?: string
  walkthrough?: string
}
