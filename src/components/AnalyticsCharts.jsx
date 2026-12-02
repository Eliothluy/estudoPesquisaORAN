export function AnalyticsCharts({ analytics }) {
  const { weeklyProgress, xpCurve, categories, treeProgress } = analytics;

  const maxWeekHours = Math.max(
    16,
    ...weeklyProgress.map((w) => Math.max(w.hours, w.targetHours)),
  );
  const maxXp = Math.max(100, ...(xpCurve.length ? xpCurve.map((p) => p.xp) : [0]));

  const xpPoints =
    xpCurve.length > 0
      ? xpCurve
          .map((pt, idx) => {
            const x =
              xpCurve.length === 1
                ? 240
                : 20 + (idx / (xpCurve.length - 1)) * 440;
            const y = 128 - (pt.xp / maxXp) * 108;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ")
      : "20,128 460,128";

  return (
    <section className="analytics-section" aria-labelledby="analytics-heading">
      <div className="section-header-inline">
        <h2 id="analytics-heading">Telemetria de Evolução &amp; Desempenho</h2>
        <span className="section-hint">
          Acompanhamento das 24 semanas, meta de 12–15h/semana e domínio por árvore
        </span>
      </div>

      <div className="charts-grid">
        {/* 1. Evolução Semanal */}
        <figure className="chart-card">
          <div className="chart-head">
            <h3>Evolução Semanal (24 Semanas)</h3>
            <span className="chart-meta">% concluído por semana</span>
          </div>
          <svg
            viewBox="0 0 480 140"
            className="chart-svg"
            role="img"
            aria-label="Gráfico de barras mostrando o percentual concluído em cada uma das 24 semanas"
          >
            <line x1="12" y1="118" x2="468" y2="118" stroke="var(--border)" />
            {weeklyProgress.map((w, idx) => {
              const barW = 14;
              const gap = 4.6;
              const x = 16 + idx * (barW + gap);
              const h = Math.max(3, (w.percent / 100) * 96);
              const y = 118 - h;
              const fill =
                w.percent === 100
                  ? "var(--emerald)"
                  : w.percent > 0
                    ? "var(--gold)"
                    : "var(--surface-hover)";
              return (
                <g key={w.week}>
                  <rect x={x} y={y} width={barW} height={h} rx="3" fill={fill} />
                  {(w.week === 1 || w.week % 4 === 0) && (
                    <text
                      x={x + barW / 2}
                      y="133"
                      textAnchor="middle"
                      className="chart-axis-text"
                    >
                      S{w.week}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <figcaption className="chart-caption">
            Barras verdes indicam semanas 100% concluídas; douradas indicam semanas em progresso.
          </figcaption>
        </figure>

        {/* 2. Curva de XP Acumulado */}
        <figure className="chart-card">
          <div className="chart-head">
            <h3>Curva de XP Acumulado</h3>
            <span className="chart-meta">
              {xpCurve.length > 0 ? `${xpCurve[xpCurve.length - 1].xp} XP` : "0 XP"}
            </span>
          </div>
          <svg
            viewBox="0 0 480 140"
            className="chart-svg"
            role="img"
            aria-label="Gráfico de linha exibindo a evolução do XP acumulado"
          >
            <line x1="20" y1="128" x2="460" y2="128" stroke="var(--border)" />
            <line x1="20" y1="20" x2="460" y2="20" stroke="var(--border)" strokeDasharray="4 4" />
            <polyline
              fill="none"
              stroke="var(--cyan)"
              strokeWidth="2.8"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={xpPoints}
            />
            {xpCurve.slice(-12).map((pt, idx, arr) => {
              const globalIdx = xpCurve.length - arr.length + idx;
              const x =
                xpCurve.length === 1
                  ? 240
                  : 20 + (globalIdx / (xpCurve.length - 1)) * 440;
              const y = 128 - (pt.xp / maxXp) * 108;
              return (
                <circle
                  key={`${pt.date}-${globalIdx}`}
                  cx={x}
                  cy={y}
                  r="3.2"
                  fill="var(--gold)"
                />
              );
            })}
          </svg>
          <figcaption className="chart-caption">
            Crescimento monotônico sem duplicações por atividade ou chefe derrotado.
          </figcaption>
        </figure>

        {/* 3. Horas Estudadas por Semana */}
        <figure className="chart-card">
          <div className="chart-head">
            <h3>Horas Estudadas por Semana</h3>
            <span className="chart-meta">Meta: 12–15 h/sem</span>
          </div>
          <svg
            viewBox="0 0 480 140"
            className="chart-svg"
            role="img"
            aria-label="Gráfico comparando horas registradas por semana com a faixa alvo de 12 a 15 horas"
          >
            {(() => {
              const y12 = 118 - (12 / maxWeekHours) * 96;
              const y15 = 118 - (15 / maxWeekHours) * 96;
              return (
                <rect
                  x="12"
                  y={y15}
                  width="456"
                  height={Math.max(4, y12 - y15)}
                  fill="rgba(46, 204, 113, 0.14)"
                />
              );
            })()}
            <line x1="12" y1="118" x2="468" y2="118" stroke="var(--border)" />
            {weeklyProgress.map((w, idx) => {
              const barW = 14;
              const gap = 4.6;
              const x = 16 + idx * (barW + gap);
              const h = Math.max(2, (w.hours / maxWeekHours) * 96);
              const y = 118 - h;
              return (
                <g key={w.week}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx="3"
                    fill={w.hours > 0 ? "var(--cyan)" : "var(--surface-hover)"}
                  />
                  {(w.week === 1 || w.week % 4 === 0) && (
                    <text
                      x={x + barW / 2}
                      y="133"
                      textAnchor="middle"
                      className="chart-axis-text"
                    >
                      S{w.week}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <figcaption className="chart-caption">
            Faixa verde indica a banda sustentável de 12–15 horas semanais.
          </figcaption>
        </figure>

        {/* 4. Missões por Categoria */}
        <figure className="chart-card">
          <div className="chart-head">
            <h3>Missões por Categoria</h3>
            <span className="chart-meta">Equilíbrio teoria &amp; prática</span>
          </div>
          <div className="mini-bars">
            {categories.map((cat) => (
              <div key={cat.id} className="mini-bar-row">
                <div className="mini-bar-label">
                  <span>{cat.label}</span>
                  <span className="mono-muted">
                    {cat.done}/{cat.total} ({cat.percent}%)
                  </span>
                </div>
                <div className="mini-bar-track">
                  <div
                    className="mini-bar-fill"
                    style={{ width: `${cat.percent}%`, background: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <figcaption className="chart-caption">
            Progresso dividido entre missões Principais, Práticas, Revisão e Secundárias.
          </figcaption>
        </figure>

        {/* 5. Evolução das Árvores de Habilidades */}
        <figure className="chart-card chart-card-wide">
          <div className="chart-head">
            <h3>Evolução das Árvores de Habilidades</h3>
            <span className="chart-meta">Domínio médio ponderado por avaliações e evidências</span>
          </div>
          <div className="trees-mini-grid">
            {treeProgress.map((tree) => (
              <div key={tree.id} className="tree-mini-item">
                <div className="mini-bar-label">
                  <span>{tree.shortName}</span>
                  <span className="mono-muted">
                    {tree.mastered}/{tree.totalSkills} dominadas • {tree.avgPercent}%
                  </span>
                </div>
                <div className="mini-bar-track">
                  <div
                    className={`mini-bar-fill tone-${tree.color}`}
                    style={{ width: `${tree.avgPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <figcaption className="chart-caption">
            Habilidades avançam apenas com avaliações aprovadas, práticas e chefes vinculados.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
