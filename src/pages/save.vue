<template>
  <main class="container main-container save-page">
    <header>
      <h1>Просмотр сохранения</h1>
      <p>Выберите файл сохранения Rig'n'Roll в формате SPSV. Файл обрабатывается в браузере и не отправляется на сервер.</p>
    </header>

    <section class="card">
      <button type="button" :disabled="isLoading" @click="importFile()">
        <icon-folder-open />
        <span v-if="isLoading">Чтение файла…</span>
        <span v-else>{{ save ? "Выбрать другой файл" : "Выбрать файл сохранения" }}</span>
      </button>
      <p v-if="save && fileName">
        {{ fileName }} · {{ formatBytes(save.fileSize) }}
      </p>
      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>
    </section>

    <template v-if="save">
      <section class="statistics">
        <h2>Сводка</h2>
        <dl>
          <div v-for="stat in summaryStats" :key="stat.label" class="card">
            <dt class="subtitle">
              {{ stat.label }}
            </dt>
            <dd>{{ stat.value }}</dd>
          </div>
        </dl>
      </section>

      <section v-if="cleanupPlan || cleanupErrorMessage" class="save-cleanup">
        <h2>Очистка сохранения</h2>
        <p class="subtitle">
          Из органайзера удаляются только завершенные обычные доставки.
          Связанные с ними записи журнала удаляются только если относятся к началу или завершению соответствующей доставки.
        </p>
        <p class="subtitle">
          Сюжетные задания, незавершенные доставки и соревнования не затрагиваются.
        </p>
        <div v-if="cleanupPlan" class="card">
          <dl class="cleanup-stats">
            <div>
              <dt>Завершенные обычные доставки</dt>
              <dd>
                {{ cleanupPlan.report.orders.removable }}
                <span class="subtitle">из {{ cleanupPlan.report.orders.total }}</span>
              </dd>
            </div>
            <div>
              <dt>Записи журнала событий к удалению</dt>
              <dd>
                {{ cleanupPlan.report.journal.removable }}
                <span class="subtitle">из {{ cleanupPlan.report.journal.total }}</span>
              </dd>
            </div>
          </dl>

          <p v-if="cleanupPlan.report.orders.removable === 0" class="subtitle">
            Подходящих завершенных обычных доставок не найдено. Файл уже очищен или не содержит таких записей.
          </p>
          <p class="subtitle">
            Размер, бинарные секции и смещения сохраняются, удаляемые XML-фрагменты заполняются пробелами.
          </p>
          <button
            type="button"
            :disabled="isCleaning || cleanupPlan.report.orders.removable === 0"
            @click="downloadCleanedSave"
          >
            {{ isCleaning ? "Проверка и подготовка файла…" : "Скачать очищенное сохранение" }}
          </button>
        </div>
        <p v-if="cleanupErrorMessage" class="error">
          Не удалось подготовить очистку: {{ cleanupErrorMessage }}
        </p>
      </section>

      <section v-if="difference.size">
        <h2>Обновление данных на сайте</h2>
        <p class="subtitle">
          В сохранении следующие задания уже выполнены, но на сайте не отмечены как завершенные
        </p>
        <div class="card">
          <p>{{ stringifyQuests([...difference]) }}</p>
          <button type="button" @click="dialogRef?.open">
            Отметить выполненными
          </button>
        </div>
      </section>

      <section class="quests-table">
        <h2>Задания из сохранения</h2>
        <p class="subtitle">
          Состояния берутся из списков активных заданий и журнала миссий.
          Провал определяется по событиям журнала с признаками declined или expired.
          Если ID совпадает с каталогом сайта, рядом отображается название задания.
        </p>
        <div v-if="missions.length" class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Задание</th>
                <th>Тип</th>
                <th>Состояние</th>
                <th>События журнала</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="mission in missions" :key="mission.id">
                <th scope="row">
                  <div class="inline">
                    {{ mission.title }}
                    <icon-puzzle
                      v-if="mission.flags?.requiresBgPlus"
                      style="color: var(--purple);"
                      title="Требуется BGPlus"
                    />
                    <icon-tir
                      v-if="mission.flags?.requiresMonsterCup"
                      style="color: var(--purple);"
                      title="Дополнение Большие гонки"
                    />
                  </div>
                  <code>{{ mission.id }}</code>
                </th>
                <td>{{ mission.type }}</td>
                <td class="status" :class="mission.status">
                  {{ statusLabels[mission.status] }}
                </td>
                <td>{{ mission.events.join(", ") || "—" }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="subtitle">
          В сохранении нет записей об активных или зарегистрированных в журнале заданиях.
        </p>
      </section>

      <section>
        <h2>Данные сохранения</h2>
        <ul class="data-groups">
          <li v-for="group in dataGroups" :key="group.title">
            <accordion>
              <template #summary>
                {{ group.title }}
                <span v-if="group.count" class="subtitle">({{ group.count }})</span>
              </template>
              <pre class="raw-data">{{ formatJSON(group.value) }}</pre>
            </accordion>
          </li>
        </ul>
      </section>
    </template>
    <confirm-dialog
      ref="dialogElement"
      title="Отметить задания выполненными?"
      :message="stringifyQuests([...difference])"
      confirm-text="Подтвердить"
      @confirm="markQuestsCompleted"
    />
  </main>
</template>
<script setup lang="ts">
import { computed, ref, useTemplateRef } from "vue";
import { useFileDialog, whenever } from "@vueuse/core";
import { IconFolderOpen, IconPuzzle, IconTir } from "@tabler/icons-vue";
import { toast } from "vue-sonner";
import { formatBytes, NumberFormatter } from "@/helpers/format";
import { getQuestData, questKeys } from "@/helpers/quests";
import {
  applySaveCleanup,
  createSaveCleanupPlan,
  decodeSPSV,
  getMissionsFromSave,
  type DecodedSave,
  type MissionStatus,
  type SaveCleanupPlan
} from "@/services/save-parser";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types/quests";
import Accordion from "@/components/accordion.vue";
import ConfirmDialog from "@/components/confirm-dialog.vue";

definePage({ name: "Просмотр сохранения" });

const save = ref<DecodedSave | null>(null);
const originalBytes = ref<Uint8Array | null>(null);
const cleanupPlan = ref<SaveCleanupPlan | null>(null);
const cleanupErrorMessage = ref<string>("");
const isCleaning = ref<boolean>(false);
const fileName = ref<string>("");
const isLoading = ref<boolean>(false);
const errorMessage = ref<string>("");
const { open: importFile, files } = useFileDialog({ accept: ".spsv", multiple: false });
whenever(files, async ({ 0: file }) => {
  isLoading.value = true;
  errorMessage.value = "";
  cleanupErrorMessage.value = "";
  save.value = null;
  originalBytes.value = null;
  cleanupPlan.value = null;
  fileName.value = file.name;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const decoded = await decodeSPSV(bytes);
    originalBytes.value = bytes;
    save.value = decoded;
    try {
      cleanupPlan.value = createSaveCleanupPlan(bytes, decoded.sections);
    } catch (error) {
      cleanupErrorMessage.value = error instanceof Error ? error.message : String(error);
    }
  } catch (error) {
    fileName.value = "";
    errorMessage.value = error instanceof Error ? error.message : String(error);
  } finally {
    isLoading.value = false;
  }
});

