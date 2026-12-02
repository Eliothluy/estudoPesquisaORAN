import { useState } from "react";
import { CheckCircle2, Lock, RotateCcw, Swords, Trophy } from "lucide-react";
import { BOSSES } from "../data/bosses.js";
import { BossBattleModal } from "./BossBattleModal.jsx";

export function BossesView({
  state,
  bossProgress,
  onAttemptBoss,
  onCompleteRecovery,
}) {
  const [activeBossId, setActiveBossId] = useState(null);
  const [recoveryNotes, setRecoveryNotes] = useState({});

  const activeBoss = BOSSES.find((b) => b.id === activeBossId) ?? null;
  const openRecoveries = Object.values(state.recoveryMissions ?? {});

  return (
    <div className="bosses-view">
      <section aria-labelledby="bosses-heading">
        <div className="section-header-inline">
          <div>
            <h2 id="bosses-heading">Chefes — Boss Battles da Pesquisa</h2>
            <p className="muted-copy">
              Cada módulo/campanha culmina em uma avaliação prática e teórica. Em caso de falha, você recebe feedback e missões de recuperação sem perder XP acumulado.
            </p>
          </div>
        </div>

        <div className="bosses-grid">
          {BOSSES.map((boss) => {
            const meta = bossProgress[boss.id];
            const isDefeated = meta?.status === "defeated";
            const isLocked = meta?.status === "locked";
            const rewardXp = state.settings.xpRewards.boss ?? 200;

            return (
              <article
                key={boss.id}
                className={`boss-card ${isDefeated ? "defeated" : ""} ${
                  isLocked ? "locked" : ""
                }`}
              >
                <div className="boss-card-head">
                  <span className="pill pill-ruby">
                    Chefe {boss.order} • Semana {boss.week}
                  </span>
                  <span className="mission-xp-tag">+{rewardXp} XP</span>
                </div>

                <h3>{boss.name}</h3>
                <p className="muted-copy">{boss.subtitle}</p>
                <p className="boss-obj">{boss.objective}</p>

                <div className="boss-criteria-summary">
                  <strong>Critérios de aprovação:</strong>
                  <ul>
                    {boss.approvalCriteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="boss-card-foot">
                  <span className="mono-muted">
                    {isDefeated
                      ? `Derrotado (melhor nota: ${meta.record?.bestScore ?? 100}%)`
                      : isLocked
                        ? `Bloqueado — conclua ${Math.round(boss.requiredMainRatio * 100)}% das missões principais até S${boss.unlockAfterWeek} (atual: ${Math.round(meta.ratio * 100)}%)`
                        : "Pronto para o desafio!"}
                  </span>

                  <button
                    type="button"
                    className={isDefeated ? "secondary-btn" : "primary-btn"}
                    disabled={isLocked}
                    onClick={() => setActiveBossId(boss.id)}
                  >
                    {isLocked ? (
                      <>
                        <Lock size={14} aria-hidden="true" /> Bloqueado
                      </>
                    ) : isDefeated ? (
                      <>
                        <Trophy size={14} aria-hidden="true" /> Revisitar Chefe
                      </>
                    ) : (
                      <>
                        <Swords size={14} aria-hidden="true" /> Enfrentar Chefe
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {openRecoveries.length > 0 && (
        <section className="panel-card" aria-labelledby="recovery-heading">
          <div className="section-header-inline">
            <h2 id="recovery-heading">
              <RotateCcw size={18} aria-hidden="true" /> Missões de Recuperação de Chefes
            </h2>
            <span className="mono-muted">
              +{state.settings.xpRewards.review ?? 20} XP por recuperação concluída
            </span>
          </div>

          <div className="recovery-list">
            {openRecoveries.map((rec) => (
              <div
                key={rec.id}
                className={`recovery-item ${rec.completed ? "done" : ""}`}
              >
                <div>
                  <div className="mission-badges">
                    <span className="pill pill-violet">{rec.bossName}</span>
                    <span className="pill pill-neutral">{rec.topic}</span>
                  </div>
                  <p>{rec.description}</p>
                </div>

                {rec.completed ? (
                  <span className="status-badge badge-approved">
                    <CheckCircle2 size={13} aria-hidden="true" /> Recuperação concluída
                  </span>
                ) : (
                  <div className="recovery-actions">
                    <input
                      type="text"
                      aria-label={`Nota de recuperação para ${rec.topic}`}
                      placeholder="Resumo rápido do que foi revisado..."
                      value={recoveryNotes[rec.id] ?? ""}
                      onChange={(e) =>
                        setRecoveryNotes((prev) => ({
                          ...prev,
                          [rec.id]: e.target.value,
                        }))
                      }
                    />
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() =>
                        onCompleteRecovery(rec.id, recoveryNotes[rec.id] ?? "")
                      }
                    >
                      Concluir Recuperação
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <BossBattleModal
        key={activeBoss?.id ?? "closed"}
        boss={activeBoss}
        xpReward={state.settings.xpRewards.boss ?? 200}
        onAttempt={onAttemptBoss}
        onClose={() => setActiveBossId(null)}
      />
    </div>
  );
}
