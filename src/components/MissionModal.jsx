import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { MISSION_STATUS_LABELS, MISSION_TYPES } from "../data/config.js";
import { REFERENCES } from "../data/references.js";
import { getMissionXp } from "../utils/progression.js";

export function MissionModal({
  mission,
  status,
  record,
  xpRewards,
  onStart,
  onSubmit,
  onClose,
}) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const [quizAnswers, setQuizAnswers] = useState(() => record?.quizAnswers ?? {});
  const [reflectionText, setReflectionText] = useState(() => record?.reflectionText ?? "");
  const [evidenceUrl, setEvidenceUrl] = useState(() => record?.evidenceUrl ?? "");
  const [minutesStudied, setMinutesStudied] = useState(() =>
    String(mission?.estimatedMinutes ?? 90),
  );
  const [lastOutcome, setLastOutcome] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mission && !dialog.open) {
      dialog.showModal();
    } else if (!mission && dialog.open) {
      dialog.close();
    }
  }, [mission]);

  if (!mission) {
    return <dialog ref={dialogRef} className="rpg-dialog" aria-label="Detalhes da missão" />;
  }

  const isLocked = status === "locked";
  const xpValue = getMissionXp(mission, xpRewards);
  const quiz = mission.assessment?.quiz ?? [];

  const isOutsideDialog = (e) => {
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

  const handlePointerDown = (e) => {
    pressedOutsideRef.current = isOutsideDialog(e);
  };

  const handlePointerUp = (e) => {
    if (pressedOutsideRef.current && isOutsideDialog(e)) {
      dialogRef.current?.close();
    }
    pressedOutsideRef.current = false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLocked) return;
    const outcome = onSubmit(mission.id, {
      quizAnswers,
      reflectionText,
      evidenceUrl,
      minutesStudied,
    });
    setLastOutcome(outcome);
  };

  return (
    <dialog
      ref={dialogRef}
      className="rpg-dialog"
      closedby="any"
      aria-labelledby="mission-modal-title"
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="dialog-shell">
        <div className="dialog-header">
          <div>
            <div className="mission-badges">
              <span className={`pill pill-${MISSION_TYPES[mission.type].tone}`}>
                Semana {mission.week} • {MISSION_TYPES[mission.type].label}
              </span>
              <span className={`status-badge badge-${status}`}>
                {MISSION_STATUS_LABELS[status]}
              </span>
              <span className="pill pill-gold">+{xpValue} XP</span>
            </div>
            <h1 id="mission-modal-title" className="dialog-title">
              {mission.title}
            </h1>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Fechar missão"
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="dialog-body">
          {isLocked && (
            <div className="warning-box" role="status">
              <Lock size={16} aria-hidden="true" />
              <span>
                Esta missão está bloqueada pelos pré-requisitos da jornada. Conclua as missões principais anteriores (ou habilite o Modo Explorar Livre em Configurações).
              </span>
            </div>
          )}

          <div className="mission-detail-grid">
            <section className="detail-block">
              <h2>Objetivo de Aprendizagem</h2>
              <p>{mission.learningObjective}</p>

              <h3>Conteúdo Teórico</h3>
              <ul>
                {mission.theoryContent.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="detail-block">
              <h2>Prática &amp; Exercício</h2>
              <p>
                <strong>Atividade prática:</strong> {mission.practicalActivity}
              </p>
              <p>
                <strong>Exercício de fixação:</strong> {mission.exercise}
              </p>
              <p>
                <strong>Critério de conclusão:</strong> {mission.completionCriterion}
              </p>
            </section>
          </div>

          <section className="detail-block">
            <h2>
              <BookOpen size={16} aria-hidden="true" /> Referências Bibliográficas
            </h2>
            <ul className="ref-list">
              {mission.references.map((item) => {
                const ref = REFERENCES[item.refId];
                if (!ref) return null;
                return (
                  <li key={`${item.refId}-${item.detail}`}>
                    <div className="ref-row">
                      <a href={ref.url} target="_blank" rel="noreferrer">
                        {ref.title} <ExternalLink size={12} aria-hidden="true" />
                      </a>
                      <span className="mono-muted">
                        ({ref.authors}, {ref.year})
                      </span>
                    </div>
                    <p className="muted-copy">{item.detail}</p>
                    {ref.validationNote && (
                      <p className="validation-note">
                        Nota de verificação: {ref.validationNote}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <form className="assessment-form" onSubmit={handleSubmit}>
            <div className="section-header-inline">
              <h2>Avaliação de Domínio &amp; Registro de Evidência</h2>
              {status === "available" && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => onStart(mission.id)}
                >
                  Marcar &ldquo;Em andamento&rdquo;
                </button>
              )}
            </div>

            <div className="levels-legend">
              <span><strong>Concluída:</strong> quiz &lt; 70% ou sem evidência</span>
              <span><strong>Aprovada:</strong> quiz &ge; 70% + evidência</span>
              <span><strong>Dominada (+15 XP):</strong> quiz &ge; 90% + explicação detalhada (&ge; 40 caracteres)</span>
            </div>

            {quiz.map((q, qIdx) => (
              <fieldset key={q.id} className="quiz-fieldset" disabled={isLocked}>
                <legend>
                  {qIdx + 1}. {q.prompt}
                </legend>
                <div className="quiz-options">
                  {q.options.map((opt, optIdx) => (
                    <label key={opt} className="quiz-option">
                      <input
                        type="radio"
                        name={q.id}
                        value={optIdx}
                        checked={quizAnswers[q.id] === optIdx}
                        onChange={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {lastOutcome && (
                  <p
                    className={`quiz-feedback ${
                      quizAnswers[q.id] === q.correctIndex ? "ok" : "err"
                    }`}
                  >
                    {quizAnswers[q.id] === q.correctIndex
                      ? `Correto! ${q.explanation}`
                      : `Revisar: ${q.explanation}`}
                  </p>
                )}
              </fieldset>
            ))}

            <div className="evidence-fields">
              <div className="field-stack">
                <label htmlFor="mission-reflection">
                  {mission.assessment?.reflectionPrompt}
                </label>
                <textarea
                  id="mission-reflection"
                  rows="3"
                  disabled={isLocked}
                  placeholder="Explique com suas palavras o que aprendeu e como validou na prática (mín. 40 caracteres para nível Dominada)..."
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                />
              </div>

              <div className="evidence-row-two">
                <div className="field-stack">
                  <label htmlFor="mission-evidence-url">
                    Link ou caminho da evidência prática (GitHub, notebook, script)
                  </label>
                  <input
                    id="mission-evidence-url"
                    type="text"
                    disabled={isLocked}
                    placeholder="Ex.: https://github.com/... ou scripts/semana02.py"
                    value={evidenceUrl}
                    onChange={(e) => setEvidenceUrl(e.target.value)}
                  />
                </div>

                <div className="field-stack">
                  <label htmlFor="mission-minutes">Tempo dedicado (minutos)</label>
                  <input
                    id="mission-minutes"
                    type="number"
                    min="5"
                    max="600"
                    disabled={isLocked}
                    value={minutesStudied}
                    onChange={(e) => setMinutesStudied(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {lastOutcome && (
              <div
                className={`outcome-banner outcome-${lastOutcome.status}`}
                role="status"
              >
                {lastOutcome.status === "mastered" ? (
                  <Sparkles size={18} aria-hidden="true" />
                ) : lastOutcome.status === "approved" ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <div>
                  <strong>
                    Resultado: {MISSION_STATUS_LABELS[lastOutcome.status]} ({lastOutcome.quizScore}% no quiz)
                  </strong>
                  <p>
                    {lastOutcome.wrongQuestions.length > 0
                      ? `${lastOutcome.wrongQuestions.length} questão(ões) registrada(s) no Caderno de Erros e revisão agendada automaticamente.`
                      : lastOutcome.status === "mastered"
                        ? "Domínio completo demonstrado!"
                        : "Adicione explicação >= 40 caracteres ou melhore a nota para atingir Dominada."}
                  </p>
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
              {!isLocked && (
                <button type="submit" className="primary-btn">
                  Enviar Avaliação &amp; Registrar Progresso
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
}
