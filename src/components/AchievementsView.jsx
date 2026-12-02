import {
  Award,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  FolderGit2,
  Layers,
  Lock,
  Network,
  Radio,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
  Terminal,
  Trophy,
} from "lucide-react";
import { ACHIEVEMENTS } from "../data/achievements.js";

const ICON_MAP = {
  Radio,
  Sparkles,
  Flame,
  Award,
  Clock,
  RotateCcw,
  Cpu,
  Network,
  Shield,
  Layers,
  Brain,
  Terminal,
  FolderGit2,
  Swords,
  Crown: Trophy,
};

export function AchievementsView({
  state,
  unlockedAchievementIds,
  pendingReviews,
  onCompleteReview,
  onResolveMistake,
  onOpenMission,
}) {
  const studyEntries = Object.values(state.studyLog ?? {}).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const xpEntries = [...(state.xpHistory ?? [])].reverse();

  return (
    <div className="achievements-view">
      {/* Conquistas */}
      <section aria-labelledby="achievements-heading">
        <div className="section-header-inline">
          <h2 id="achievements-heading">Conquistas da Academia</h2>
          <span className="mono-muted">
            {Object.keys(unlockedAchievementIds).length}/{ACHIEVEMENTS.length} desbloqueadas
          </span>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = Boolean(unlockedAchievementIds[ach.id]);
            const Icon = ICON_MAP[ach.icon] ?? Award;
            return (
              <article
                key={ach.id}
                className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}
              >
                <div className="achievement-icon-box" aria-hidden="true">
                  {unlocked ? <Icon size={22} /> : <Lock size={18} />}
                </div>
                <div>
                  <span className="pill pill-neutral">{ach.category}</span>
                  <h3>{ach.title}</h3>
                  <p className="muted-copy">{ach.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Revisões Agendadas + Caderno de Erros */}
      <section className="two-col-panels" aria-label="Revisões e caderno de erros">
        <div className="panel-card">
          <div className="section-header-inline">
            <h2>
              <RotateCcw size={18} aria-hidden="true" /> Revisões Espaçadas
            </h2>
            <span className="mono-muted">{pendingReviews.length} pendentes</span>
          </div>

          {state.scheduledReviews.length === 0 ? (
            <p className="muted-copy">
              Nenhuma revisão agendada ainda. Erros em quizzes ou missões concluídas sem domínio completo aparecem aqui automaticamente.
            </p>
          ) : (
            <ul className="log-list">
              {state.scheduledReviews.map((rev) => (
                <li key={rev.id} className={`log-item ${rev.completed ? "done" : ""}`}>
                  <div>
                    <strong>
                      S{rev.week} — {rev.missionTitle}
                    </strong>
                    <p className="muted-copy">
                      {rev.reason} • {rev.createdAt}
                    </p>
                  </div>
                  <div className="log-item-actions">
                    <button
                      type="button"
                      className="link-chip"
                      onClick={() => onOpenMission(rev.missionId)}
                    >
                      Reabrir missão
                    </button>
                    {!rev.completed ? (
                      <button
                        type="button"
                        className="secondary-btn"
                        onClick={() => onCompleteReview(rev.id)}
                      >
                        Concluir revisão
                      </button>
                    ) : (
                      <span className="status-badge badge-approved">
                        <CheckCircle2 size={12} aria-hidden="true" /> Feita
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel-card">
          <div className="section-header-inline">
            <h2>Caderno de Erros</h2>
            <span className="mono-muted">{state.mistakesLog.length} registros</span>
          </div>

          {state.mistakesLog.length === 0 ? (
            <p className="muted-copy">
              Nenhum erro registrado até o momento. Erros em questões ficam salvos aqui para você reforçar os conceitos.
            </p>
          ) : (
            <ul className="log-list">
              {state.mistakesLog.map((err) => (
                <li key={err.id} className={`log-item ${err.resolved ? "done" : ""}`}>
                  <div>
                    <strong>
                      S{err.week}: {err.prompt}
                    </strong>
                    <p className="muted-copy">{err.explanation}</p>
                  </div>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => onResolveMistake(err.id)}
                  >
                    {err.resolved ? "Reabrir" : "Marcar como dominado"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Histórico de XP + Histórico de Sessões */}
      <section className="two-col-panels" aria-label="Histórico de progresso">
        <div className="panel-card">
          <h2>Histórico de XP Recebido</h2>
          {xpEntries.length === 0 ? (
            <p className="muted-copy">Complete sua primeira missão para registrar XP aqui.</p>
          ) : (
            <ul className="log-list compact">
              {xpEntries.slice(0, 30).map((entry) => (
                <li key={entry.sourceId} className="log-item">
                  <div>
                    <strong>{entry.label}</strong>
                    <span className="mono-muted"> • {entry.date}</span>
                  </div>
                  <span className="mission-xp-tag">+{entry.xp} XP</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel-card">
          <h2>
            <Calendar size={18} aria-hidden="true" /> Histórico de Sessões &amp; Descansos
          </h2>
          {studyEntries.length === 0 ? (
            <p className="muted-copy">Nenhuma sessão registrada ainda.</p>
          ) : (
            <ul className="log-list compact">
              {studyEntries.slice(0, 30).map((entry) => (
                <li key={entry.date} className="log-item">
                  <div>
                    <strong>{entry.date}</strong>
                    <p className="muted-copy">
                      {entry.isRestDay
                        ? "Dia de descanso planejado"
                        : `${entry.minutes} min • ${(entry.notes ?? []).join(" | ") || "Sessão de estudo"}`}
                    </p>
                  </div>
                  <span className="pill pill-neutral">
                    {entry.isRestDay ? "Descanso" : `${entry.minutes} min`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
