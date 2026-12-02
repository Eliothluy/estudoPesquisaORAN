import { DEFAULT_XP_REWARDS } from "../data/config.js";

export const STORAGE_KEY = "openran-academy-progress-v1";
export const SCHEMA_VERSION = 1;

export function createDefaultSettings() {
  return {
    researcherName: "Pesquisador(a)",
    weeklyGoalHours: 14,
    plannedRestDays: [0, 6], // Domingo e Sábado planejados por padrão (flexível)
    freeExploreMode: false,
    xpRewards: { ...DEFAULT_XP_REWARDS },
  };
}

export function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    settings: createDefaultSettings(),
    missionStates: {},
    bossStates: {},
    recoveryMissions: {},
    studyLog: {},
    xpHistory: [],
    mistakesLog: [],
    scheduledReviews: [],
    unlockedAchievements: {},
    updatedAt: null,
  };
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function normalizeState(raw) {
  const base = createDefaultState();
  if (!isPlainObject(raw)) return base;

  const rawSettings = isPlainObject(raw.settings) ? raw.settings : {};
  const rawRewards = isPlainObject(rawSettings.xpRewards) ? rawSettings.xpRewards : {};
  const normalizedRewards = { ...DEFAULT_XP_REWARDS };
  for (const key of Object.keys(DEFAULT_XP_REWARDS)) {
    const val = Number(rawRewards[key]);
    if (Number.isFinite(val) && val >= 0 && val <= 10000) {
      normalizedRewards[key] = Math.round(val);
    }
  }

  const weeklyGoalHours = Number(rawSettings.weeklyGoalHours);
  const plannedRestDays = Array.isArray(rawSettings.plannedRestDays)
    ? rawSettings.plannedRestDays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    : base.settings.plannedRestDays;

  return {
    schemaVersion: SCHEMA_VERSION,
    settings: {
      researcherName:
        typeof rawSettings.researcherName === "string" && rawSettings.researcherName.trim()
          ? rawSettings.researcherName.trim().slice(0, 60)
          : base.settings.researcherName,
      weeklyGoalHours:
        Number.isFinite(weeklyGoalHours) && weeklyGoalHours >= 1 && weeklyGoalHours <= 60
          ? Math.round(weeklyGoalHours)
          : base.settings.weeklyGoalHours,
      plannedRestDays: [...new Set(plannedRestDays)],
      freeExploreMode: Boolean(rawSettings.freeExploreMode),
      xpRewards: normalizedRewards,
    },
    missionStates: isPlainObject(raw.missionStates) ? raw.missionStates : {},
    bossStates: isPlainObject(raw.bossStates) ? raw.bossStates : {},
    recoveryMissions: isPlainObject(raw.recoveryMissions) ? raw.recoveryMissions : {},
    studyLog: isPlainObject(raw.studyLog) ? raw.studyLog : {},
    xpHistory: Array.isArray(raw.xpHistory) ? raw.xpHistory : [],
    mistakesLog: Array.isArray(raw.mistakesLog) ? raw.mistakesLog : [],
    scheduledReviews: Array.isArray(raw.scheduledReviews) ? raw.scheduledReviews : [],
    unlockedAchievements: isPlainObject(raw.unlockedAchievements) ? raw.unlockedAchievements : {},
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...state,
        schemaVersion: SCHEMA_VERSION,
        updatedAt: new Date().toISOString(),
      }),
    );
  } catch {
    // Ignora falha de cota do storage em ambientes restritos
  }
}

export function serializeBackup(state) {
  return JSON.stringify(
    {
      app: "open-ran-academy",
      exportedAt: new Date().toISOString(),
      data: normalizeState(state),
    },
    null,
    2,
  );
}

export function parseAndValidateBackup(rawJson) {
  if (typeof rawJson !== "string" || !rawJson.trim()) {
    return { ok: false, error: "O arquivo ou JSON de backup está vazio." };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "JSON inválido. Verifique a formatação do arquivo." };
  }

  const candidate = isPlainObject(parsed?.data) ? parsed.data : parsed;
  if (!isPlainObject(candidate)) {
    return { ok: false, error: "Estrutura de backup inválida." };
  }

  const hasRecognizedKeys =
    isPlainObject(candidate.missionStates) ||
    isPlainObject(candidate.bossStates) ||
    isPlainObject(candidate.settings);

  if (!hasRecognizedKeys) {
    return {
      ok: false,
      error: "O JSON não contém campos reconhecidos da Open RAN Academy.",
    };
  }

  if (
    candidate.schemaVersion !== undefined &&
    Number(candidate.schemaVersion) > SCHEMA_VERSION
  ) {
    return {
      ok: false,
      error: "Versão de backup mais recente que a suportada por esta aplicação.",
    };
  }

  return { ok: true, state: normalizeState(candidate) };
}
