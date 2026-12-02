import { useRef, useState } from "react";
import { Download, RotateCcw, Save, Upload } from "lucide-react";
import { WEEKDAY_LABELS, XP_CATEGORY_LABELS } from "../data/config.js";

export function SettingsView({
  state,
  onUpdateSettings,
  onRestoreDefaultXp,
  onExportBackup,
  onImportBackup,
  onResetAllProgress,
}) {
  const resetDialogRef = useRef(null);
  const fileInputRef = useRef(null);

  const [researcherName, setResearcherName] = useState(state.settings.researcherName);
  const [weeklyGoalHours, setWeeklyGoalHours] = useState(
    String(state.settings.weeklyGoalHours),
  );
  const [freeExploreMode, setFreeExploreMode] = useState(state.settings.freeExploreMode);
  const [plannedRestDays, setPlannedRestDays] = useState(state.settings.plannedRestDays);
  const [xpRewards, setXpRewards] = useState(state.settings.xpRewards);
  const [backupText, setBackupText] = useState("");
  const [importFeedback, setImportFeedback] = useState(null);

  const toggleWeekday = (dayId) => {
    setPlannedRestDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId],
    );
  };

  const handleSaveGeneral = (e) => {
    e.preventDefault();
    onUpdateSettings({
      researcherName: researcherName.trim() || "Pesquisador(a)",
      weeklyGoalHours: Math.max(1, Math.min(60, Number(weeklyGoalHours) || 14)),
      freeExploreMode,
      plannedRestDays,
      xpRewards,
    });
  };

  const handleDownloadBackup = () => {
    const json = onExportBackup();
    setBackupText(json);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `openran-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? "");
      setBackupText(content);
      const res = onImportBackup(content);
      setImportFeedback(res);
    };
    reader.readAsText(file);
  };

  const handleImportPaste = () => {
    const res = onImportBackup(backupText);
    setImportFeedback(res);
  };

  const handleConfirmReset = () => {
    onResetAllProgress();
    resetDialogRef.current?.close();
  };

  return (
    <div className="settings-view">
      <form className="panel-card settings-form" onSubmit={handleSaveGeneral}>
        <h2>Perfil, Ritmo Semanal &amp; Progressão</h2>

        <div className="settings-two-col">
          <div className="field-stack">
            <label htmlFor="cfg-name">Nome do Pesquisador(a)</label>
            <input
              id="cfg-name"
              type="text"
              value={researcherName}
              onChange={(e) => setResearcherName(e.target.value)}
            />
          </div>

          <div className="field-stack">
            <label htmlFor="cfg-hours">Meta semanal de estudo (horas)</label>
            <input
              id="cfg-hours"
              type="number"
              min="1"
              max="60"
              value={weeklyGoalHours}
              onChange={(e) => setWeeklyGoalHours(e.target.value)}
            />
          </div>
        </div>

        <div className="field-stack">
          <span className="field-label">Dias fixos de descanso planejados (preservam streak)</span>
          <div className="weekday-chips">
            {WEEKDAY_LABELS.map((day) => {
              const active = plannedRestDays.includes(day.id);
              return (
                <button
                  key={day.id}
                  type="button"
                  className={`week-day-chip ${active ? "active" : ""}`}
                  aria-pressed={active}
                  onClick={() => toggleWeekday(day.id)}
                >
                  {day.short}
                </button>
              );
            })}
          </div>
        </div>

        <label className="checkbox-inline">
          <input
            type="checkbox"
            checked={freeExploreMode}
            onChange={(e) => setFreeExploreMode(e.target.checked)}
          />
          <span>
            <strong>Modo Explorar Livre:</strong> permite abrir e testar missões/chefes futuros fora da ordem sequencial recomendada.
          </span>
        </label>

        <div className="section-header-inline">
          <h3>Tabela Configurável de XP</h3>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              onRestoreDefaultXp();
              setXpRewards({
                reading: 20,
                lecture: 15,
                exercise: 30,
                review: 20,
                practice: 50,
                paper: 40,
                project: 100,
                boss: 200,
              });
            }}
          >
            Restaurar padrões
          </button>
        </div>

        <div className="xp-config-grid">
          {Object.entries(XP_CATEGORY_LABELS).map(([key, label]) => (
            <div key={key} className="field-stack">
              <label htmlFor={`xp-${key}`}>{label}</label>
              <input
                id={`xp-${key}`}
                type="number"
                min="0"
                max="5000"
                value={xpRewards[key] ?? 0}
                onChange={(e) =>
                  setXpRewards((prev) => ({
                    ...prev,
                    [key]: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
              />
            </div>
          ))}
        </div>

        <div className="settings-actions">
          <button type="submit" className="primary-btn">
            <Save size={15} aria-hidden="true" /> Salvar Configurações
          </button>
        </div>
      </form>

      {/* Backup & Restauração JSON */}
      <section className="panel-card" aria-labelledby="backup-heading">
        <h2 id="backup-heading">Exportação &amp; Importação de Backup JSON</h2>
        <p className="muted-copy">
          Os dados ficam persistidos localmente no navegador (`localStorage`), isolados em `src/services/storage.js` para facilitar futura migração a banco de dados. Exporte backups periódicos para não perder sua jornada.
        </p>

        <div className="backup-buttons">
          <button type="button" className="primary-btn" onClick={handleDownloadBackup}>
            <Download size={15} aria-hidden="true" /> Exportar Backup (.json)
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} aria-hidden="true" /> Carregar Arquivo JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={handleFileUpload}
          />
        </div>

        <div className="field-stack">
          <label htmlFor="backup-json-area">Ou cole o JSON de backup abaixo para importar:</label>
          <textarea
            id="backup-json-area"
            rows="6"
            placeholder='{"app":"open-ran-academy","data":{...}}'
            value={backupText}
            onChange={(e) => setBackupText(e.target.value)}
          />
        </div>

        <div className="backup-buttons">
          <button type="button" className="secondary-btn" onClick={handleImportPaste}>
            Restaurar do Texto JSON
          </button>
        </div>

        {importFeedback && (
          <p
            className={`quiz-feedback ${importFeedback.ok ? "ok" : "err"}`}
            role="status"
          >
            {importFeedback.ok
              ? "Backup restaurado e validado com sucesso."
              : importFeedback.error}
          </p>
        )}
      </section>

      {/* Zona de Reinício com diálogo nativo seguro */}
      <section className="panel-card danger-zone" aria-labelledby="danger-heading">
        <h2 id="danger-heading">Reiniciar Jornada</h2>
        <p className="muted-copy">
          Apaga todo XP, níveis, missões, chefes e registros salvos no navegador. Faça um backup JSON antes caso queira preservar seu histórico.
        </p>
        <button
          type="button"
          className="reset-button"
          onClick={() => resetDialogRef.current?.showModal()}
        >
          <RotateCcw size={15} aria-hidden="true" /> Reiniciar toda a jornada
        </button>

        <dialog
          ref={resetDialogRef}
          className="rpg-dialog confirm-dialog"
          aria-labelledby="reset-confirm-title"
        >
          <div className="dialog-shell">
            <h1 id="reset-confirm-title" className="dialog-title">
              Confirmar reinício completo?
            </h1>
            <p className="muted-copy">
              Esta ação zera todo o progresso armazenado em `localStorage`. Você não perderá nada se tiver exportado seu arquivo JSON antes.
            </p>
            <div className="dialog-actions">
              <button
                type="button"
                className="secondary-btn"
                autoFocus
                onClick={() => resetDialogRef.current?.close()}
              >
                Cancelar e Manter Progresso
              </button>
              <button
                type="button"
                className="reset-button"
                onClick={handleConfirmReset}
              >
                Confirmar Reinício
              </button>
            </div>
          </div>
        </dialog>
      </section>
    </div>
  );
}
