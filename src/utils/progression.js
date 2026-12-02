import { DEFAULT_XP_REWARDS, MASTERY_BONUS_XP } from "../data/config.js";

const DONE_STATUSES = new Set(["completed", "approved", "mastered"]);

export function getTodayIso(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export function getWeekdayFromIso(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function isMissionDone(record) {
  return Boolean(record && DONE_STATUSES.has(record.status));
}

export function isMissionApprovedOrMastered(record) {
  return Boolean(
    record && (record.status === "approved" || record.status === "mastered"),
  );
}

export function getMissionXp(mission, xpRewards = DEFAULT_XP_REWARDS) {
  const base = xpRewards?.[mission.xpCategory] ?? DEFAULT_XP_REWARDS[mission.xpCategory] ?? 20;
  return Number(base);
}

export function isWeekUnlocked(weekNumber, missions, missionStates, freeExploreMode = false) {
  if (freeExploreMode || weekNumber <= 1) return true;
  const prevWeekMain = missions.filter(
    (m) => m.week === weekNumber - 1 && m.type === "main",
  );
  if (prevWeekMain.length === 0) return true;
  return prevWeekMain.every((m) => isMissionDone(missionStates[m.id]));
}

export function computeMissionAvailability(
  missions,
  missionStates,
  freeExploreMode = false,
) {
  const statusMap = {};

  for (const mission of missions) {
    const saved = missionStates[mission.id];
    if (saved && (DONE_STATUSES.has(saved.status) || saved.status === "in_progress")) {
      statusMap[mission.id] = saved.status;
      continue;
    }

    if (freeExploreMode) {
      statusMap[mission.id] = "available";
      continue;
    }

    const weekOpen = isWeekUnlocked(mission.week, missions, missionStates, false);
    if (!weekOpen) {
      statusMap[mission.id] = "locked";
      continue;
    }

    const prereqsMet = (mission.prereqMissionIds ?? []).every((pid) =>
      isMissionDone(missionStates[pid]),
    );
    statusMap[mission.id] = prereqsMet ? "available" : "locked";
  }

  return statusMap;
}

export function evaluateMissionOutcome({ mission, quizAnswers = {}, reflectionText = "", evidenceUrl = "" }) {
  const quiz = mission.assessment?.quiz ?? [];
  let correctCount = 0;
  const wrongQuestions = [];

  for (const q of quiz) {
    const selected = quizAnswers[q.id];
    if (selected === q.correctIndex) {
      correctCount += 1;
    } else {
      wrongQuestions.push({
        questionId: q.id,
        prompt: q.prompt,
        selectedIndex: selected ?? null,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
    }
  }

  const quizScore = quiz.length > 0 ? Math.round((correctCount / quiz.length) * 100) : 100;
  const cleanReflection = (reflectionText ?? "").trim();
  const cleanUrl = (evidenceUrl ?? "").trim();
  const hasEvidence = cleanReflection.length >= 25 || cleanUrl.length >= 8;

  let status = "completed";
  if (quizScore >= 90 && cleanReflection.length >= 40) {
    status = "mastered";
  } else if (quizScore >= 70 && hasEvidence) {
    status = "approved";
  }

  return {
    status,
    quizScore,
    correctCount,
    totalQuestions: quiz.length,
    wrongQuestions,
    hasEvidence,
  };
}

export function computeTotalXP(state, missions, bosses) {
  const rewards = state.settings?.xpRewards ?? DEFAULT_XP_REWARDS;
  let total = 0;

  for (const mission of missions) {
    const rec = state.missionStates?.[mission.id];
    if (!isMissionDone(rec)) continue;
    total += getMissionXp(mission, rewards);
    if (rec.status === "mastered") {
      total += MASTERY_BONUS_XP;
    }
  }

  for (const boss of bosses) {
    const rec = state.bossStates?.[boss.id];
    if (rec?.defeated) {
      total += Number(rewards.boss ?? DEFAULT_XP_REWARDS.boss);
    }
  }

  for (const recovery of Object.values(state.recoveryMissions ?? {})) {
    if (recovery?.completed) {
      total += Number(rewards.review ?? DEFAULT_XP_REWARDS.review);
    }
  }

  return total;
}

export function computeLevelInfo(totalXP, levels) {
  let currentLevel = levels[0];
  let nextLevel = levels[1] ?? null;

  for (let i = levels.length - 1; i >= 0; i -= 1) {
    if (totalXP >= levels[i].xp) {
      currentLevel = levels[i];
      nextLevel = levels[i + 1] ?? null;
      break;
    }
  }

  if (!nextLevel) {
    return {
      currentLevel,
      nextLevel: null,
      progressToNext: 100,
      xpIntoLevel: totalXP - currentLevel.xp,
      xpNeeded: 0,
    };
  }

  const range = Math.max(1, nextLevel.xp - currentLevel.xp);
  const earned = Math.max(0, totalXP - currentLevel.xp);
  return {
    currentLevel,
    nextLevel,
    progressToNext: Math.min(100, Math.round((earned / range) * 100)),
    xpIntoLevel: earned,
    xpNeeded: Math.max(0, nextLevel.xp - totalXP),
  };
}

export function isActiveStudyEntry(entry) {
  if (!entry) return false;
  return (
    Number(entry.minutes ?? 0) > 0 ||
    (Array.isArray(entry.missionsCompleted) && entry.missionsCompleted.length > 0) ||
    Boolean(entry.recoveredByReview)
  );
}

export function isPreservedRestEntry(entry, plannedRestDays = []) {
  if (!entry && plannedRestDays.length === 0) return false;
  if (entry?.isRestDay) return true;
  return false;
}

export function computeStreak(studyLog = {}, plannedRestDays = [], todayIso = getTodayIso()) {
  const allDates = Object.keys(studyLog).sort();
  const activeDates = allDates.filter((d) => isActiveStudyEntry(studyLog[d]));

  if (activeDates.length === 0) {
    return {
      currentStreak: 0,
      bestStreak: 0,
      studiedToday: false,
      canRecoverStreak: false,
      gapDaysToRecover: [],
      totalStudyMinutes: 0,
      activeDaysCount: 0,
    };
  }

  const totalStudyMinutes = allDates.reduce(
    (sum, d) => sum + Math.max(0, Number(studyLog[d]?.minutes ?? 0)),
    0,
  );

  // Calcula sequência atual retrocedendo a partir de hoje (ou ontem se hoje ainda não houve registro)
  const studiedToday = isActiveStudyEntry(studyLog[todayIso]);
  let cursor = studiedToday ? todayIso : addDaysIso(todayIso, -1);
  let currentStreak = 0;

  for (let steps = 0; steps < 400; steps += 1) {
    const entry = studyLog[cursor];
    if (isActiveStudyEntry(entry)) {
      currentStreak += 1;
      cursor = addDaysIso(cursor, -1);
      continue;
    }
    const isRest =
      Boolean(entry?.isRestDay) ||
      plannedRestDays.includes(getWeekdayFromIso(cursor));
    if (isRest && currentStreak > 0) {
      cursor = addDaysIso(cursor, -1);
      continue;
    }
    if (isRest && currentStreak === 0) {
      // Se ontem foi descanso planejado antes de qualquer estudo no bloco, recua até 2 dias de descanso
      const weekday = getWeekdayFromIso(cursor);
      if (Boolean(entry?.isRestDay) || plannedRestDays.includes(weekday)) {
        cursor = addDaysIso(cursor, -1);
        continue;
      }
    }
    break;
  }

  // Calcula maior sequência histórica percorrendo da menor data ativa até hoje
  const earliest = activeDates[0];
  let bestStreak = 0;
  let running = 0;
  let scan = earliest;
  let guard = 0;

  while (scan <= todayIso && guard < 800) {
    guard += 1;
    const entry = studyLog[scan];
    if (isActiveStudyEntry(entry)) {
      running += 1;
      if (running > bestStreak) bestStreak = running;
    } else {
      const isRest =
        Boolean(entry?.isRestDay) ||
        plannedRestDays.includes(getWeekdayFromIso(scan));
      if (!isRest) {
        running = 0;
      }
    }
    scan = addDaysIso(scan, 1);
  }

  // Detecta se existe lacuna recente (1 a 3 dias sem estudo não marcada como descanso) passível de recuperação por revisão
  const lastActive = activeDates[activeDates.length - 1];
  const gapDaysToRecover = [];
  if (currentStreak === 0 && lastActive < todayIso) {
    let probe = addDaysIso(todayIso, -1);
    let checks = 0;
    while (probe > lastActive && checks < 5) {
      checks += 1;
      const entry = studyLog[probe];
      const isRest =
        Boolean(entry?.isRestDay) ||
        plannedRestDays.includes(getWeekdayFromIso(probe));
      if (!isActiveStudyEntry(entry) && !isRest) {
        gapDaysToRecover.push(probe);
      }
      probe = addDaysIso(probe, -1);
    }
  }

  const canRecoverStreak =
    gapDaysToRecover.length > 0 && gapDaysToRecover.length <= 2;

  return {
    currentStreak,
    bestStreak: Math.max(bestStreak, currentStreak),
    studiedToday,
    canRecoverStreak,
    gapDaysToRecover,
    totalStudyMinutes,
    activeDaysCount: activeDates.length,
  };
}

export const SKILL_TIER_LABELS = [
  "Não iniciada",
  "Iniciada",
  "Em Prática",
  "Proficiente",
  "Dominada",
];

export function computeSkillMastery(skills, missions, missionStates, bossStates) {
  const result = {};

  for (const skill of skills) {
    const relatedMissions = missions.filter((m) => m.skillIds.includes(skill.id));
    const totalMissions = relatedMissions.length;
    let completedCount = 0;
    let approvedCount = 0;
    let masteredCount = 0;
    const evidences = [];

    for (const m of relatedMissions) {
      const rec = missionStates[m.id];
      if (!isMissionDone(rec)) continue;
      completedCount += 1;
      if (rec.status === "approved" || rec.status === "mastered") {
        approvedCount += 1;
      }
      if (rec.status === "mastered") {
        masteredCount += 1;
      }
      if (rec.reflectionText || rec.evidenceUrl) {
        evidences.push({
          missionId: m.id,
          missionTitle: m.title,
          status: rec.status,
          quizScore: rec.quizScore,
          reflectionText: rec.reflectionText || "",
          evidenceUrl: rec.evidenceUrl || "",
        });
      }
    }

    const linkedBossDefeated = (skill.bossIds ?? []).some(
      (bid) => bossStates[bid]?.defeated,
    );
    const hasPracticeEvidence = relatedMissions.some(
      (m) =>
        (m.type === "practice" || m.xpCategory === "project" || m.xpCategory === "exercise") &&
        isMissionApprovedOrMastered(missionStates[m.id]),
    );

    // Importante: concluir apenas sem aprovação (quiz + evidência) não passa do Tier 1
    let tier = 0;
    if (completedCount > 0) {
      tier = 1;
    }
    if (approvedCount >= 1 && (hasPracticeEvidence || totalMissions <= 1)) {
      tier = 2;
    }
    if (
      totalMissions > 0 &&
      approvedCount === totalMissions &&
      (linkedBossDefeated || evidences.length >= Math.min(2, totalMissions))
    ) {
      tier = 3;
    }
    if (
      totalMissions > 0 &&
      approvedCount === totalMissions &&
      (masteredCount >= Math.ceil(totalMissions / 2) || linkedBossDefeated) &&
      evidences.length >= 1 &&
      (skill.bossIds.length === 0 || linkedBossDefeated)
    ) {
      tier = 4;
    }

    const percent =
      totalMissions === 0
        ? 0
        : Math.round(
            ((completedCount * 0.35 + approvedCount * 0.4 + masteredCount * 0.25) /
              totalMissions) *
              100,
          );

    result[skill.id] = {
      ...skill,
      tier,
      tierLabel: SKILL_TIER_LABELS[tier],
      percent: Math.min(100, percent),
      totalMissions,
      completedCount,
      approvedCount,
      masteredCount,
      linkedBossDefeated,
      relatedMissionIds: relatedMissions.map((m) => m.id),
      evidences,
    };
  }

  return result;
}

export function computeBossEligibility(boss, missions, missionStates, bossStates, freeExploreMode = false) {
  const rec = bossStates[boss.id];
  if (rec?.defeated) {
    return { status: "defeated", ratio: 1, completedMain: 1, totalMain: 1 };
  }

  const requiredMissions = missions.filter(
    (m) => m.week <= boss.unlockAfterWeek && m.type === "main",
  );
  const completedMain = requiredMissions.filter((m) =>
    isMissionDone(missionStates[m.id]),
  ).length;
  const totalMain = Math.max(1, requiredMissions.length);
  const ratio = completedMain / totalMain;

  const unlocked = freeExploreMode || ratio >= (boss.requiredMainRatio ?? 0.75);
  return {
    status: unlocked ? "ready" : "locked",
    ratio,
    completedMain,
    totalMain,
  };
}

export function evaluateBossBattle({ boss, answers = {}, checkedCriteria = [], evidenceText = "" }) {
  let correctCount = 0;
  const failedTopics = [];

  for (const q of boss.questions) {
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
    } else if (!failedTopics.includes(q.topicTag)) {
      failedTopics.push(q.topicTag);
    }
  }

  const scorePercent = Math.round((correctCount / Math.max(1, boss.questions.length)) * 100);
  const requiredChecklistCount = boss.practicalChecklist.length;
  const checklistOk = checkedCriteria.length >= requiredChecklistCount;
  const evidenceOk = (evidenceText ?? "").trim().length >= 20;
  const passThreshold = boss.order === 6 ? 80 : 75;
  const defeated = scorePercent >= passThreshold && checklistOk && evidenceOk;

  const recoveryMissions = [];
  if (!defeated) {
    const topics = failedTopics.length > 0 ? failedTopics : [Object.keys(boss.recoveryTemplates)[0]];
    topics.forEach((topic, idx) => {
      const description =
        boss.recoveryTemplates[topic] ??
        `Revisar os fundamentos de ${topic} antes de desafiar novamente ${boss.name}.`;
      recoveryMissions.push({
        id: `${boss.id}-rec-${idx + 1}`,
        bossId: boss.id,
        bossName: boss.name,
        topic,
        description,
        completed: false,
      });
    });
  }

  return {
    defeated,
    scorePercent,
    correctCount,
    totalQuestions: boss.questions.length,
    checklistOk,
    evidenceOk,
    failedTopics,
    recoveryMissions,
  };
}

export function computeCampaignSummary(campaigns, missions, missionStates, bossStates) {
  return campaigns.map((campaign) => {
    const campMissions = missions.filter((m) => m.campaignId === campaign.id);
    const done = campMissions.filter((m) => isMissionDone(missionStates[m.id])).length;
    const approved = campMissions.filter((m) =>
      isMissionApprovedOrMastered(missionStates[m.id]),
    ).length;
    const bossDefeated = Boolean(bossStates[campaign.bossId]?.defeated);
    const percent = campMissions.length
      ? Math.round((done / campMissions.length) * 100)
      : 0;

    return {
      ...campaign,
      totalMissions: campMissions.length,
      doneMissions: done,
      approvedMissions: approved,
      percent,
      bossDefeated,
      completed: done === campMissions.length && bossDefeated,
    };
  });
}

export function computeAnalytics({ state, weeks, missions, skills, skillTrees, skillMastery, bosses }) {
  const weeklyProgress = weeks.map((w) => {
    const wMissions = missions.filter((m) => m.week === w.week);
    const done = wMissions.filter((m) => isMissionDone(state.missionStates[m.id])).length;
    const minutes = wMissions.reduce(
      (sum, m) => sum + Number(state.missionStates[m.id]?.minutesStudied ?? 0),
      0,
    );
    return {
      week: w.week,
      title: w.title,
      done,
      total: wMissions.length,
      percent: wMissions.length ? Math.round((done / wMissions.length) * 100) : 0,
      hours: Number((minutes / 60).toFixed(1)),
      targetHours: state.settings?.weeklyGoalHours ?? 14,
    };
  });

  // Curva de XP acumulado por entrada do histórico
  let runningXp = 0;
  const xpCurve = (state.xpHistory ?? []).map((entry, index) => {
    runningXp += Number(entry.xp ?? 0);
    return {
      index: index + 1,
      date: entry.date,
      label: entry.label,
      xp: runningXp,
    };
  });

  const categories = [
    { id: "main", label: "Principais", color: "var(--gold)" },
    { id: "practice", label: "Práticas", color: "var(--cyan)" },
    { id: "review", label: "Revisão", color: "var(--violet)" },
    { id: "secondary", label: "Secundárias", color: "var(--emerald)" },
  ].map((cat) => {
    const items = missions.filter((m) => m.type === cat.id);
    const done = items.filter((m) => isMissionDone(state.missionStates[m.id])).length;
    return {
      ...cat,
      done,
      total: items.length,
      percent: items.length ? Math.round((done / items.length) * 100) : 0,
    };
  });

  const treeProgress = skillTrees.map((tree) => {
    const treeSkills = skills.filter((s) => s.treeId === tree.id);
    const mastered = treeSkills.filter((s) => skillMastery[s.id]?.tier === 4).length;
    const avgPercent = treeSkills.length
      ? Math.round(
          treeSkills.reduce((sum, s) => sum + (skillMastery[s.id]?.percent ?? 0), 0) /
            treeSkills.length,
        )
      : 0;
    return {
      ...tree,
      totalSkills: treeSkills.length,
      mastered,
      avgPercent,
    };
  });

  const currentWeek =
    weeklyProgress.find((w) => w.done < w.total)?.week ??
    weeks[weeks.length - 1].week;

  const defeatedBossesCount = bosses.filter(
    (b) => state.bossStates?.[b.id]?.defeated,
  ).length;

  return {
    weeklyProgress,
    xpCurve,
    categories,
    treeProgress,
    currentWeek,
    defeatedBossesCount,
  };
}
