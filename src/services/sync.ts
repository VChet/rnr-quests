import { onScopeDispose, ref, watch } from "vue";
import { useDebounceFn, useEventListener, useIntervalFn } from "@vueuse/core";
import type { Session } from "@supabase/supabase-js";
import { convertToMs } from "@/helpers/format";
import { createSyncConflict, mergeGuestData, type SyncConflict } from "@/helpers/sync";
import { normalizePlayerStore, usePlayerStore, type PlayerStore } from "@/stores/player";
import { supabase } from "./supabase";

type SyncStatus = "guest" | "loading" | "syncing" | "synced" | "error";
type SyncRunState = "idle" | "running" | "requested";
type ConflictResolution = "local" | "cloud";

type ConflictResolver = (conflict: SyncConflict) => Promise<ConflictResolution>;

interface SyncBaseline {
  json: string
  updatedAt: string | null
}

interface RemotePlayerData {
  data: PlayerStore
  updated_at: string
}

const SYNC_INTERVAL = convertToMs(1, "minutes");
const SYNC_DEBOUNCE = convertToMs(3, "seconds");

const EMPTY_BASELINE: SyncBaseline = { json: "", updatedAt: null };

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

let scheduleSync: () => void;
let resolveConflict: ConflictResolver | undefined;
let syncBaseline: SyncBaseline = { ...EMPTY_BASELINE };

function isCurrentSession(generation: number, id: string): boolean {
  return sessionGeneration === generation && userId === id;
}
function hasPendingSync(): boolean {
  return syncRunState === "requested";
}

function preferCloudData(cloud: PlayerStore, updatedAt: string): void {
  syncBaseline = { json: JSON.stringify(cloud), updatedAt };
  isDirty = false;
  store.replaceStore(cloud);
  syncStatus.value = "synced";
}
function preferLocalData(cloud: PlayerStore, updatedAt: string): void {
  syncBaseline = { json: JSON.stringify(cloud), updatedAt };
  isDirty = true;
}

