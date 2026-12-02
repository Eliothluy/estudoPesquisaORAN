import { useEffect, useState } from "react";
import { AchievementsView } from "./components/AchievementsView.jsx";
import { BossesView } from "./components/BossesView.jsx";
import { CampaignsView } from "./components/CampaignsView.jsx";
import { DashboardView } from "./components/DashboardView.jsx";
import { Footer } from "./components/Footer.jsx";
import { Header } from "./components/Header.jsx";
import { MissionModal } from "./components/MissionModal.jsx";
import { SettingsView } from "./components/SettingsView.jsx";
import { SkillTreeView } from "./components/SkillTreeView.jsx";
import { MISSIONS } from "./data/missions.js";
import { useAcademyProgress } from "./hooks/useAcademyProgress.js";

const VIEW_TITLES = {
  dashboard: "Dashboard",
  campaigns: "Campanhas e Missões",
  skills: "Árvore de Habilidades",
  bosses: "Chefes",
  achievements: "Conquistas e Revisões",
  settings: "Configurações e Backup",
};

function App() {
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedMissionId, setSelectedMissionId] = useState(null);

  const {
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
  } = useAcademyProgress();

  useEffect(() => {
    document.title = `${VIEW_TITLES[activeView] ?? "Jornada"} | Open RAN Academy`;
  }, [activeView]);

  const activeMission =
    MISSIONS.find((m) => m.id === selectedMissionId) ?? null;

  return (
    <div className="app">
      <div className="app-glow" aria-hidden="true" />

      <main className="app-main">
        <Header
          activeView={activeView}
          onChangeView={setActiveView}
          pendingReviewsCount={pendingReviews.length}
          researcherName={state.settings.researcherName}
        />

        {activeView === "dashboard" && (
          <DashboardView
            state={state}
            levelInfo={levelInfo}
            totalXP={totalXP}
            levelUpEvent={levelUpEvent}
            streakInfo={streakInfo}
            analytics={analytics}
            missionStatusMap={missionStatusMap}
            campaignSummaries={campaignSummaries}
            nextBoss={nextBoss}
            bossProgress={bossProgress}
            pendingReviews={pendingReviews}
            openMistakes={openMistakes}
            totalCompletedMissions={totalCompletedMissions}
            totalMasteredMissions={totalMasteredMissions}
            onOpenMission={setSelectedMissionId}
            onNavigate={setActiveView}
            onLogStudySession={logStudySession}
            onToggleRestDay={toggleRestDay}
            onRecoverStreak={recoverStreakWithReview}
          />
        )}

        {activeView === "campaigns" && (
          <CampaignsView
            state={state}
            campaignSummaries={campaignSummaries}
            missionStatusMap={missionStatusMap}
            initialWeek={analytics.currentWeek}
            onOpenMission={setSelectedMissionId}
          />
        )}

        {activeView === "skills" && (
          <SkillTreeView
            skillMastery={skillMastery}
            onOpenMission={setSelectedMissionId}
          />
        )}

        {activeView === "bosses" && (
          <BossesView
            state={state}
            bossProgress={bossProgress}
            onAttemptBoss={attemptBossBattle}
            onCompleteRecovery={completeRecoveryMission}
          />
        )}

        {activeView === "achievements" && (
          <AchievementsView
            state={state}
            unlockedAchievementIds={unlockedAchievementIds}
            pendingReviews={pendingReviews}
            onCompleteReview={completeScheduledReview}
            onResolveMistake={resolveMistake}
            onOpenMission={setSelectedMissionId}
          />
        )}

        {activeView === "settings" && (
          <SettingsView
            key={state.updatedAt ?? "settings-init"}
            state={state}
            onUpdateSettings={updateSettings}
            onRestoreDefaultXp={restoreDefaultXp}
            onExportBackup={exportBackup}
            onImportBackup={importBackup}
            onResetAllProgress={resetAllProgress}
          />
        )}
      </main>

      <Footer onNavigate={setActiveView} />

      <MissionModal
        key={activeMission?.id ?? "mission-closed"}
        mission={activeMission}
        status={activeMission ? missionStatusMap[activeMission.id] : "locked"}
        record={activeMission ? state.missionStates[activeMission.id] : null}
        xpRewards={state.settings.xpRewards}
        onStart={startMission}
        onSubmit={submitMissionWork}
        onClose={() => setSelectedMissionId(null)}
      />

      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toast && (
          <div key={toast.id} className={`toast-pill toast-${toast.tone}`}>
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
