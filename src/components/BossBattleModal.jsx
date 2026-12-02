import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, Swords, Trophy, X } from "lucide-react";

export function BossBattleModal({ boss, xpReward, onAttempt, onClose }) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const [answers, setAnswers] = useState({});
  const [checkedCriteria, setCheckedCriteria] = useState([]);
  const [evidenceText, setEvidenceText] = useState("");
  const [battleResult, setBattleResult] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (boss && !dialog.open) {
      dialog.showModal();
    } else if (!boss && dialog.open) {
      dialog.close();
    }
  }, [boss]);

  if (!boss) {
    return <dialog ref={dialogRef} className="rpg-dialog" aria-label="Batalha de chefe" />;
  }

  const totalQs = boss.questions.length;
  const answeredRightCount = boss.questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;
  const bossHpPercent = battleResult?.defeated
    ? 0
    : Math.max(10, 100 - Math.round((answeredRightCount / totalQs) * 80));

  const isOutside = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  const toggleCriteria = (id) => {
    setCheckedCriteria((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onAttempt(boss.id, {
      answers,
      checkedCriteria,
      evidenceText,
    });
    setBattleResult(res);
  };

  return (
    <dialog
      ref={dialogRef}
      className="rpg-dialog boss-dialog"
      closedby="any"
      aria-labelledby="boss-modal-title"
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
    >
      <div className="dialog-shell">
        <div className="dialog-header">
          <div>
            <div className="mission-badges">
              <span className="pill pill-ruby">
                <Swords size={12} aria-hidden="true" /> Chefe {boss.order}/6 • Semana {boss.week}
              </span>
              <span className="pill pill-gold">+{xpReward} XP</span>
            </div>
            <h1 id="boss-modal-title" className="dialog-title">
              {boss.name}
            </h1>
            <p className="muted-copy">{boss.subtitle}</p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Fechar batalha de chefe"
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="dialog-body">
          <div className="boss-hp-wrap">
            <div className="boss-hp-head">
              <span>Integridade do Chefe</span>
              <span className="mono-muted">{bossHpPercent}% HP</span>
            </div>
            <div className="boss-hp-track">
              <div className="boss-hp-fill" style={{ width: `${bossHpPercent}%` }} />
            </div>
          </div>

          <section className="detail-block">
            <h2>Objetivo &amp; Critérios Objetivos de Aprovação</h2>
            <p>{boss.objective}</p>
            <ul>
              {boss.approvalCriteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <form className="assessment-form" onSubmit={handleSubmit}>
            <h2>Checklist de Entregáveis Práticos</h2>
            <div className="checklist-group">
              {boss.practicalChecklist.map((item) => (
                <label key={item.id} className="checklist-item">
                  <input
                    type="checkbox"
                    checked={checkedCriteria.includes(item.id)}
                    onChange={() => toggleCriteria(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            <div className="field-stack">
              <label htmlFor="boss-evidence">
                Evidência consolidada da campanha / projeto (mín. 20 caracteres: resumo técnico, métricas ou repositório)
              </label>
              <textarea
                id="boss-evidence"
                rows="3"
                placeholder="Ex.: Repositório github.com/... — Validei TimeSeriesSplit reduzindo RMSE em 24% e gerei JSON A1..."
                value={evidenceText}
                onChange={(e) => setEvidenceText(e.target.value)}
              />
            </div>

            <h2>Prova Técnica do Chefe</h2>
            {boss.questions.map((q, idx) => (
              <fieldset key={q.id} className="quiz-fieldset">
                <legend>
                  {idx + 1}. [{q.topicTag}] {q.prompt}
                </legend>
                <div className="quiz-options">
                  {q.options.map((opt, optIdx) => (
                    <label key={opt} className="quiz-option">
                      <input
                        type="radio"
                        name={q.id}
                        value={optIdx}
                        checked={answers[q.id] === optIdx}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {battleResult && (
                  <p
                    className={`quiz-feedback ${
                      answers[q.id] === q.correctIndex ? "ok" : "err"
                    }`}
                  >
                    {answers[q.id] === q.correctIndex
                      ? `Correto! ${q.explanation}`
                      : `Ponto a recuperar (${q.topicTag}): ${q.explanation}`}
                  </p>
                )}
              </fieldset>
            ))}

            {battleResult && (
              <div
                className={`outcome-banner ${
                  battleResult.defeated ? "outcome-mastered" : "outcome-warning"
                }`}
                role="status"
              >
                {battleResult.defeated ? (
                  <Trophy size={20} aria-hidden="true" />
                ) : (
                  <ShieldAlert size={20} aria-hidden="true" />
                )}
                <div>
                  <strong>
                    {battleResult.defeated
                      ? `Chefe derrotado! Pontuação: ${battleResult.scorePercent}%`
                      : `Desafio ainda não vencido (${battleResult.scorePercent}%). Seu XP e nível foram preservados!`}
                  </strong>
                  {!battleResult.defeated && (
                    <p>
                      {!battleResult.checklistOk
                        ? "Marque todos os itens práticos obrigatórios. "
                        : ""}
                      {!battleResult.evidenceOk
                        ? "Registre uma evidência com pelo menos 20 caracteres. "
                        : ""}
                      Missões de recuperação foram geradas abaixo e no painel de Chefes.
                    </p>
                  )}
                  {battleResult.recoveryMissions.length > 0 && (
                    <ul className="recovery-inline-list">
                      {battleResult.recoveryMissions.map((rec) => (
                        <li key={rec.id}>
                          <AlertTriangle size={13} aria-hidden="true" />{" "}
                          <strong>{rec.topic}:</strong> {rec.description}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            <div className="dialog-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => dialogRef.current?.close()}
              >
                Fechar
              </button>
              <button type="submit" className="primary-btn boss-submit-btn">
                <CheckCircle2 size={15} aria-hidden="true" />
                Submeter Desafio de Chefe
              </button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}
