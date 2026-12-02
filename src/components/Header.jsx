import { motion } from "framer-motion";
import {
  Award,
  LayoutDashboard,
  Map,
  Network,
  Radio,
  Settings,
  Swords,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "campaigns", label: "Campanhas", icon: Map },
  { id: "skills", label: "Habilidades", icon: Network },
  { id: "bosses", label: "Chefes", icon: Swords },
  { id: "achievements", label: "Conquistas", icon: Award },
  { id: "settings", label: "Configurações", icon: Settings },
];

export function Header({ activeView, onChangeView, pendingReviewsCount, researcherName }) {
  return (
    <header className="app-header-wrap">
      <div className="app-header">
        <motion.div
          className="header-icon"
          initial={{ rotate: -8, scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        >
          <Radio size={40} strokeWidth={1.6} aria-hidden="true" />
        </motion.div>
        <div className="header-text">
          <h1>Open RAN Academy</h1>
          <p className="header-subtitle">
            The Researcher&apos;s Journey — 24 Semanas de 5G/6G, O-RAN &amp; IA ({researcherName})
          </p>
        </div>
      </div>

      <nav className="main-nav" aria-label="Navegação principal">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-tab ${isActive ? "active" : ""}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onChangeView(item.id)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{item.label}</span>
              {item.id === "achievements" && pendingReviewsCount > 0 && (
                <span className="nav-badge" aria-label={`${pendingReviewsCount} revisões pendentes`}>
                  {pendingReviewsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
