import { onScopeDispose, ref, watch } from "vue";
import { useDebounceFn, useEventListener, useIntervalFn } from "@vueuse/core";
import type { Session } from "@supabase/supabase-js";
import { convertToMs } from "@/helpers/format";
import { DEFAULT_STORE, normalizePlayerStore, usePlayerStore, type PlayerStore } from "@/stores/player";
import { supabase } from "./supabase";

type SyncStatus = "guest" | "loading" | "syncing" | "synced" | "error";
type SyncRunState = "idle" | "running" | "requested";

interface SyncBaseline {
  json: string
  updatedAt: string | null
}

export const syncStatus = ref<SyncStatus>("guest");

let store: ReturnType<typeof usePlayerStore>;
let isStarted: boolean = false;
let syncRunState: SyncRunState = "idle";
let isDirty: boolean = false;

/** Current userId */
let userId: string | null = null;
/**
 * User with queued initialization.
 * `null` - signed-out session
 * `undefined` - no pending initialization
 */
let pendingUserId: string | null | undefined;
/** Fetched userId  */
let loadedUserId: string | null = null;

let accessToken: string | null = null;
let sessionGeneration: number = 0;

const SYNC_INTERVAL = convertToMs(1, "minutes");
const SYNC_DEBOUNCE = convertToMs(3, "seconds");

let scheduleSync: () => void;
let syncBaseline: SyncBaseline = {
  json: "",
  updatedAt: null
};

function isCurrentSession(generation: number, id: string): boolean {
  return sessionGeneration === generation && userId === id;
}
function hasPendingSync(): boolean {
  return syncRunState === "requested";
}

function mergeGuestData(local: PlayerStore, remote: PlayerStore): PlayerStore {
  const localSettingsChanged = JSON.stringify(local.settings) !== JSON.stringify(DEFAULT_STORE.settings);

  return normalizePlayerStore({
    ...remote,
    completedQuests: [...new Set([...remote.completedQuests, ...local.completedQuests])],
    openedGroups: [...new Set([...remote.openedGroups, ...local.openedGroups])],
    settings: localSettingsChanged ? local.settings : remote.settings
  });
}

/** Fetch and initialize data for the current session */
async function handleSession(session: Session | null, generation: number): Promise<void> {
  /** Ignore a queued callback if another auth event has already replaced it */
  if (generation !== sessionGeneration) return;

  if (!session) {
    userId = null;
    pendingUserId = undefined;
    loadedUserId = null;
    syncBaseline = { json: "", updatedAt: null };
    isDirty = false;
    syncStatus.value = "guest";
    return;
  }

  const { id } = session.user;
  // Auth events do not require reloading user data
  if (loadedUserId === id) return;

  userId = id;
  syncStatus.value = "loading";

  const { data: remote, error } = await supabase
    .from("player_data")
    .select("data, updated_at")
    .eq("user_id", userId)
    .maybeSingle();

  // The user may have signed out or switched accounts while the request was running
  if (!isCurrentSession(generation, id)) return;
  if (error) throw error;

  const local = store.getSnapshot();

  if (!remote) {
    // No remote record exists yet - upload the local snapshot
    syncBaseline = { json: "", updatedAt: null };
    isDirty = true;
  } else {
    const cloud = normalizePlayerStore(remote.data);
    const merged = mergeGuestData(local, cloud);

    syncBaseline = {
      json: JSON.stringify(cloud),
      updatedAt: remote.updated_at
    };

    store.replaceStore(merged);
    isDirty = JSON.stringify(merged) !== syncBaseline.json;
  }

  loadedUserId = id;

  if (isDirty) {
    await syncNow();
  } else {
    syncStatus.value = "synced";
  }
}

