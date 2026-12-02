import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, FolderGit2, Lock, Unlock } from "lucide-react";
import { MODULES, PROJECTS } from "../data/campaigns.js";
import { MISSION_TYPES } from "../data/config.js";
import { MISSIONS, WEEKS } from "../data/missions.js";
import { isMissionDone, isWeekUnlocked } from "../utils/progression.js";
import { MissionCard } from "./MissionCard.jsx";

export function CampaignsView({
  state,
  campaignSummaries,
  missionStatusMap,
  initialWeek,
  onOpenMission,
}) {
  const [selectedCampaignId, setSelectedCampaignId] = useState(() => {
    const w = WEEKS.find((wk) => wk.week === initialWeek);
    return w?.campaignId ?? "c1";
  });
  const [selectedWeek, setSelectedWeek] = useState(initialWeek || 1);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const activeCampaign =
    campaignSummaries.find((c) => c.id === selectedCampaignId) ??
    campaignSummaries[0];

  const campaignWeeks = useMemo(
    () => WEEKS.filter((w) => w.campaignId === activeCampaign.id),
    [activeCampaign.id],
  );

  const activeWeekMeta =
    campaignWeeks.find((w) => w.week === selectedWeek) ?? campaignWeeks[0];

  const activeModule = MODULES.find((m) => m.id === activeWeekMeta?.moduleId);
  const activeProject = PROJECTS.find((p) => p.id === activeWeekMeta?.projectId);

  const weekMissions = useMemo(() => {
    return MISSIONS.filter((m) => m.week === activeWeekMeta?.week).filter((m) => {
      if (typeFilter !== "all" && m.type !== typeFilter) return false;
      const st = missionStatusMap[m.id];
      if (statusFilter === "available") return st === "available" || st === "in_progress";
      if (statusFilter === "done")
        return st === "completed" || st === "approved" || st === "mastered";
      if (statusFilter === "locked") return st === "locked";
      return true;
    });
  }, [activeWeekMeta, typeFilter, statusFilter, missionStatusMap]);

  const handleSelectCampaign = (campaign) => {
    setSelectedCampaignId(campaign.id);
    const firstWeek = WEEKS.find((w) => w.campaignId === campaign.id)?.week ?? 1;
    setSelectedWeek(firstWeek);
  };

  return (
    <div className="campaigns-view">
      {/* Mapa das 4 Campanhas */}
      <section aria-labelledby="campaigns-map-heading">
        <div className="section-header-inline">
          <h2 id="campaigns-map-heading">Mapa das 4 Campanhas (24 Semanas)</h2>
          <span className="section-hint">
            Progressão sequencial com pré-requisitos (Modo Explorar Livre:{" "}
            {state.settings.freeExploreMode ? "Ativo" : "Desativado"})
          </span>
        </div>

        <div className="campaigns-grid">
          {campaignSummaries.map((camp) => {
            const isSelected = camp.id === activeCampaign.id;
            return (
              <button
                key={camp.id}
                type="button"
                className={`campaign-card tone-${camp.color} ${isSelected ? "selected" : ""}`}
                onClick={() => handleSelectCampaign(camp)}
                aria-pressed={isSelected}
              >
                <div className="campaign-card-head">
                  <span className="campaign-roman">Campanha {camp.roman}</span>
                  <span className="mono-muted">
                    Sem. {camp.weeksRange[0]}–{camp.weeksRange[1]}
                  </span>
                </div>
                <h3>{camp.name}</h3>
                <p className="campaign-sub">{camp.subtitle}</p>
                <div className="mini-bar-track">
                  <div
                    className={`mini-bar-fill tone-${camp.color}`}
                    style={{ width: `${camp.percent}%` }}
                  />
                </div>
                <div className="campaign-card-foot">
                  <span>
                    {camp.doneMissions}/{camp.totalMissions} missões
                  </span>
                  <span>
                    {camp.bossDefeated ? "Chefe derrotado" : "Chefe pendente"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seletor de Semanas dentro da Campanha */}
      <section className="panel-card" aria-label="Seleção semanal da campanha">
        <div className="weeks-strip" role="group" aria-label="Semanas da campanha">
          {campaignWeeks.map((wk) => {
            const unlocked = isWeekUnlocked(
              wk.week,
              MISSIONS,
              state.missionStates,
              state.settings.freeExploreMode,
            );
            const wkMissions = MISSIONS.filter((m) => m.week === wk.week);
            const doneCount = wkMissions.filter((m) =>
              isMissionDone(state.missionStates[m.id]),
            ).length;
            const isActive = wk.week === activeWeekMeta.week;
            return (
              <button
                key={wk.week}
                type="button"
                className={`week-pill ${isActive ? "active" : ""} ${
                  doneCount === wkMissions.length ? "week-done" : ""
                }`}
                onClick={() => setSelectedWeek(wk.week)}
                aria-pressed={isActive}
              >
                <span className="week-pill-top">
                  {unlocked ? (
                    doneCount === wkMissions.length ? (
                      <CheckCircle2 size={13} aria-hidden="true" />
                    ) : (
                      <Unlock size={13} aria-hidden="true" />
                    )
                  ) : (
                    <Lock size={13} aria-hidden="true" />
                  )}
                  Sem. {wk.week}
                </span>
                <span className="mono-muted">
                  {doneCount}/{wkMissions.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detalhes da Semana e Módulo */}
        <div className="week-overview">
          <div className="week-overview-main">
            <span className="pill pill-gold">{activeModule?.title}</span>
            <h3>
              Semana {activeWeekMeta.week}: {activeWeekMeta.title}
            </h3>
            <p className="muted-copy">{activeModule?.objective}</p>
            <div className="week-criteria-grid">
              <div>
                <strong>Entregável da Semana:</strong> {activeWeekMeta.deliverable}
              </div>
              <div>
                <strong>Critério de Domínio:</strong> {activeWeekMeta.masteryCriterion}
              </div>
            </div>
          </div>

          <details className="module-topics-details">
            <summary>
              <BookOpen size={15} aria-hidden="true" /> Tópicos do {activeModule?.title} (
              {activeWeekMeta.estimatedHours}h estimadas)
            </summary>
            <ul className="topics-list">
              {activeModule?.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
        </div>

        {/* Card de Projeto Prático quando a semana possui marco */}
        {activeProject && (
          <div className="project-highlight">
            <div className="project-highlight-head">
              <FolderGit2 size={18} aria-hidden="true" />
              <strong>{activeProject.title}</strong>
            </div>
            <p>{activeProject.scientificProblem}</p>
            <div className="project-details-grid">
              <div>
                <strong>Objetivo:</strong> {activeProject.objective}
              </div>
              <div>
                <strong>Algoritmos &amp; Ferramentas:</strong>{" "}
                {[...activeProject.algorithms, ...activeProject.tools].join(" • ")}
              </div>
              <div>
                <strong>Arquitetura:</strong> {activeProject.architecture}
              </div>
              <div>
                <strong>Métricas &amp; Resultado Esperado:</strong>{" "}
                {activeProject.metrics.join(", ")} — {activeProject.expectedResult}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Filtros e Lista de Missões */}
      <section aria-label="Missões da semana selecionada">
        <div className="mission-filters-bar">
          <div className="filter-tabs" role="group" aria-label="Filtrar por tipo de missão">
            {[
              { id: "all", label: "Todas" },
              ...Object.values(MISSION_TYPES).map((t) => ({ id: t.id, label: t.label })),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-tab ${typeFilter === item.id ? "active" : ""}`}
                aria-pressed={typeFilter === item.id}
                onClick={() => setTypeFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="filter-tabs" role="group" aria-label="Filtrar por estado">
            {[
              { id: "all", label: "Todos estados" },
              { id: "available", label: "Disponíveis" },
              { id: "done", label: "Concluídas" },
              { id: "locked", label: "Bloqueadas" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-tab ${statusFilter === item.id ? "active" : ""}`}
                aria-pressed={statusFilter === item.id}
                onClick={() => setStatusFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="missions-grid">
          {weekMissions.length === 0 ? (
            <div className="panel-card">
              <p className="muted-copy">Nenhuma missão corresponde aos filtros selecionados nesta semana.</p>
            </div>
          ) : (
            weekMissions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                status={missionStatusMap[mission.id]}
                record={state.missionStates[mission.id]}
                xpRewards={state.settings.xpRewards}
                onOpen={onOpenMission}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
