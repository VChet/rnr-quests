import type { Quest } from "@/types/quests";

/**
 * Explicitly reviewed differences between the current tracker scope and the
 * extracted game data. Keep this list small and remove entries when reconciled.
 */
export const gameQuestCoverage = {
  // These are playable game missions not represented as tracker quests yet.
  missingFromTracker: [
    "altman_4=straus",
    "dnm=HK1-1",
    "dnm=HK2-1"
  ],
  // This tracker entry is manually modeled although its organizer has no type.
  trackerOnly: ["qDineev=qUFO1"]
} as const;

/**
 * The tracker intentionally points this quest at the selected bar rather than
 * the LiveDialogChannel point from the mission XML.
 */
export const offerPointOverrides: Record<string, readonly string[]> = {
  // The game offer channel offers this job at one point; the tracker intentionally
  // lets the player find it at the available bars instead.
  "altman_4=poezd": [
    "MP_bar_CF_RN",
    "MP_bar_CF_SR",
    "MP_bar_OL",
    "MP_bar_RD",
    "MP_bar_RE_ST",
    "MP_bar_ST_AL_01",
    "MP_bar_scrt04"
  ],
  "altman_4=most": ["MP_bar_RD"]
};

/**
 * Known offer-method difference: the game channel is a live-dialog trigger,
 * while the tracker exposes the mission through the newspaper flow.
 */
export const offerMethodOverrides: Record<string, Quest["offer"]> = {
  "altman_4=poezd": "newspaper"
};
