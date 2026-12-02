export const CAMPAIGNS = [
  {
    id: "c1",
    roman: "I",
    name: "Foundations",
    subtitle: "Fundações de Redes Móveis, Matemática Instrumental e Python",
    weeksRange: [1, 6],
    moduleIds: ["m1", "m3"],
    bossId: "boss-1",
    color: "gold",
    summary:
      "Construa a base física/protocolar do 4G/5G/6G e a matemática instrumental vetorizada em Python (com apoio leve de Entendendo Algoritmos).",
  },
  {
    id: "c2",
    roman: "II",
    name: "Intelligence & Architecture",
    subtitle: "Arquitetura Open RAN, RIC e Machine Learning Clássico",
    weeksRange: [7, 12],
    moduleIds: ["m2", "m4"],
    bossId: "boss-3",
    color: "cyan",
    summary:
      "Domine a anatomia O-RAN (E2, A1, O1, O2, KPM/RC) e construa modelos clássicos de ML com validação temporal no Projeto 1.",
  },
  {
    id: "c3",
    roman: "III",
    name: "Advanced Intelligence",
    subtitle: "Deep Learning, DRL e Casos de Uso O-RAN",
    weeksRange: [13, 18],
    moduleIds: ["m5", "m6"],
    bossId: "boss-4",
    color: "violet",
    summary:
      "Domine PyTorch, LSTMs, formulação de MDPs, DQN, PPO e SAC aplicados a Network Slicing, Traffic Steering e conflitos de xApps no Projeto 2.",
  },
  {
    id: "c4",
    roman: "IV",
    name: "Research Engineering",
    subtitle: "Engenharia de xApps/rApps, C++ de apoio, NS-3 e Rigor IEEE",
    weeksRange: [19, 24],
    moduleIds: ["m7", "m8"],
    bossId: "boss-6",
    color: "emerald",
    summary:
      "Empacote xApps ONNX/RMR/SDL, integre políticas A1, domine o básico de C++ para NS-3/ns-O-RAN e execute campanhas Monte Carlo no Projeto 3.",
  },
];

