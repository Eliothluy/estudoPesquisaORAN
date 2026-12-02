import { PHASE1_MISSIONS, PHASE1_WEEKS } from "./weeks/phase1.js";
import { PHASE2_MISSIONS, PHASE2_WEEKS } from "./weeks/phase2.js";
import { PHASE3_MISSIONS, PHASE3_WEEKS } from "./weeks/phase3.js";
import { PHASE4_MISSIONS, PHASE4_WEEKS } from "./weeks/phase4.js";

export const WEEKS = [
  ...PHASE1_WEEKS,
  ...PHASE2_WEEKS,
  ...PHASE3_WEEKS,
  ...PHASE4_WEEKS,
];

export const MISSIONS = [
  ...PHASE1_MISSIONS,
  ...PHASE2_MISSIONS,
  ...PHASE3_MISSIONS,
  ...PHASE4_MISSIONS,
];

export function getWeekMeta(weekNumber) {
  return WEEKS.find((w) => w.week === weekNumber) ?? null;
}

export function getMissionsByWeek(weekNumber) {
  return MISSIONS.filter((m) => m.week === weekNumber);
}
