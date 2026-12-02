export const DEFAULT_XP_REWARDS = {
  reading: 20,
  lecture: 15,
  exercise: 30,
  review: 20,
  practice: 50,
  paper: 40,
  project: 100,
  boss: 200,
};

export const MASTERY_BONUS_XP = 15;

export const XP_CATEGORY_LABELS = {
  reading: "Leitura teórica concluída",
  lecture: "Aula ou vídeo estudado",
  exercise: "Exercícios resolvidos",
  review: "Revisão de conteúdo",
  practice: "Implementação prática",
  paper: "Leitura e análise de artigo científico",
  project: "Projeto concluído",
  boss: "Desafio de chefe concluído",
};

export const MISSION_TYPES = {
  main: {
    id: "main",
    label: "Principal",
    description: "Atividade obrigatória da trilha curricular.",
    tone: "gold",
  },
  practice: {
    id: "practice",
    label: "Prática",
    description: "Programação, experimentos e entregáveis.",
    tone: "cyan",
  },
  review: {
    id: "review",
    label: "Revisão",
    description: "Retenção ativa e consolidação sem consulta.",
    tone: "violet",
  },
  secondary: {
    id: "secondary",
    label: "Secundária",
    description: "Aprofundamento bibliográfico e documentação.",
    tone: "emerald",
  },
};

export const MISSION_STATUS_LABELS = {
  locked: "Bloqueada",
  available: "Disponível",
  in_progress: "Em andamento",
  completed: "Concluída",
  approved: "Aprovada",
  mastered: "Dominada",
};

export const LEVELS = [
  { level: 1, title: "Novato", xp: 0 },
  { level: 2, title: "Aprendiz de Telecomunicações", xp: 250 },
  { level: 3, title: "Engenheiro de Redes", xp: 600 },
  { level: 4, title: "Desenvolvedor de IA", xp: 1050 },
  { level: 5, title: "Especialista em Machine Learning", xp: 1550 },
  { level: 6, title: "Engenheiro de Open RAN", xp: 2150 },
  { level: 7, title: "Pesquisador em DRL", xp: 2800 },
  { level: 8, title: "Arquiteto de xApps", xp: 3500 },
  { level: 9, title: "Cientista de Redes", xp: 4250 },
  { level: 10, title: "Open RAN Master", xp: 5000 },
];

export const WEEKLY_TARGET_HOURS = { min: 12, max: 15 };

export const WEEKDAY_LABELS = [
  { id: 0, short: "Dom", label: "Domingo" },
  { id: 1, short: "Seg", label: "Segunda" },
  { id: 2, short: "Ter", label: "Terça" },
  { id: 3, short: "Qua", label: "Quarta" },
  { id: 4, short: "Qui", label: "Quinta" },
  { id: 5, short: "Sex", label: "Sexta" },
  { id: 6, short: "Sáb", label: "Sábado" },
];
