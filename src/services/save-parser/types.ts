export interface SpsvSectionInfo {
  name: string
  offset: number
  flags: number
  byteLength: number
}

export interface GameDate {
  year: number
  month: number
  day: number
  hour: number
  minute: number
}

export interface GameDateFields {
  year: number | null
  month: number | null
  day: number | null
  hour: number | null
  minute: number | null
}

export interface MissionPriority {
  missionId: string
  priority: number
}

export interface MissionOrderLink {
  missionName: string
  organiserName: string
}

export interface NewspaperTender {
  date: GameDateFields
  destination: string | null
  multiplier: number | null
  bases: string[]
}

export interface NewspaperBigRaceAnnouncement {
  seriesId: string | null
  source: string | null
  destination: string | null
  leagueId: number | null
  stageId: number | null
  prizeMoney: number | null
  rating: number | null
  date: GameDateFields
}

export type MissionKind = "story" | "side" | "unknown";

export interface MissionLogEntry {
  id: string
  kind: MissionKind
  events: string[]
  completed: boolean
}

export interface RewardData {
  estimatedMoney: number | null
  actualMoney: number | null
}

export interface SaveOrder {
  id: string | null
  type: string
  status: string | null
  important: boolean | null
  description: string | null
  customerName: string | null
  raceName: string | null
  sourcePoint: string | null
  pickupPoint: string | null
  destinationPoint: string | null
  missionState: number | null
  reward: RewardData | null
  forfeit: RewardData | null
}

export interface OrderTypeSummary {
  count: number
  completed: number
  actualRewards: number
}

export interface SaveJournalMacro {
  key: string
  namespace: string | null
  locref: string | null
  value: string | null
  simpleText: string | null
}

export interface SaveJournalEntry {
  date: GameDate | null
  namespace: string | null
  locref: string | null
  macros: SaveJournalMacro[]
}

export interface AlbumEntry {
  date: GameDate | null
  description: string | null
  text: string | null
  material: string | null
  unlocked: boolean | null
}

export interface RatingEntry {
  id: string
  rating: number
}

export interface SaveStatistics {
  standardDeliveries: number
  sideMissionsCompleted: number
  storyMissionsCompleted: number
  missionCompletionsLogged: number
  competitionWins: number
  bigRaceFirstPlaces: number
  totalRecordedRewards: number
  recordedRewardsByType: Record<string, number>
  ordersByType: Record<string, OrderTypeSummary>
}

export interface DecodedSave {
  format: "Rig'n'Roll SPSV"
  saveVersion: string | null
  fileSize: number
  sections: SpsvSectionInfo[]
  scenarioStageRaw: string | null
  scenarioFlags: Record<string, boolean | string>
  scenarioVariables: Record<string, boolean | string>
  activeMissionPool: string[]
  missionPriorities: MissionPriority[]
  missionOrderLinks: MissionOrderLink[]
  finishedMissionIds: string[]
  missionLog: MissionLogEntry[]
  orders: SaveOrder[]
  journal: SaveJournalEntry[]
  album: AlbumEntry[]
  newspaper: {
    tenders: NewspaperTender[]
    bigRaceAnnouncements: NewspaperBigRaceAnnouncement[]
  }
  bigRace: {
    firstTime: boolean | null
    monsterCupPassed: boolean | null
    seriesHigh: number | null
    seriesLow: number | null
    lastScheduled: GameDate | null
    nextRace: GameDate | null
  } | null
  ratings: {
    live: RatingEntry | null
    againstNpcs: RatingEntry[]
  }
  statistics: SaveStatistics
}

export interface AchievementMilestone {
  threshold: number
  title: string
  description: string
}

export interface AchievementProgress {
  id: string
  category: "delivery" | "earnings" | "missions" | "racing"
  title: string
  icon: string
  value: number
  unit: string
  unlocked: AchievementMilestone[]
  next: AchievementMilestone | null
  progressToNext: number
}