export const MODULES = [
  {
    id: "m1",
    order: 1,
    campaignId: "c1",
    weeks: [1, 2, 3],
    title: "Módulo 1 — Fundamentos de Redes Móveis",
    level: "Fundamental",
    objective:
      "Compreender como o sinal viaja do núcleo da rede até o dispositivo móvel, como o espectro é dividido e por que a arquitetura tradicional engessava a inovação.",
    topics: [
      "Evolução 4G LTE -> 5G NR (SA vs NSA, CUPS, 5GC vs EPC)",
      "Pilha protocolar 3GPP: PHY (OFDMA, numerologias, slots, PRBs, CQI, SINR), MAC (scheduling, HARQ, BSR), RLC, PDCP e RRC",
      "Pilares 5G (eMBB, URLLC, mMTC) e visão 6G (AI-native, sub-THz, RIS, ISAC)",
      "De BBU monolítica para C-RAN, SDN, NFV e Functional Splits 3GPP (Split 7.2x e Split 2)",
    ],
  },
  {
    id: "m3",
    order: 2,
    campaignId: "c1",
    weeks: [4, 5, 6],
    title: "Módulo 3 — Fundamentos Matemáticos e Computacionais para IA",
    level: "Fundamental",
    objective:
      "Adquirir a matemática que sustenta os algoritmos de ML/RL e dominar o ferramental científico em Python.",
    topics: [
      "Álgebra Linear: vetores, matrizes, normas L1/L2, autovalores/autovetores e tensores",
      "Cálculo Diferencial: derivadas parciais, gradiente, regra da cadeia e Jacobiana",
      "Probabilidade e Estatística: variáveis aleatórias, esperança, Gaussiana, Poisson, Rayleigh/Rician, Bayes, Cadeias de Markov e CCDF",
      "Otimização Matemática: convexidade, SGD/Adam e multiplicadores de Lagrange",
      "Stack Python 3: venv/conda, NumPy vetorizado, Pandas temporal, Matplotlib/Seaborn e Scikit-learn",
    ],
  },
  {
    id: "m2",
    order: 3,
    campaignId: "c2",
    weeks: [7, 8, 9],
    title: "Módulo 2 — Arquitetura Open RAN",
    level: "Fundamental / Intermediário",
    objective:
      "Dominar a anatomia da arquitetura O-RAN Alliance e entender exatamente onde o código de controle inteligente se acopla à rede.",
    topics: [
      "Princípios O-RAN: desagregação, interfaces abertas, virtualização e inteligência embarcada",
      "Nós desagregados: O-RU, O-DU, O-CU-CP, O-CU-UP e SMO",
      "Non-RT RIC (> 1 s) vs Near-RT RIC (10 ms a 1 s)",
      "Interfaces E2, A1, O1 e O2; diferença entre E2AP e Service Models (E2SM-KPM e E2SM-RC)",
      "O-RAN Alliance (WG1–WG11) vs O-RAN Software Community (O-RAN SC) e fluxos WG2 AI/ML",
    ],
  },
  {
    id: "m4",
    order: 4,
    campaignId: "c2",
    weeks: [10, 11, 12],
    title: "Módulo 4 — Machine Learning Clássico",
    level: "Intermediário",
    objective:
      "Resolver problemas de predição e classificação em redes com rigor temporal sem recorrer desnecessariamente a Deep Learning.",
    topics: [
      "Regressão Linear/Ridge, Random Forest Regressor, XGBoost e LightGBM em tráfego e CQI",
      "Classificação (Árvores de Decisão, Random Forest, SVM) para interferência e anomalias",
      "Agrupamento (K-Means, DBSCAN) para perfilamento de mobilidade e energia",
      "Feature engineering temporal, TimeSeriesSplit e prevenção de data leakage/overfitting",
    ],
  },
  {
    id: "m5",
    order: 5,
    campaignId: "c3",
    weeks: [13, 14, 15],
    title: "Módulo 5 — Deep Learning e Reinforcement Learning",
    level: "Intermediário / Avançado",
    objective:
      "Dominar arquiteturas neurais temporais e algoritmos de decisão sequencial que compõem o estado da arte em xApps e rApps.",
    topics: [
      "PyTorch: MLPs, ativação, perdas, Backpropagation, Dropout e BatchNorm",
      "Redes temporais (LSTM, GRU) e CNNs 1D para séries temporais de rádio",
      "Fundamentos de RL e MDPs (S, A, P, R, gamma), Equação de Bellman e Q-Learning",
      "DRL: DQN, Double DQN, Policy Gradient, PPO, SAC e noções de MARL/Federated Learning",
    ],
  },
  {
    id: "m6",
    order: 6,
    campaignId: "c3",
    weeks: [16, 17, 18],
    title: "Módulo 6 — IA Aplicada ao Open RAN",
    level: "Avançado",
    objective:
      "Mapear problemas de engenharia de telecomunicações para formulações de IA respeitando a arquitetura e as escalas de tempo O-RAN.",
    topics: [
      "Regra de ouro arquitetural: escopo, tempo e interfaces de rApps vs xApps",
      "Network Slicing dinâmico (alocação de PRBs eMBB/URLLC/mMTC com SLA)",
      "Traffic Steering / Handover inteligente, Link Adaptation e Energy Saving",
      "Conflitos entre xApps (diretos, indiretos e implícitos) e mitigação no Near-RT RIC",
    ],
  },
  {
    id: "m7",
    order: 7,
    campaignId: "c4",
    weeks: [19, 20, 21],
    title: "Módulo 7 — Desenvolvimento e Implementação de xApps e rApps",
    level: "Avançado",
    objective:
      "Construir a arquitetura de software de xApps e rApps, exportar modelos em ONNX e dominar o essencial de C++ de apoio para ler/compilar cenários NS-3.",
    topics: [
      "Anatomia da xApp no O-RAN SC: Docker, config-file.json, App Manager, RMR, SDL (Redis) e ASN.1",
      "xApps em Python (ricxappframe) vs C++ e otimização de inferência via ONNX Runtime",
      "rApps REST/HTTP no Non-RT RIC: coleta O1/VES e publicação de políticas JSON via A1-PMS",
      "Apoio leve em C++ para NS-3: compilação, ponteiros inteligentes Ptr<T> e Trace Sources",
    ],
  },
  {
    id: "m8",
    order: 8,
    campaignId: "c4",
    weeks: [22, 23, 24],
    title: "Módulo 8 — Simulação NS-3 e Avaliação Científica",
    level: "Avançado",
    objective:
      "Montar bancadas experimentais reproduzíveis conectando NS-3 (ns-O-RAN / 5G-LENA) ao Near-RT RIC com rigor estatístico de publicação IEEE.",
    topics: [
      "Arquitetura do NS-3, cenários 5G (5G-LENA / ns-3-mmwave) e ponte E2 no ns-O-RAN",
      "ns-o-ran-gym / Gymnasium e pipelines de telemetria InfluxDB, Telegraf e Grafana",
      "Laço fechado NS-3 <-> E2 <-> Near-RT RIC <-> xApp sob variação de carga de UEs",
      "Rigor experimental: 15+ sementes Monte Carlo, IC 95%, CCDF de cauda e baselines 3GPP",
    ],
  },
];

