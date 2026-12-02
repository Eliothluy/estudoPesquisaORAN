import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Flame,
  RotateCcw,
  Swords,
  Target,
  Trophy,
} from "lucide-react";
import { MISSION_TYPES } from "../data/config.js";
import { MISSIONS, getWeekMeta } from "../data/missions.js";
import { getTodayIso } from "../utils/progression.js";
import { AnalyticsCharts } from "./AnalyticsCharts.jsx";
import { HeroCharacter } from "./HeroCharacter.jsx";
import { ProgressBar } from "./ProgressBar.jsx";

export function DashboardView({
  state,
  levelInfo,
  totalXP,
  levelUpEvent,
  streakInfo,
  analytics,
  missionStatusMap,
  campaignSummaries,
  nextBoss,
  bossProgress,
  pendingReviews,
  openMistakes,
  totalCompletedMissions,
  totalMasteredMissions,
  onOpenMission,
  onNavigate,
  onLogStudySession,
  onToggleRestDay,
  onRecoverStreak,
}) {
  const [sessionMinutes, setSessionMinutes] = useState("60");
  const [sessionNote, setSessionNote] = useState("");
  const todayIso = getTodayIso();
  const isTodayRest = Boolean(state.studyLog[todayIso]?.isRestDay);

  const currentWeekMeta = getWeekMeta(analytics.currentWeek);
  const currentCampaign =
    campaignSummaries.find((c) => c.id === currentWeekMeta?.campaignId) ??
    campaignSummaries[0];

  const overallPercent = Math.round((totalCompletedMissions / MISSIONS.length) * 100);
  const totalHours = (streakInfo.totalStudyMinutes / 60).toFixed(1);

  const availableMissions = MISSIONS.filter((m) => {
    const st = missionStatusMap[m.id];
    return st === "available" || st === "in_progress";
  }).slice(0, 4);

  const nextBossMeta = bossProgress[nextBoss.id];

  const handleLogSession = (e) => {
    e.preventDefault();
    onLogStudySession({
      date: todayIso,
      minutes: Number(sessionMinutes) || 60,
      note: sessionNote,
    });
    setSessionNote("");
  };

  return (
    <div className="dashboard-view">
      {/* Painel do Personagem + KPIs principais */}
      <section className="hero-panel" aria-label="Painel do personagem e progresso geral">
        <div className="hero-layout">
          <HeroCharacter level={levelInfo.currentLevel.level} levelUpEvent={levelUpEvent} />
          <div className="hero-info">
            <ProgressBar
              currentLevel={levelInfo.currentLevel}
              nextLevel={levelInfo.nextLevel}
              progressToNext={levelInfo.progressToNext}
              totalXP={totalXP}
              xpNeeded={levelInfo.xpNeeded}
            />

            <div className="kpi-grid">
              <div className="stat-card">
                <Flame size={20} className="stat-icon stat-fire" aria-hidden="true" />
                <div className="stat-value">
                  {streakInfo.currentStreak} {streakInfo.currentStreak === 1 ? "dia" : "dias"}
                </div>
                <div className="stat-label">
                  Sequência atual (recorde: {streakInfo.bestStreak})
                </div>
              </div>

              <div className="stat-card">
                <Trophy size={20} className="stat-icon stat-trophy" aria-hidden="true" />
                <div className="stat-value">{overallPercent}%</div>
                <div className="stat-label">
                  {totalCompletedMissions}/{MISSIONS.length} {totalCompletedMissions === 1 ? "missão" : "missões"} ({totalMasteredMissions} {totalMasteredMissions === 1 ? "dominada" : "dominadas"})
                </div>
              </div>

              <div className="stat-card">
                <Clock size={20} className="stat-icon stat-cyan" aria-hidden="true" />
                <div className="stat-value">{totalHours} h</div>
                <div className="stat-label">Tempo de estudo registrado</div>
              </div>

              <div className="stat-card">
                <Target size={20} className="stat-icon stat-calendar" aria-hidden="true" />
                <div className="stat-value">Semana {analytics.currentWeek}/24</div>
                <div className="stat-label">
                  Campanha {currentCampaign.roman}: {currentCampaign.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Painel de Consistência & Streak Não-Punitivo */}
      <section className="panel-card consistency-panel" aria-labelledby="consistency-heading">
        <div className="section-header-inline">
          <div>
            <h2 id="consistency-heading">Consistência Sem Culpa (Meta {state.settings.weeklyGoalHours}h/semana)</h2>
            <p className="muted-copy">
              Dias de descanso planejados preservam sua sequência. Interrupções nunca apagam seu XP nem seu nível.
            </p>
          </div>
          <button
            type="button"
            className={`secondary-btn ${isTodayRest ? "active-cyan" : ""}`}
            onClick={() => onToggleRestDay(todayIso)}
          >
            <Coffee size={15} aria-hidden="true" />
            {isTodayRest ? "Hoje marcado como descanso" : "Marcar hoje como descanso"}
          </button>
        </div>

        <form className="session-log-form" onSubmit={handleLogSession}>
          <div className="field-inline">
            <label htmlFor="session-minutes">Duração (min)</label>
            <input
              id="session-minutes"
              type="number"
              min="10"
              max="720"
              step="5"
              value={sessionMinutes}
              onChange={(e) => setSessionMinutes(e.target.value)}
            />
          </div>
          <div className="field-inline field-grow">
            <label htmlFor="session-note">O que foi estudado hoje</label>
            <input
              id="session-note"
              type="text"
              placeholder="Ex.: Leitura do Cap. 7 de Dahlman + exercícios de PRB"
              value={sessionNote}
              onChange={(e) => setSessionNote(e.target.value)}
            />
          </div>
          <button type="submit" className="primary-btn">
            <Calendar size={15} aria-hidden="true" />
            Registrar estudo
          </button>
        </form>

        {streakInfo.canRecoverStreak && pendingReviews.length > 0 && (
          <div className="recovery-banner" role="status">
            <AlertTriangle size={18} aria-hidden="true" />
            <div className="recovery-banner-text">
              <strong>Sequência pausada recentemente</strong> — conclua uma revisão pendente para recuperar o ritmo sem perder progresso.
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onRecoverStreak(pendingReviews[0].id)}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Recuperar via revisão
            </button>
          </div>
        )}
      </section>

      {/* Grid de Ação Imediata: Missões Disponíveis + Próximo Chefe + Revisões */}
      <section className="dashboard-action-grid" aria-label="Atividades e desafios prioritários">
        <div className="panel-card">
          <div className="section-header-inline">
            <h2>Missões Disponíveis Agora</h2>
            <button
              type="button"
              className="link-btn"
              onClick={() => onNavigate("campaigns")}
            >
              Ver mapa completo <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="quick-mission-list">
            {availableMissions.length === 0 ? (
              <p className="muted-copy">
                Todas as missões atualmente desbloqueadas foram concluídas! Confira os Chefes ou o modo de exploração.
              </p>
            ) : (
              availableMissions.map((mission) => (
                <button
                  key={mission.id}
                  type="button"
                  className="quick-mission-item"
                  onClick={() => onOpenMission(mission.id)}
                >
                  <div className="quick-mission-meta">
                    <span className={`pill pill-${MISSION_TYPES[mission.type].tone}`}>
                      S{mission.week} • {MISSION_TYPES[mission.type].label}
                    </span>
                    <span className="mono-muted">{mission.estimatedMinutes} min</span>
                  </div>
                  <strong>{mission.title}</strong>
                  <span className="quick-mission-desc">{mission.description}</span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="dashboard-side-stack">
          <div className="panel-card boss-spotlight">
            <div className="section-header-inline">
              <h2>Próximo Desafio de Chefe</h2>
              <Swords size={18} className="stat-fire" aria-hidden="true" />
            </div>
            <h3>{nextBoss.name}</h3>
            <p className="muted-copy">{nextBoss.subtitle}</p>
            <p className="boss-spotlight-obj">{nextBoss.objective}</p>
            <div className="boss-spotlight-footer">
              <span className="mono-muted">
                Semana {nextBoss.week} •{" "}
                {nextBossMeta?.status === "defeated"
                  ? "Derrotado!"
                  : nextBossMeta?.status === "ready"
                    ? "Desbloqueado para desafio"
                    : `Progresso prévio: ${Math.round((nextBossMeta?.ratio ?? 0) * 100)}%`}
              </span>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onNavigate("bosses")}
              >
                Abrir Chefes
              </button>
            </div>
          </div>

          <div className="panel-card">
            <div className="section-header-inline">
              <h2>Retenção &amp; Caderno de Erros</h2>
              <CheckCircle2 size={18} className="stat-calendar" aria-hidden="true" />
            </div>
            <p className="muted-copy">
              <strong>{pendingReviews.length}</strong> revisão(ões) espaçada(s) agendada(s) e{" "}
              <strong>{openMistakes.length}</strong> erro(s) em aberto para reforço.
            </p>
            <div className="boss-spotlight-footer">
              <span className="mono-muted">Foco semanal sugerido: 12 a 15h</span>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onNavigate("achievements")}
              >
                Abrir Revisões
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Os 5 gráficos exigidos */}
      <AnalyticsCharts analytics={analytics} />
    </div>
  );
}
