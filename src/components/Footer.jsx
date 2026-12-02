export function Footer({ onNavigate }) {
  return (
    <footer className="app-footer">
      <div className="footer-links">
        <button
          type="button"
          className="link-btn"
          onClick={() => onNavigate("settings")}
        >
          Backup JSON &amp; Configurações
        </button>
      </div>
      <p className="footer-note">
        Open RAN Academy — Progresso persistido localmente em `localStorage` sem duplicação de XP.
      </p>
    </footer>
  );
}