/** Upload local data */
export async function syncNow(): Promise<void> {
  // Do not sync guest data or data belonging to a session that hasn't loaded yet
  if (!userId || loadedUserId !== userId) return;

  if (syncRunState !== "idle") {
    // Merge concurrent requests into a single follow-up sync
    syncRunState = "requested";
    return;
  }

  syncRunState = "running";
  syncStatus.value = "syncing";

  try {
    // Check for cloud changes before uploading local data
    const { data: remote, error: readError } = await supabase
      .from("player_data")
      .select("data, updated_at")
      .eq("user_id", userId)
      .maybeSingle();

    if (!isCurrentSession(sessionGeneration, userId)) return;
    if (readError) throw readError;

    // Fetch and use cloud changes if there are no local changes
    if (remote && remote.updated_at !== syncBaseline.updatedAt) {
      if (!isDirty) {
        const cloud = normalizePlayerStore(remote.data);
        store.replaceStore(cloud);
        syncBaseline.json = JSON.stringify(cloud);
      }
      syncBaseline.updatedAt = remote.updated_at;
    }

    const snapshot = store.getSnapshot();
    const snapshotJson = JSON.stringify(snapshot);

    // Nothing changed since the last successful upload
    if (snapshotJson === syncBaseline.json) {
      isDirty = false;
      syncStatus.value = "synced";
      return;
    }

    const { data, error } = await supabase
      .from("player_data")
      .upsert(
        { user_id: userId, data: snapshot, updated_at: new Date().toISOString() },
        { onConflict: "user_id" }
      )
      .select("updated_at")
      .single();

    if (!isCurrentSession(sessionGeneration, userId)) return;
    if (error) throw error;

    syncBaseline = {
      json: snapshotJson,
      updatedAt: data.updated_at
    };

    // Check if local data has changed during the upload
    isDirty = JSON.stringify(store.getSnapshot()) !== snapshotJson;
    syncStatus.value = isDirty ? "syncing" : "synced";
    if (isDirty) scheduleSync();
  } catch (error) {
    // Ignore error from an obsolete session
    if (!isCurrentSession(sessionGeneration, userId)) return;

    console.error("Player sync failed:", error);
    syncStatus.value = "error";
    isDirty = true;
  } finally {
    const shouldSyncAgain = hasPendingSync();
    syncRunState = "idle";
    if (shouldSyncAgain) scheduleSync();
  }
}

/** Attempt upload when the page is about to be closed */
function saveBeforeExit(): void {
  if (!userId || !accessToken || !isDirty || syncRunState !== "idle") return;

  const snapshot = store.getSnapshot();
  const body = {
    user_id: userId,
    data: snapshot,
    updated_at: new Date().toISOString()
  };
  const options = {
    method: "POST",
    keepalive: true,
    headers: {
      "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify(body)
  };
  fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/player_data?on_conflict=user_id`, options)
    .then((response) => {
      if (!response.ok) console.error("Final player sync failed:", response.status);
    })
    .catch((error) => { console.error("Final player sync failed:", error); });
}

export function startStoreSync(): void {
  if (isStarted || typeof window === "undefined") return;

  isStarted = true;
  store = usePlayerStore();
  scheduleSync = useDebounceFn(syncNow, SYNC_DEBOUNCE);

  // Watch local store changes and schedule an upload
  watch(
    () => JSON.stringify(store.data.value),
    (json) => {
      if (!loadedUserId) return;
      isDirty = json !== syncBaseline.json;
      if (isDirty) scheduleSync();
    },
    { flush: "post" }
  );

  // Watch auth state change
  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    accessToken = session?.access_token ?? null;
    const nextUserId = session?.user.id ?? null;

    // Avoid duplicate initializations for the same pending authenticated user
    if (pendingUserId !== undefined && nextUserId === pendingUserId) return;

    const generation = ++sessionGeneration;
    pendingUserId = nextUserId;

    /**
     * Defer Supabase requests until the auth callback has returned.
     * Calling other Supabase methods directly inside onAuthStateChange can interfere with its internal auth lock.
     */
    window.setTimeout(() => {
      handleSession(session, generation)
        .catch((error) => {
          if (generation !== sessionGeneration) return;
          console.error("Player initialization failed:", error);
          syncStatus.value = "error";
        })
        .finally(() => {
          if (generation === sessionGeneration) pendingUserId = undefined;
        });
    }, 0);
  });

  // Periodic sync
  const interval = useIntervalFn(() => {
    if (loadedUserId) syncNow();
  }, SYNC_INTERVAL);

  useEventListener(document, "visibilitychange", () => {
    if (document.visibilityState === "hidden") syncNow();
  });

  useEventListener(window, "pagehide", saveBeforeExit);

  onScopeDispose(() => {
    // Invalidate pending callbacks and asynchronous requests
    sessionGeneration++;

    interval.pause();
    subscription.unsubscribe();

    isStarted = false;
    userId = null;
    pendingUserId = undefined;
    loadedUserId = null;
    accessToken = null;
    isDirty = false;
    syncStatus.value = "guest";
    // Cancel a queued follow-up, but let an already running request finish its finally block
    if (syncRunState === "requested") syncRunState = "running";
  });
}
