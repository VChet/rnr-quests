export interface SPSVSectionInfo {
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

export type MissionType = "story" | "side" | "info" | "unknown";

export interface MissionLogEntry {
  id: string
  type: MissionType
  events: string[]
  completed: boolean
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

export interface DecodedSave {
  format: "Rig'n'Roll SPSV"
  saveVersion: string | null
  fileSize: number
  sections: SPSVSectionInfo[]
  scenarioFlags: Record<string, boolean | string>
  activeMissionPool: string[]
  missionPriorities: MissionPriority[]
  finishedMissionIds: string[]
  missionLog: MissionLogEntry[]
  journal: SaveJournalEntry[]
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
  statistics: {
    sideMissionsCompleted: number
    storyMissionsCompleted: number
  }
}
