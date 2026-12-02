import { useCallback, useEffect, useMemo, useState } from "react";
import { ACHIEVEMENTS } from "../data/achievements.js";
import { BOSSES } from "../data/bosses.js";
import { CAMPAIGNS, PROJECTS } from "../data/campaigns.js";
import { LEVELS, MASTERY_BONUS_XP } from "../data/config.js";
import { MISSIONS, WEEKS } from "../data/missions.js";
import { SKILL_TREES, SKILLS } from "../data/skills.js";
import {
  createDefaultSettings,
  createDefaultState,
  loadState,
  parseAndValidateBackup,
  saveState,
  serializeBackup,
} from "../services/storage.js";
import {
  computeAnalytics,
  computeBossEligibility,
  computeCampaignSummary,
  computeLevelInfo,
  computeMissionAvailability,
  computeSkillMastery,
  computeStreak,
  computeTotalXP,
  evaluateBossBattle,
  evaluateMissionOutcome,
  getMissionXp,
  getTodayIso,
  isMissionDone,
} from "../utils/progression.js";

export function useAcademyProgress() {
  const [state, setState] = useState(() => loadState());
  const [toast, setToast] = useState(null);
  const [levelUpEvent, setLevelUpEvent] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((message, tone = "gold") => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3600);
  }, []);

  const missionStatusMap = useMemo(
    () =>
      computeMissionAvailability(
        MISSIONS,
        state.missionStates,
        state.settings.freeExploreMode,
      ),
    [state.missionStates, state.settings.freeExploreMode],
  );

  const totalXP = useMemo(() => computeTotalXP(state, MISSIONS, BOSSES), [state]);

  const levelInfo = useMemo(() => computeLevelInfo(totalXP, LEVELS), [totalXP]);

  const streakInfo = useMemo(
    () => computeStreak(state.studyLog, state.settings.plannedRestDays, getTodayIso()),
    [state.studyLog, state.settings.plannedRestDays],
  );

  const skillMastery = useMemo(
    () => computeSkillMastery(SKILLS, MISSIONS, state.missionStates, state.bossStates),
    [state.missionStates, state.bossStates],
  );

  const bossProgress = useMemo(() => {
    const map = {};
    for (const boss of BOSSES) {
      map[boss.id] = {
        ...boss,
        ...computeBossEligibility(
          boss,
          MISSIONS,
          state.missionStates,
          state.bossStates,
          state.settings.freeExploreMode,
        ),
        record: state.bossStates[boss.id] ?? null,
      };
    }
    return map;
  }, [state.missionStates, state.bossStates, state.settings.freeExploreMode]);

  const campaignSummaries = useMemo(
    () =>
      computeCampaignSummary(
        CAMPAIGNS,
        MISSIONS,
        state.missionStates,
        state.bossStates,
      ),
    [state.missionStates, state.bossStates],
  );

  const analytics = useMemo(
    () =>
      computeAnalytics({
        state,
        weeks: WEEKS,
        missions: MISSIONS,
        skills: SKILLS,
        skillTrees: SKILL_TREES,
        skillMastery,
        bosses: BOSSES,
      }),
    [state, skillMastery],
  );

  const achievementMetrics = useMemo(() => {
    const completedMissionsCount = MISSIONS.filter((m) =>
      isMissionDone(state.missionStates[m.id]),
    ).length;
    const masteredMissionsCount = MISSIONS.filter(
      (m) => state.missionStates[m.id]?.status === "mastered",
    ).length;
    const reviewsCompletedCount =
      MISSIONS.filter(
        (m) => m.type === "review" && isMissionDone(state.missionStates[m.id]),
      ).length +
      state.scheduledReviews.filter((r) => r.completed).length;
    const masteredSkillsCount = Object.values(skillMastery).filter(
      (s) => s.tier === 4,
    ).length;
    const completedCampaignIds = campaignSummaries
      .filter((c) => c.completed)
      .map((c) => c.id);
    const completedProjectsCount = PROJECTS.filter((p) => {
      const weekMissions = MISSIONS.filter((m) => m.week === p.week);
      return weekMissions.some(
        (m) => m.xpCategory === "project" && isMissionDone(state.missionStates[m.id]),
      );
    }).length;

    return {
      completedMissionsCount,
      masteredMissionsCount,
      bestStreak: streakInfo.bestStreak,
      totalStudyMinutes: streakInfo.totalStudyMinutes,
      reviewsCompletedCount,
      masteredSkillsCount,
      completedCampaignIds,
      completedProjectsCount,
      defeatedBossesCount: analytics.defeatedBossesCount,
      currentLevel: levelInfo.currentLevel.level,
    };
  }, [
    state.missionStates,
    state.scheduledReviews,
    skillMastery,
    campaignSummaries,
    streakInfo,
    analytics.defeatedBossesCount,
    levelInfo.currentLevel.level,
  ]);

  const unlockedAchievementIds = useMemo(() => {
    const map = { ...state.unlockedAchievements };
    for (const ach of ACHIEVEMENTS) {
      if (!map[ach.id] && ach.check(achievementMetrics)) {
        map[ach.id] = state.updatedAt ?? getTodayIso();
      }
    }
    return map;
  }, [state.unlockedAchievements, state.updatedAt, achievementMetrics]);

  const syncAchievementsAndLevel = useCallback((prevState, nextState) => {
    const prevXp = computeTotalXP(prevState, MISSIONS, BOSSES);
    const nextXp = computeTotalXP(nextState, MISSIONS, BOSSES);
    const prevLvl = computeLevelInfo(prevXp, LEVELS).currentLevel.level;
    const nextLvl = computeLevelInfo(nextXp, LEVELS).currentLevel.level;

    if (nextLvl > prevLvl) {
      setLevelUpEvent({ level: nextLvl, key: Date.now() });
      setTimeout(() => setLevelUpEvent(null), 3000);
    }
    return { xpDelta: nextXp - prevXp, nextLvl, prevLvl };
  }, []);

  const startMission = useCallback((missionId) => {
    setState((prev) => {
      const existing = prev.missionStates[missionId];
      if (existing && (isMissionDone(existing) || existing.status === "in_progress")) {
        return prev;
      }
      return {
        ...prev,
        missionStates: {
          ...prev.missionStates,
          [missionId]: {
            status: "in_progress",
            startedAt: new Date().toISOString(),
            attempts: existing?.attempts ?? 0,
          },
        },
      };
    });
  }, []);

  const submitMissionWork = useCallback(
    (missionId, payload) => {
      const mission = MISSIONS.find((m) => m.id === missionId);
      if (!mission) return null;

      const outcome = evaluateMissionOutcome({ mission, ...payload });
      const today = getTodayIso();
      const minutes = Math.max(5, Math.round(Number(payload.minutesStudied) || mission.estimatedMinutes));

      let earnedDelta = 0;

      setState((prev) => {
        const oldRec = prev.missionStates[missionId];
        const nextMissionStates = {
          ...prev.missionStates,
          [missionId]: {
            status: outcome.status,
            quizScore: outcome.quizScore,
            quizAnswers: payload.quizAnswers ?? {},
            reflectionText: (payload.reflectionText ?? "").trim(),
            evidenceUrl: (payload.evidenceUrl ?? "").trim(),
            minutesStudied: (oldRec?.minutesStudied ?? 0) + minutes,
            attempts: (oldRec?.attempts ?? 0) + 1,
            completedAt: oldRec?.completedAt ?? new Date().toISOString(),
            lastSubmittedAt: new Date().toISOString(),
          },
        };

        // Atualiza registro diário de consistência
        const prevDay = prev.studyLog[today] ?? {
          date: today,
          minutes: 0,
          missionsCompleted: [],
          isRestDay: false,
          notes: [],
        };
        const nextMissionsForDay = prevDay.missionsCompleted.includes(missionId)
          ? prevDay.missionsCompleted
          : [...prevDay.missionsCompleted, missionId];

        const nextStudyLog = {
          ...prev.studyLog,
          [today]: {
            ...prevDay,
            minutes: Number(prevDay.minutes ?? 0) + minutes,
            missionsCompleted: nextMissionsForDay,
            isRestDay: false,
          },
        };

        // Registra erros para revisão futura sem duplicar o mesmo questionId em aberto
        const nextMistakes = [...prev.mistakesLog];
        const nextReviews = [...prev.scheduledReviews];
        if (outcome.wrongQuestions.length > 0) {
          for (const wq of outcome.wrongQuestions) {
            const existsOpen = nextMistakes.some(
              (m) => m.missionId === missionId && m.questionId === wq.questionId && !m.resolved,
            );
            if (!existsOpen) {
              nextMistakes.push({
                id: `${missionId}:${wq.questionId}:${Date.now()}`,
                missionId,
                missionTitle: mission.title,
                week: mission.week,
                questionId: wq.questionId,
                prompt: wq.prompt,
                explanation: wq.explanation,
                createdAt: today,
                resolved: false,
              });
            }
          }
        }

        if (outcome.wrongQuestions.length > 0 || outcome.status === "completed") {
          const alreadyScheduled = nextReviews.some(
            (r) => r.missionId === missionId && !r.completed,
          );
          if (!alreadyScheduled) {
            nextReviews.push({
              id: `rev-${missionId}-${Date.now()}`,
              missionId,
              missionTitle: mission.title,
              week: mission.week,
              reason:
                outcome.wrongQuestions.length > 0
                  ? `${outcome.wrongQuestions.length} erro(s) no quiz — revisão recomendada`
                  : "Concluída sem domínio total — aprofundar reflexão",
              createdAt: today,
              completed: false,
            });
          }
        }

        // Histórico de XP idempotente por sourceId
        const nextXpHistory = [...prev.xpHistory];
        const baseXp = getMissionXp(mission, prev.settings.xpRewards);
        const baseSourceId = `mission:${missionId}:base`;
        if (!nextXpHistory.some((h) => h.sourceId === baseSourceId)) {
          nextXpHistory.push({
            sourceId: baseSourceId,
            date: today,
            label: `Missão S${mission.week}: ${mission.title}`,
            category: mission.xpCategory,
            xp: baseXp,
          });
        }
        if (outcome.status === "mastered") {
          const masterySourceId = `mission:${missionId}:mastery`;
          if (!nextXpHistory.some((h) => h.sourceId === masterySourceId)) {
            nextXpHistory.push({
              sourceId: masterySourceId,
              date: today,
              label: `Domínio verificado: ${mission.title}`,
              category: "review",
              xp: MASTERY_BONUS_XP,
            });
          }
        }

        const nextState = {
          ...prev,
          missionStates: nextMissionStates,
          studyLog: nextStudyLog,
          mistakesLog: nextMistakes,
          scheduledReviews: nextReviews,
          xpHistory: nextXpHistory,
        };

        const { xpDelta } = syncAchievementsAndLevel(prev, nextState);
        earnedDelta = xpDelta;
        return nextState;
      });

      if (earnedDelta > 0) {
        showToast(`+${earnedDelta} XP conquistados em "${mission.title}"!`, "gold");
      } else {
        showToast(`Avaliação atualizada para "${mission.title}" (sem duplicação de XP).`, "cyan");
      }

      return outcome;
    },
    [showToast, syncAchievementsAndLevel],
  );

  const attemptBossBattle = useCallback(
    (bossId, payload) => {
      const boss = BOSSES.find((b) => b.id === bossId);
      if (!boss) return null;
      const result = evaluateBossBattle({ boss, ...payload });
      const today = getTodayIso();
      let earnedDelta = 0;

      setState((prev) => {
        const oldRec = prev.bossStates[bossId];
        const alreadyDefeated = Boolean(oldRec?.defeated);
        const defeatedNow = alreadyDefeated || result.defeated;

        const nextBossStates = {
          ...prev.bossStates,
          [bossId]: {
            defeated: defeatedNow,
            bestScore: Math.max(oldRec?.bestScore ?? 0, result.scorePercent),
            attempts: (oldRec?.attempts ?? 0) + 1,
            evidenceText: (payload.evidenceText ?? "").trim() || oldRec?.evidenceText || "",
            lastAttemptAt: new Date().toISOString(),
            defeatedAt: alreadyDefeated
              ? oldRec?.defeatedAt
              : result.defeated
                ? new Date().toISOString()
                : null,
          },
        };

        const nextRecoveries = { ...prev.recoveryMissions };
        if (!defeatedNow) {
          for (const recMission of result.recoveryMissions) {
            nextRecoveries[recMission.id] = recMission;
          }
        }

        const nextXpHistory = [...prev.xpHistory];
        if (defeatedNow) {
          const sourceId = `boss:${bossId}`;
          if (!nextXpHistory.some((h) => h.sourceId === sourceId)) {
            nextXpHistory.push({
              sourceId,
              date: today,
              label: `Chefe derrotado: ${boss.name}`,
              category: "boss",
              xp: Number(prev.settings.xpRewards.boss ?? 200),
            });
          }
        }

        const nextState = {
          ...prev,
          bossStates: nextBossStates,
          recoveryMissions: nextRecoveries,
          xpHistory: nextXpHistory,
        };

        const { xpDelta } = syncAchievementsAndLevel(prev, nextState);
        earnedDelta = xpDelta;
        return nextState;
      });

      if (result.defeated && earnedDelta > 0) {
        showToast(`Vitória sobre ${boss.name}! +${earnedDelta} XP`, "gold");
      } else if (!result.defeated) {
        showToast(
          `Recuo estratégico em ${boss.name}: seu XP foi mantido e missões de recuperação foram abertas.`,
          "ruby",
        );
      }

      return result;
    },
    [showToast, syncAchievementsAndLevel],
  );

  const completeRecoveryMission = useCallback(
    (recoveryId, notes = "") => {
      const today = getTodayIso();
      setState((prev) => {
        const target = prev.recoveryMissions[recoveryId];
        if (!target || target.completed) return prev;
        const nextRecoveries = {
          ...prev.recoveryMissions,
          [recoveryId]: {
            ...target,
            completed: true,
            notes: notes.trim(),
            completedAt: today,
          },
        };
        const nextXpHistory = [...prev.xpHistory];
        const sourceId = `recovery:${recoveryId}`;
        if (!nextXpHistory.some((h) => h.sourceId === sourceId)) {
          nextXpHistory.push({
            sourceId,
            date: today,
            label: `Recuperação concluída: ${target.topic}`,
            category: "review",
            xp: Number(prev.settings.xpRewards.review ?? 20),
          });
        }
        const nextState = {
          ...prev,
          recoveryMissions: nextRecoveries,
          xpHistory: nextXpHistory,
        };
        syncAchievementsAndLevel(prev, nextState);
        return nextState;
      });
      showToast("Missão de recuperação concluída! Tente o chefe novamente quando estiver pronto.", "emerald");
    },
    [showToast, syncAchievementsAndLevel],
  );

  const logStudySession = useCallback(
    ({ date = getTodayIso(), minutes = 60, note = "" }) => {
      const cleanMinutes = Math.max(10, Math.min(720, Math.round(Number(minutes) || 60)));
      setState((prev) => {
        const entry = prev.studyLog[date] ?? {
          date,
          minutes: 0,
          missionsCompleted: [],
          isRestDay: false,
          notes: [],
        };
        const nextNotes = note.trim()
          ? [...(entry.notes ?? []), note.trim()]
          : entry.notes ?? [];
        return {
          ...prev,
          studyLog: {
            ...prev.studyLog,
            [date]: {
              ...entry,
              minutes: Number(entry.minutes ?? 0) + cleanMinutes,
              isRestDay: false,
              notes: nextNotes,
            },
          },
        };
      });
      showToast(`Sessão registrada: +${cleanMinutes} min em ${date}.`, "emerald");
    },
    [showToast],
  );

  const toggleRestDay = useCallback(
    (date = getTodayIso()) => {
      setState((prev) => {
        const entry = prev.studyLog[date] ?? {
          date,
          minutes: 0,
          missionsCompleted: [],
          isRestDay: false,
          notes: [],
        };
        return {
          ...prev,
          studyLog: {
            ...prev.studyLog,
            [date]: {
              ...entry,
              isRestDay: !entry.isRestDay,
            },
          },
        };
      });
      showToast(`Dia de descanso planejado atualizado para ${date}.`, "cyan");
    },
    [showToast],
  );

  const recoverStreakWithReview = useCallback(
    (reviewId) => {
      const today = getTodayIso();
      setState((prev) => {
        const gaps = computeStreak(
          prev.studyLog,
          prev.settings.plannedRestDays,
          today,
        ).gapDaysToRecover;

        const nextStudyLog = { ...prev.studyLog };
        for (const gapDate of gaps) {
          const entry = nextStudyLog[gapDate] ?? {
            date: gapDate,
            minutes: 0,
            missionsCompleted: [],
            isRestDay: false,
            notes: [],
          };
          nextStudyLog[gapDate] = {
            ...entry,
            recoveredByReview: true,
            notes: [...(entry.notes ?? []), "Sequência recuperada via revisão ativa"],
          };
        }

        const nextReviews = prev.scheduledReviews.map((r) =>
          r.id === reviewId ? { ...r, completed: true, completedAt: today } : r,
        );

        return {
          ...prev,
          studyLog: nextStudyLog,
          scheduledReviews: nextReviews,
        };
      });
      showToast("Sequência recuperada por revisão ativa!", "violet");
    },
    [showToast],
  );

  const completeScheduledReview = useCallback(
    (reviewId) => {
      const today = getTodayIso();
      setState((prev) => ({
        ...prev,
        scheduledReviews: prev.scheduledReviews.map((r) =>
          r.id === reviewId ? { ...r, completed: true, completedAt: today } : r,
        ),
      }));
      showToast("Revisão marcada como concluída!", "violet");
    },
    [showToast],
  );

  const resolveMistake = useCallback((mistakeId) => {
    setState((prev) => ({
      ...prev,
      mistakesLog: prev.mistakesLog.map((m) =>
        m.id === mistakeId ? { ...m, resolved: !m.resolved } : m,
      ),
    }));
  }, []);

  const updateSettings = useCallback(
    (partial) => {
      setState((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...partial,
          xpRewards: partial.xpRewards
            ? { ...prev.settings.xpRewards, ...partial.xpRewards }
            : prev.settings.xpRewards,
        },
      }));
      showToast("Configurações salvas.", "cyan");
    },
    [showToast],
  );

  const restoreDefaultXp = useCallback(() => {
    const defaults = createDefaultSettings().xpRewards;
    updateSettings({ xpRewards: defaults });
  }, [updateSettings]);

  const exportBackup = useCallback(() => serializeBackup(state), [state]);

  const importBackup = useCallback(
    (rawJson) => {
      const validation = parseAndValidateBackup(rawJson);
      if (!validation.ok) {
        showToast(validation.error, "ruby");
        return validation;
      }
      setState(validation.state);
      showToast("Backup JSON restaurado com sucesso!", "emerald");
      return validation;
    },
    [showToast],
  );

  const resetAllProgress = useCallback(() => {
    setState(createDefaultState());
    setLevelUpEvent(null);
    showToast("Jornada reiniciada do início.", "ruby");
  }, [showToast]);

  const pendingReviews = useMemo(
    () => state.scheduledReviews.filter((r) => !r.completed),
    [state.scheduledReviews],
  );

  const openMistakes = useMemo(
    () => state.mistakesLog.filter((m) => !m.resolved),
    [state.mistakesLog],
  );

  const nextBoss = useMemo(() => {
    return (
      BOSSES.find((b) => !state.bossStates[b.id]?.defeated) ?? BOSSES[BOSSES.length - 1]
    );
  }, [state.bossStates]);

  const totalCompletedMissions = useMemo(
    () => MISSIONS.filter((m) => isMissionDone(state.missionStates[m.id])).length,
    [state.missionStates],
  );

  const totalMasteredMissions = useMemo(
    () =>
      MISSIONS.filter((m) => state.missionStates[m.id]?.status === "mastered").length,
    [state.missionStates],
  );

  return {
    state,
    toast,
    levelUpEvent,
    missionStatusMap,
    totalXP,
    levelInfo,
    streakInfo,
    skillMastery,
    bossProgress,
    campaignSummaries,
    analytics,
    unlockedAchievementIds,
    pendingReviews,
    openMistakes,
    nextBoss,
    totalCompletedMissions,
    totalMasteredMissions,
    startMission,
    submitMissionWork,
    attemptBossBattle,
    completeRecoveryMission,
    logStudySession,
    toggleRestDay,
    recoverStreakWithReview,
    completeScheduledReview,
    resolveMistake,
    updateSettings,
    restoreDefaultXp,
    exportBackup,
    importBackup,
    resetAllProgress,
  };
}
