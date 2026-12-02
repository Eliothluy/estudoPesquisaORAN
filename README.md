# Open RAN Academy — The Researcher's Journey

Aplicação web gamificada em formato de **RPG de Estudos** desenvolvida para acompanhar a trilha aplicada de **24 semanas (4 Campanhas, 8 Módulos, 3 Projetos e 6 Chefes)** em **5G/6G, Arquitetura Open RAN, Inteligência Artificial (ML/DL/DRL)** e **Engenharia Experimental com xApps, rApps e NS-3 (*ns-O-RAN*)**.

Construída tomando como inspiração visual, estrutural e arquitetural o repositório [Eliothluy/rpg-cheching-estudo](https://github.com/Eliothluy/rpg-cheching-estudo) (*Taverna do Dev — RPG Check-in*).

---

## Como rodar

### Pré-requisitos
- **Node.js** 20+ e **npm**

### Instalação e desenvolvimento
```bash
npm install
npm run dev
```
Acesse `http://localhost:5173`.

### Testes, Lint e Build de Produção
```bash
npm test      # Executa a suíte Vitest (regras de XP, desbloqueio, chefes, streak, backup)
npm run lint  # Validação ESLint
npm run build # Gera o bundle otimizado em dist/
npm run preview
```

---

## Funcionalidades Implementadas

- **4 Campanhas e 24 Semanas Fidedignas ao Currículo:**
  - **Campanha I — Foundations (Semanas 1–6):** Redes Móveis 4G/5G/6G & Softwarização (Módulo 1) + Matemática Instrumental & Python Científico (Módulo 3), incluindo apoio de *Entendendo Algoritmos*.
  - **Campanha II — Intelligence & Architecture (Semanas 7–12):** Arquitetura Open RAN, RIC, E2/A1/O1/O2 e E2SM-KPM/RC (Módulo 2) + Machine Learning Clássico e **Projeto 1** (Módulo 4, com *Mãos à Obra* Parte I).
  - **Campanha III — Advanced Intelligence (Semanas 13–18):** Deep Learning (PyTorch/LSTM) e Deep Reinforcement Learning (MDPs, DQN, PPO, SAC, Offline RL) (Módulo 5) + IA aplicada a O-RAN, Slicing, Traffic Steering, Conflitos e **Projeto 2** (Módulo 6).
  - **Campanha IV — Research Engineering (Semanas 19–24):** xApps (RMR/SDL/ONNX), rApps/A1, C++ leve de apoio para NS-3 (Módulo 7) + *ns-O-RAN*, testes de estresse, campanha Monte Carlo e **Projeto 3** (Módulo 8).
- **Sistema de Avaliação e Domínio Verificado:**
  - Separação clara entre **Concluída**, **Aprovada** ($\ge 70\%$ no quiz + evidência prática) e **Dominada** ($\ge 90\%$ + autoexplicação estruturada).
  - Registro automático de erros em **Caderno de Erros** e agendamento de **Revisões Espaçadas**.
- **XP, Níveis e Anti-Duplicação:**
  - 10 níveis temáticos (*Novato* até *Open RAN Master*) com evolução visual do avatar pixel art em camadas SVG.
  - Valores de XP configuráveis por categoria em *Configurações*.
  - Cálculo determinístico e idempotente: recarregar a página ou reenviar uma missão não duplica XP.
- **Árvore de 44 Habilidades em 4 Especializações:**
  - *Telecomunicações*, *Open RAN*, *Inteligência Artificial* e *Engenharia de Pesquisa* (sem Linux; **C++ incluído apenas como apoio pragmático para NS-3**).
  - Concluir missões apenas inicia a habilidade; o domínio pleno exige aprovação em avaliações, evidências práticas e chefes vinculados.
- **6 Boss Battles com Recuperação Não-Punitiva:**
  - Desafios objetivos ao fim dos módulos/campanhas. Em caso de reprovação, o jogador mantém seu XP/nível e recebe **Missões de Recuperação** direcionadas aos tópicos errados.
- **Streak Não-Punitivo e Telemetria Visual:**
  - Registro manual/automático de sessões, dias de descanso planejados que preservam a sequência, recuperação de sequência via revisão e 5 gráficos no Dashboard (24 semanas, curva de XP, horas vs meta 12–15h, categorias e árvores).
- **Persistência & Backup JSON:**
  - Persistência automática em `localStorage` isolada em `src/services/storage.js` para fácil migração futura para banco de dados, além de exportação e importação validada em JSON.

---

## Estrutura do Projeto

```text
src/
├── components/         # Views (Dashboard, Campanhas, Habilidades, Chefes, Conquistas, Config) e modais <dialog>
├── data/
│   ├── achievements.js # 16 conquistas e condições de desbloqueio
│   ├── bosses.js       # 6 chefes com critérios objetivos, provas e templates de recuperação
│   ├── campaigns.js    # 4 campanhas, 8 módulos e 3 projetos práticos
│   ├── character.js    # Camadas pixel art 24x27 e estágios 1–10 do pesquisador
│   ├── config.js       # Tabela configurável de XP, níveis e categorias
│   ├── missions.js     # Índice das 24 semanas e missões
│   ├── references.js   # Bibliografia completa com notas de verificação de links/IDs
│   ├── skills.js       # 4 árvores e 44 habilidades
│   └── weeks/          # phase1.js .. phase4.js (conteúdo detalhado das semanas 1–24)
├── hooks/
│   └── useAcademyProgress.js
├── services/
│   └── storage.js      # Persistência em localStorage e validação de backup JSON
├── utils/
│   ├── progression.js  # Regras puras de desbloqueio, XP, níveis, streak, domínio e analytics
│   └── progression.test.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## Nota sobre Integridade das Referências Bibliográficas

Todas as referências do plano original foram preservadas e auditadas em `src/data/references.js`, com transparência explícita nos registros que possuíam identificadores ou links divergentes no plano de entrada:
- *Mathematics for Machine Learning* (Deisenroth et al.): link oficial `https://mml-book.github.io/`.
- Bonati et al. (2021): mantido preprint `https://arxiv.org/abs/2012.01263` (o ID IEEE `9579445` do plano original apontava para outro artigo).
- Lacava et al. (*ns-O-RAN*, 2023): corrigido para `https://arxiv.org/abs/2305.06906` (o `2304.01389` do plano original pertencia a artigo não relacionado).
- Adamczyk & Kliks (2023): corrigido para *IEEE Communications Magazine* (dez/2023) e `https://arxiv.org/abs/2305.07117`.
- Repositórios `ns-O-RAN`: apontados para `https://github.com/wineslab` (`ns-o-ran-ns3-mmwave`, `o-ran-e2sim`, `ns-o-ran-gym`) e `https://openrangym.com/`.