/** Fetch the latest cloud snapshot */
async function fetchRemoteData(id: string) {
  const { data, error } = await supabase
    .from("player_data")
    .select("data, updated_at")
    .eq("user_id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

/**
 * Reconcile a remote snapshot with local data.
 * Returns true when the current sync should stop (cloud selected or session obsolete).
 */
async function reconcileRemoteData(remote: RemotePlayerData, generation: number, id: string): Promise<boolean> {
  if (!remote) {
    // The remote row may have been deleted after initialization.
    // Resetting the baseline forces the local snapshot to be uploaded again.
    if (syncBaseline.updatedAt !== null) {
      syncBaseline = { ...EMPTY_BASELINE };
      isDirty = true;
    }
    return false;
  }

  if (remote.updated_at === syncBaseline.updatedAt) return false;

  const cloud = normalizePlayerStore(remote.data);
  const cloudJson = JSON.stringify(cloud);

  // Ignore a remote snapshot older than the last successfully synchronized one
  const isCloudNewer = !syncBaseline.updatedAt || remote.updated_at > syncBaseline.updatedAt;
  if (!isCloudNewer) return false;

  const local = store.getSnapshot();
  const localJson = JSON.stringify(local);

  // Both sides already contain the same data
  if (localJson === cloudJson) {
    syncBaseline = { json: cloudJson, updatedAt: remote.updated_at };
    isDirty = false;
    return false;
  }
  // Local data is unchanged: accept the newer cloud version automatically
  if (localJson === syncBaseline.json) {
    preferCloudData(cloud, remote.updated_at);
    return true;
  }
  // Both sides changed since the last common baseline
  if (!resolveConflict) throw new Error("Sync conflict resolver is not initialized");
  const resolution = await resolveConflict(createSyncConflict(cloud, local));
  // The user may have signed out or switched accounts while the dialog was open
  if (!isCurrentSession(generation, id)) return true;

  if (resolution === "cloud") {
    preferCloudData(cloud, remote.updated_at);
    return true;
  }

  preferLocalData(cloud, remote.updated_at);
  return false;
}

/** Upload the current local snapshot if it differs from the cloud baseline */
async function uploadLocalData(id: string, generation: number): Promise<void> {
  const snapshot = store.getSnapshot();
  const snapshotJson = JSON.stringify(snapshot);

  if (snapshotJson === syncBaseline.json) {
    isDirty = false;
    syncStatus.value = "synced";
    return;
  }

  const { data, error } = await supabase
    .from("player_data")
    .upsert(
      { user_id: id, data: snapshot, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    )
    .select("updated_at")
    .single();

  if (!isCurrentSession(generation, id)) return;
  if (error) throw error;

  syncBaseline = {
    json: snapshotJson,
    updatedAt: data.updated_at
  };

  // Local data may have changed while the upload was in progress
  isDirty = JSON.stringify(store.getSnapshot()) !== snapshotJson;
  syncStatus.value = isDirty ? "syncing" : "synced";

  if (isDirty) scheduleSync();
}

/** Fetch and initialize data for the current session */
async function handleSession(session: Session | null, generation: number): Promise<void> {
  if (generation !== sessionGeneration) return;

  if (!session) {
    userId = null;
    pendingUserId = undefined;
    loadedUserId = null;
    syncBaseline = { ...EMPTY_BASELINE };
    isDirty = false;
    syncStatus.value = "guest";
    return;
  }

  const { id } = session.user;
  // Auth events do not require reloading data for an already initialized user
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
    syncBaseline = { ...EMPTY_BASELINE };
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

/** Synchronize local and cloud data. Concurrent calls are coalesced into one follow-up run */
export async function syncNow(): Promise<void> {
  if (!userId || loadedUserId !== userId) return;

  const id = userId;
  const generation = sessionGeneration;

  if (syncRunState !== "idle") {
    // Merge concurrent requests into a single follow-up sync
    syncRunState = "requested";
    return;
  }

  syncRunState = "running";
  syncStatus.value = "syncing";

  try {
    const remote = await fetchRemoteData(id);
    if (!isCurrentSession(generation, id) || !remote) return;

    const shouldStop = await reconcileRemoteData(remote, generation, id);
    if (shouldStop) return;

    await uploadLocalData(id, generation);
  } catch (error) {
    if (!isCurrentSession(generation, id)) return;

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
  if (
    !userId ||
    loadedUserId !== userId ||
    !accessToken ||
    !isDirty ||
    syncRunState !== "idle"
  ) { return; }

  const id = userId;
  const snapshot = store.getSnapshot();
  const url = new URL(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/player_data`);
  url.searchParams.set("user_id", `eq.${id}`);
  const headers = {
    "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    "Authorization": `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    "Prefer": "return=minimal"
  };

  // Update only if the remote row still matches our baseline.
  // If another device has already changed it, this request updates zero rows.
  if (syncBaseline.updatedAt !== null) {
    url.searchParams.set("updated_at", `eq.${syncBaseline.updatedAt}`);

    fetch(url, {
      method: "PATCH",
      keepalive: true,
      headers, body: JSON.stringify({ data: snapshot, updated_at: new Date().toISOString() })
    }).then((response) => {
      if (!response.ok) console.error("Final player sync failed:", response.status);
    }).catch((error) => {
      console.error("Final player sync failed:", error);
    });

    return;
  }

  // When there was no baseline, insert only if the row still does not exist.
  // Never overwrite a row that another device may have created in the meantime.
  url.searchParams.set("on_conflict", "user_id");

  const body = {
    user_id: id,
    data: snapshot,
    updated_at: new Date().toISOString()
  };

  fetch(url, {
    method: "POST",
    keepalive: true,
    headers: {
      ...headers,
      Prefer: "resolution=ignore-duplicates,return=minimal"
    },
    body: JSON.stringify(body)
  }).then((response) => {
    if (!response.ok) console.error("Final player sync failed:", response.status);
  }).catch((error) => { console.error("Final player sync failed:", error); });
}

export function startStoreSync(conflictResolver: ConflictResolver): void {
  if (isStarted || typeof window === "undefined") return;

  isStarted = true;
  store = usePlayerStore();
  resolveConflict = conflictResolver;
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
        .finally(() => { if (generation === sessionGeneration) pendingUserId = undefined; });
    }, 0);
  });

  // Periodic sync
  const interval = useIntervalFn(() => { if (loadedUserId) syncNow(); }, SYNC_INTERVAL);

  useEventListener(document, "visibilitychange", () => { if (document.visibilityState === "hidden") syncNow(); });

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
    resolveConflict = undefined;
    syncBaseline = { ...EMPTY_BASELINE };
    syncStatus.value = "guest";
    // Cancel a queued follow-up, but let an already running request finish its finally block
    if (hasPendingSync()) syncRunState = "running";
  });
}
