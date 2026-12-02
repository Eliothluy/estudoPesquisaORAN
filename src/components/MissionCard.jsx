import { Award, CheckCircle2, Clock, Lock, Play, Sparkles, Star } from "lucide-react";
import { MISSION_STATUS_LABELS, MISSION_TYPES } from "../data/config.js";
import { SKILLS } from "../data/skills.js";
import { getMissionXp } from "../utils/progression.js";

export function MissionCard({ mission, status, record, xpRewards, onOpen }) {
  const typeMeta = MISSION_TYPES[mission.type];
  const isLocked = status === "locked";
  const isDone = status === "completed" || status === "approved" || status === "mastered";
  const xpValue = getMissionXp(mission, xpRewards);

  const skillNames = mission.skillIds
    .map((sid) => SKILLS.find((s) => s.id === sid)?.name)
    .filter(Boolean)
    .slice(0, 3);

  return (
    <article
      className={`mission-card status-${status} ${
        mission.xpCategory === "project" ? "mission-project" : ""
      }`}
    >
      <div className="mission-card-top">
        <div className="mission-badges">
          <span className={`pill pill-${typeMeta.tone}`}>{typeMeta.label}</span>
          <span className="pill pill-neutral">Dia {mission.daySlot}</span>
          {mission.xpCategory === "project" && (
            <span className="pill pill-gold">Projeto Prático</span>
          )}
        </div>

        <div className="mission-xp-tag">
          {mission.xpCategory === "project" && (
            <Star size={13} className="xp-star" aria-hidden="true" />
          )}
          <span>+{xpValue} XP</span>
        </div>
      </div>

      <h3 className="mission-title">{mission.title}</h3>
      <p className="mission-desc">{mission.description}</p>

      <div className="mission-skills-row">
        {skillNames.map((name) => (
          <span key={name} className="skill-chip">
            {name}
          </span>
        ))}
      </div>

      <div className="mission-card-footer">
        <div className="mission-meta-left">
          <span className="mono-muted">
            <Clock size={13} aria-hidden="true" /> {mission.estimatedMinutes} min
          </span>
          <span className={`status-badge badge-${status}`}>
            {isLocked && <Lock size={12} aria-hidden="true" />}
            {status === "completed" && <CheckCircle2 size={12} aria-hidden="true" />}
            {status === "approved" && <Award size={12} aria-hidden="true" />}
            {status === "mastered" && <Sparkles size={12} aria-hidden="true" />}
            {MISSION_STATUS_LABELS[status]}
            {record?.quizScore !== undefined && isDone ? ` (${record.quizScore}%)` : ""}
          </span>
        </div>

        <button
          type="button"
          className={isLocked ? "secondary-btn" : isDone ? "secondary-btn" : "primary-btn"}
          onClick={() => onOpen(mission.id)}
        >
          <Play size={14} aria-hidden="true" />
          {isLocked
            ? "Consultar"
            : isDone
              ? "Revisar / Melhorar"
              : status === "in_progress"
                ? "Continuar"
                : "Iniciar Missão"}
        </button>
      </div>
    </article>
  );
}
