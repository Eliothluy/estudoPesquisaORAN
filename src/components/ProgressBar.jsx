import { motion } from "framer-motion";

export function ProgressBar({
  currentLevel,
  nextLevel,
  progressToNext,
  totalXP,
  xpNeeded,
}) {
  return (
    <div className="progress-bar-container">
      <div className="progress-header">
        <span className="level-title">{currentLevel.title}</span>
        <span className="level-number">Nível {currentLevel.level} / 10</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressToNext}
        aria-label={`Progresso para o próximo nível: ${progressToNext}%`}
      >
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progressToNext}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 16 }}
        />
      </div>

      <div className="progress-footer">
        <span className="xp-current">{totalXP.toLocaleString("pt-BR")} XP</span>
        {nextLevel ? (
          <span className="xp-next">
            Faltam {xpNeeded.toLocaleString("pt-BR")} XP para {nextLevel.title}
          </span>
        ) : (
          <span className="xp-next">Patente máxima atingida: Open RAN Master!</span>
        )}
      </div>
    </div>
  );
}