export const PROJECTS = [
  {
    id: "p1",
    week: 12,
    campaignId: "c2",
    moduleId: "m4",
    title: "Projeto 1 (Iniciante) — Predição de Tráfego Celular e Detecção de Anomalias de KPIs",
    scientificProblem:
      "O provisionamento estático de recursos computacionais na O-DU e de espectro na O-RU gera subutilização em horários ociosos e congestionamento em picos súbitos de demanda.",
    objective:
      "Desenvolver um pipeline de ML (simulando uma rApp analítica no Non-RT RIC) para prever carga de tráfego por célula (15–60 min) e classificar estados anômalos de canal.",
    algorithms: ["Random Forest Regressor", "XGBoost / LightGBM", "Baselines: Média Móvel Simples e ARIMA"],
    tools: ["Python 3", "Pandas", "Scikit-learn", "XGBoost", "Jupyter Notebook", "Datasets abertos de KPIs"],
    architecture:
      "Ingestão O1 simulada -> Feature engineering temporal (lags, hora, variância de SINR) -> TimeSeriesSplit -> Políticas JSON simulando saída A1.",
    metrics: ["RMSE", "MAE", "MAPE", "Precision", "Recall", "F1-Score"],
    expectedResult:
      "Redução >= 20% no erro de predição frente à baseline estatística, com análise de importância das variáveis.",
    publicationPath: "rApps preditivas leves combinadas com explicabilidade (SHAP/LIME) para operadores.",
  },
  {
    id: "p2",
    week: 18,
    campaignId: "c3",
    moduleId: "m6",
    title: "Projeto 2 (Intermediário) — Alocação Dinâmica de PRBs em Network Slicing via DRL",
    scientificProblem:
      "Slices com requisitos conflitantes — eMBB (alta vazão) e URLLC (baixa latência) — competem pelos mesmos Physical Resource Blocks (PRBs), onde regras estáticas falham sob carga dinâmica.",
    objective:
      "Projetar e treinar um agente DRL em Gymnasium capaz de particionar dinamicamente os PRBs entre slices eMBB, URLLC e mMTC respeitando os limiares de SLA.",
    algorithms: ["PPO", "SAC", "Baselines: Alocação Estática e Queue-Aware Heuristic"],
    tools: ["Python 3", "Gymnasium (gym.Env)", "PyTorch", "Stable-Baselines3", "TensorBoard", "ONNX"],
    architecture:
      "Canal sem fio simulado (perda de percurso + Rayleigh, chegadas Poisson/CBR) -> Estado (filas, CQI médio, violação SLA) -> Ação contínua via Softmax -> Recompensa com penalidade URLLC.",
    metrics: ["Vazão agregada eMBB (Mbps)", "99º percentil de latência URLLC (ms)", "Taxa de violação de SLA (%)", "Convergência"],
    expectedResult:
      "Violação de SLA URLLC < 1% com vazão eMBB superior às baselines heurísticas sob variação de tráfego.",
    publicationPath: "Safe RL / Lagrangian PPO com quantização de incerteza para conferências IEEE (ICC, Globecom, VTC).",
  },
  {
    id: "p3",
    week: 24,
    campaignId: "c4",
    moduleId: "m8",
    title: "Projeto 3 (Avançado) — xApp Inteligente Integrada ao Near-RT RIC e NS-3 (ns-O-RAN)",
    scientificProblem:
      "Políticas treinadas em ambientes simplificados degradam diante da pilha 3GPP completa (HARQ, segmentação RLC, atrasos E2 e mobilidade real).",
    objective:
      "Implementar uma xApp de Traffic Steering / Handover ou RAN Slicing com o framework O-RAN SC, conectá-la via E2 real ao ns-O-RAN e executar campanha reproduzível.",
    algorithms: ["Agente DRL pré-treinado (PPO / Double DQN) exportado em ONNX para inferência <= 10–50 ms"],
    tools: ["Docker", "Near-RT RIC (O-RAN SC)", "ricxappframe (Python)", "NS-3 + ns-O-RAN", "C++ básico", "InfluxDB/Grafana"],
    architecture:
      "Cenário multi-célula NS-3 emitindo E2SM-KPM (100 ms) -> E2 Termination & RMR -> xApp (SDL Redis + inferência ONNX) -> Comando E2SM-RC de volta ao NS-3.",
    metrics: ["Control loop latency da xApp", "Throughput médio e 5º percentil (borda)", "Latência PDCP", "Ping-pong de Handover", "Perda de pacotes"],
    expectedResult:
      "Laço fechado funcional entre Near-RT RIC e NS-3 com ganhos estatísticos (IC 95% sobre 15+ sementes) frente ao padrão 3GPP.",
    publicationPath: "Arquitetura experimental pronta para periódicos IEEE (TWC, TNSM, TMC).",
  },
];