const missions = computed(() => save.value ? getMissionsFromSave(save.value) : []);
const statusLabels: Record<MissionStatus, string> = {
  completed: "Выполнено",
  failed: "Провалено",
  active: "Активно",
  recorded: "В журнале"
};
const summaryStats = computed(() => {
  if (!save.value) return [];
  return [
    { label: "Версия сохранения", value: save.value.saveVersion ?? "—" },
    { label: "Активные задания", value: NumberFormatter.format(missions.value.filter(({ status }) => status === "active").length) },
    { label: "Выполненные задания", value: NumberFormatter.format(missions.value.filter(({ status }) => status === "completed").length) },
    { label: "Проваленные задания", value: NumberFormatter.format(missions.value.filter(({ status }) => status === "failed").length) },
    { label: "Сюжетные задания", value: NumberFormatter.format(save.value.statistics.storyMissionsCompleted) },
    { label: "Побочные задания", value: NumberFormatter.format(save.value.statistics.sideMissionsCompleted) }
  ];
});

interface DataGroup {
  title: string
  value: unknown
  count?: number
}
const dataGroups = computed<DataGroup[]>(() => {
  if (!save.value) return [];
  return [
    { title: "Секции файла", value: save.value.sections, count: save.value.sections.length },
    { title: "Флаги сценария", value: save.value.scenarioFlags, count: Object.keys(save.value.scenarioFlags).length },
    { title: "Пул активных миссий", value: save.value.activeMissionPool, count: save.value.activeMissionPool.length },
    { title: "Завершенные миссии", value: save.value.finishedMissionIds, count: save.value.finishedMissionIds.length },
    { title: "Журнал миссий", value: save.value.missionLog, count: save.value.missionLog.length },
    { title: "Статистика заказов", value: save.value.statistics, count: Object.keys(save.value.statistics).length },
    { title: "Журнал событий", value: save.value.journal, count: save.value.journal.length },
    { title: "Объявления о доставках", value: save.value.newspaper.tenders, count: save.value.newspaper.tenders.length },
    { title: "Объявления о Больших гонках", value: save.value.newspaper.bigRaceAnnouncements, count: save.value.newspaper.bigRaceAnnouncements.length },
    { title: "Состояние Больших гонок", value: save.value.bigRace }
  ];
});

