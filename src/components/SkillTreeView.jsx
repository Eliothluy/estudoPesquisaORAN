import { useMemo, useState } from "react";
import { Award, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { MISSIONS } from "../data/missions.js";
import { SKILL_TREES, SKILLS } from "../data/skills.js";

export function SkillTreeView({ skillMastery, onOpenMission }) {
  const [selectedTreeId, setSelectedTreeId] = useState("telecom");

  const activeTree =
    SKILL_TREES.find((t) => t.id === selectedTreeId) ?? SKILL_TREES[0];

  const treeSkills = useMemo(
    () => SKILLS.filter((s) => s.treeId === activeTree.id),
    [activeTree.id],
  );

  return (
    <div className="skills-view">
      <section aria-labelledby="skills-heading">
        <div className="section-header-inline">
          <div>
            <h2 id="skills-heading">Árvore de Habilidades &amp; Domínio Verificado</h2>
            <p className="muted-copy">
              Concluir uma missão apenas inicia a habilidade; alcançar Proficiente e Dominada exige aprovação em avaliações, evidências e chefes.
            </p>
          </div>
        </div>

        <div className="tree-selector-grid">
          {SKILL_TREES.map((tree) => {
            const list = SKILLS.filter((s) => s.treeId === tree.id);
            const mastered = list.filter((s) => skillMastery[s.id]?.tier === 4).length;
            const isSelected = tree.id === activeTree.id;
            return (
              <button
                key={tree.id}
                type="button"
                className={`tree-tab-card tone-${tree.color} ${isSelected ? "selected" : ""}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedTreeId(tree.id)}
              >
                <strong>{tree.name}</strong>
                <span className="mono-muted">
                  {mastered}/{list.length} dominadas
                </span>
                <p>{tree.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="skills-grid" aria-label={`Habilidades da ${activeTree.name}`}>
        {treeSkills.map((skill) => {
          const info = skillMastery[skill.id];
          const prereqNames = skill.prereqSkillIds
            .map((pid) => SKILLS.find((s) => s.id === pid)?.name)
            .filter(Boolean);
          const prereqsMet = skill.prereqSkillIds.every(
            (pid) => (skillMastery[pid]?.tier ?? 0) >= 1,
          );

          return (
            <article
              key={skill.id}
              className={`skill-card tier-${info.tier} ${!prereqsMet ? "prereq-pending" : ""}`}
            >
              <div className="skill-card-head">
                <div>
                  <div className="mission-badges">
                    <span className={`pill pill-${activeTree.color}`}>
                      {info.tierLabel} (Nível {info.tier}/4)
                    </span>
                    {skill.isSupporting && (
                      <span className="pill pill-neutral">Apoio leve (não foco)</span>
                    )}
                  </div>
                  <h3>{skill.name}</h3>
                </div>
                <div className="skill-tier-icon" aria-hidden="true">
                  {info.tier === 4 ? (
                    <Sparkles size={20} className="stat-trophy" />
                  ) : info.tier >= 2 ? (
                    <Award size={20} className="stat-cyan" />
                  ) : info.tier === 1 ? (
                    <CheckCircle2 size={20} className="stat-calendar" />
                  ) : (
                    <Lock size={18} className="muted-icon" />
                  )}
                </div>
              </div>

              <p className="muted-copy">{skill.description}</p>

              <div className="mini-bar-track">
                <div
                  className={`mini-bar-fill tone-${activeTree.color}`}
                  style={{ width: `${info.percent}%` }}
                />
              </div>

              <div className="skill-metrics-line mono-muted">
                <span>
                  Missões: {info.completedCount}/{info.totalMissions}
                </span>
                <span>Aprovadas: {info.approvedCount}</span>
                <span>Dominadas: {info.masteredCount}</span>
              </div>

              {prereqNames.length > 0 && (
                <p className="skill-prereqs">
                  <strong>Pré-requisitos:</strong> {prereqNames.join(", ")}
                </p>
              )}

              <details className="skill-details">
                <summary>
                  Missões &amp; Evidências ({info.relatedMissionIds.length} missões,{" "}
                  {info.evidences.length} evidências)
                </summary>
                <div className="skill-details-body">
                  <div className="skill-mission-links">
                    {info.relatedMissionIds.map((mid) => {
                      const m = MISSIONS.find((item) => item.id === mid);
                      if (!m) return null;
                      return (
                        <button
                          key={mid}
                          type="button"
                          className="link-chip"
                          onClick={() => onOpenMission(mid)}
                        >
                          S{m.week}: {m.title}
                        </button>
                      );
                    })}
                  </div>
                  {info.evidences.length > 0 && (
                    <ul className="evidence-list">
                      {info.evidences.map((ev) => (
                        <li key={ev.missionId}>
                          <strong>{ev.missionTitle}</strong> ({ev.quizScore}%):{" "}
                          {ev.reflectionText || ev.evidenceUrl}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            </article>
          );
        })}
      </section>
    </div>
  );
}