function formatJSON(payload: unknown): string {
  return JSON.stringify(payload, null, 2);
}

async function downloadCleanedSave(): Promise<void> {
  if (!originalBytes.value || !cleanupPlan.value) return;
  isCleaning.value = true;
  try {
    const cleanedBytes = await applySaveCleanup(originalBytes.value, cleanupPlan.value);
    const buffer = new ArrayBuffer(cleanedBytes.byteLength);
    new Uint8Array(buffer).set(cleanedBytes);
    const blob = new Blob([buffer], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${fileName.value.replace(/\.spsv$/i, "")}Cleaned.spsv`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Очищенное сохранение подготовлено");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    toast.error(`Не удалось очистить сохранение: ${message}`);
  } finally {
    isCleaning.value = false;
  }
}

// Sync with store
const { completedQuests } = usePlayerStore();
const dialogRef = useTemplateRef("dialogElement");

const missionIds = computed<Set<Quest["id"]>>(() => new Set(
  missions.value.filter(({ status }) => status === "completed").map(({ id }) => id)
));
const difference = computed(() => missionIds.value.difference(completedQuests.value).intersection(questKeys));
function stringifyQuests(ids: Quest["id"][]): string {
  return ids.map((id) => getQuestData(id)?.title ?? id).join(", ");
}
function markQuestsCompleted(): void {
  completedQuests.value = completedQuests.value.union(difference.value);
  dialogRef.value?.close();
  toast.success("Данные обновлены");
}
</script>
<style>
.save-page {
  .error {
    color: var(--red);
  }
  .card {
    display: grid;
    gap: 0.25rem;
    justify-items: start;
    padding: 0.75rem;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }
  .statistics {
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
      gap: 0.5rem;
      dd {
        font-size: 1.25rem;
        font-weight: bold;
      }
    }
  }
  .save-cleanup {
    .card {
      gap: 0.75rem;
    }
    .cleanup-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      gap: 0.75rem 1.5rem;
      dt {
        font-size: 0.875rem;
        color: var(--bg-muted);
      }
      dd {
        font-size: 1.25rem;
        font-weight: bold;
      }
    }
  }
  .quests-table {
    overflow: auto;
    .table-wrap {
      overflow-x: auto;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      table {
        width: 100%;
        text-align: left;
        border-collapse: collapse;
        th,
        td {
          padding: 0.5rem;
          vertical-align: top;
          border-bottom: 1px solid var(--border);
        }
        th {
          font-weight: bold;
        }
        tbody tr:last-child > * {
          border-bottom: 0;
        }
        code {
          display: block;
          font-size: 0.75rem;
          color: var(--bg-muted);
        }
      }
      .status {
        font-weight: bold;
        white-space: nowrap;
        &.completed {
          color: var(--green);
        }
        &.failed {
          color: var(--red);
        }
      }
    }
  }
  .data-groups {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    .raw-data {
      max-height: 30rem;
      margin-top: 0.75rem;
      overflow: auto;
      white-space: pre-wrap;
    }
  }
}
</style>
