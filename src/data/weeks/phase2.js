import { createMission, createQuestion } from "./helpers.js";

export const PHASE2_WEEKS = [
  {
    week: 7,
    campaignId: "c2",
    moduleId: "m2",
    title: "Arquitetura O-RAN: Nós Desagregados e Controladores RIC",
    estimatedHours: 13,
    deliverable: "Documento técnico de arquitetura O-RAN anotado com diagrama completo de nós e laços.",
    masteryCriterion: "Explicar claramente a fronteira entre escalonador MAC (O-DU, < 1 ms) e xApp (Near-RT RIC, >= 10 ms).",
  },
  {
    week: 8,
    campaignId: "c2",
    moduleId: "m2",
    title: "Interfaces O-RAN (E2, A1, O1, O2) e Service Models (E2SM)",
    estimatedHours: 14,
    deliverable: "Tabela de mapeamento de métricas E2SM-KPM e ações E2SM-RC por caso de uso.",
    masteryCriterion: "Distinguir perfeitamente o papel da E2AP (transporte) do papel da E2SM (semântica de rádio).",
  },
  {
    week: 9,
    campaignId: "c2",
    moduleId: "m2",
    title: "Ecossistema Open Source O-RAN SC e Fluxos de Trabalho IA/ML",
    estimatedHours: 14,
    deliverable: "Relatório de análise da arquitetura de software do Near-RT RIC e fluxo WG2 AI/ML.",
    masteryCriterion: "Compreender como uma xApp recebe dados via RMR e consulta estado compartilhado no SDL.",
  },
  {
    week: 10,
    campaignId: "c2",
    moduleId: "m4",
    title: "Aprendizado Supervisionado em Redes: Regressão e Árvores",
    estimatedHours: 14,
    deliverable: "Notebook comparativo (Ridge vs Random Forest vs XGBoost) com RMSE, MAE e tempo de inferência em ms.",
    masteryCriterion: "Identificar quando um modelo baseado em árvores supera modelos lineares em dados não-lineares de rede.",
  },
  {
    week: 11,
    campaignId: "c2",
    moduleId: "m4",
    title: "Classificação, Agrupamento e Validação Temporal Rigorosa",
    estimatedHours: 14,
    deliverable: "Estudo experimental demonstrando data leakage temporal (KFold vs TimeSeriesSplit) + detector de anomalias.",
    masteryCriterion: "Aplicar validação cruzada rigorosa sem contaminação temporal e métricas adequadas a desbalanceamento.",
  },
  {
    week: 12,
    campaignId: "c2",
    moduleId: "m4",
    title: "Execução e Entrega do Projeto 1 (rApp Preditiva & Anomalias)",
    estimatedHours: 15,
    deliverable: "Repositório GitHub do Projeto 1 com pipeline completo, predição, anomalias, saída JSON A1 e README técnico.",
    masteryCriterion: "Código reproduzível superando baseline estatística em >= 20% com Feature Importance validada.",
    projectId: "p1",
  },
];

export const PHASE2_MISSIONS = [
  // Semana 7
  createMission({
    id: "w07-m1",
    week: 7,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m2",
    title: "Anatomia O-RAN: O-RU, O-DU, O-CU-CP/UP, SMO e RICs",
    description:
      "Dominar os blocos funcionais desagregados da O-RAN Alliance e a divisão entre Non-RT RIC e Near-RT RIC.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Mapear todas as entidades O-RAN, seus papéis na pilha 3GPP e as três escalas de tempo de controle.",
    theoryContent: [
      "O-RU, O-DU, O-CU-CP, O-CU-UP, SMO e O-Cloud.",
      "Laço Real-Time (< 10 ms, na O-DU), Near-Real-Time (10 ms a 1 s, Near-RT RIC) e Non-Real-Time (> 1 s, Non-RT RIC/SMO).",
      "Grupos de trabalho O-RAN Alliance (WG1–WG11) vs O-RAN Software Community.",
    ],
    references: [
      { refId: "polese2023", detail: "Seção III — Arquitetura O-RAN e nós desagregados" },
      { refId: "oranSpecs", detail: "O-RAN.WG1.OAD (Architecture Description)" },
    ],
    practicalActivity:
      "Desenhar um diagrama arquitetural próprio conectando O-RU, O-DU, O-CU-CP/UP, Near-RT RIC e SMO/Non-RT RIC com suas escalas de tempo.",
    exercise:
      "Classificar 10 funções de gerenciamento de rádio entre O-DU, Near-RT RIC e Non-RT RIC justificando pela latência.",
    completionCriterion:
      "Diagrama anotado e classificação correta das 10 funções.",
    estimatedMinutes: 180,
    skillIds: ["oran-arch", "oran-nodes", "near-rt-ric", "non-rt-ric"],
    prereqMissionIds: ["w06-m4"],
    quiz: [
      createQuestion(
        "w07-m1-q1",
        "Qual faixa de tempo de laço de controle caracteriza as xApps executando no Near-RT RIC?",
        ["Abaixo de 1 ms", "Entre 10 ms e 1 segundo", "Acima de 10 minutos", "Apenas offline mensal"],
        1,
        "O Near-RT RIC opera no laço quase-tempo real entre 10 ms e 1 s; decisões sub-milissegundo pertencem à O-DU.",
      ),
      createQuestion(
        "w07-m1-q2",
        "Onde reside logicamente o Non-RT RIC segundo a arquitetura O-RAN Alliance?",
        [
          "Dentro da antena da O-RU",
          "Integrado ao framework SMO (Service Management and Orchestration)",
          "Na camada física do UE",
          "Dentro do kernel da O-DU",
        ],
        1,
        "O Non-RT RIC é componente do SMO e atua em escala > 1 s (políticas A1, coleta O1, treinamento de modelos).",
      ),
    ],
  }),
  createMission({
    id: "w07-m2",
    week: 7,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m2",
    title: "Fronteira Crítica: Escalonador MAC (O-DU) vs xApp (Near-RT RIC)",
    description:
      "Entender o que uma xApp pode e o que NÃO pode controlar em tempo de TTI dentro da O-DU.",
    type: "main",
    xpCategory: "exercise",
    learningObjective:
      "Evitar o erro comum de formular ações de xApp que violam a latência de 10 ms a 1 s da interface E2.",
    theoryContent: [
      "Decisão por TTI (< 1 ms, ex.: alocação instantânea símbolo a símbolo e HARQ) fica na O-DU.",
      "Política de alocação por janela (ex.: razão de PRBs por slice, parâmetros de handover, escolha de política de scheduling) fica na xApp.",
    ],
    references: [
      { refId: "polese2023", detail: "Seção III — Control loops e limites temporais" },
    ],
    practicalActivity:
      "Elaborar um quadro de decisões válidas vs inválidas para xApps e rApps conforme as restrições físicas 3GPP/O-RAN.",
    exercise:
      "Reescrever uma formulação ingênua ('decidir cada símbolo OFDM via xApp') em uma formulação válida compatível com Near-RT RIC.",
    completionCriterion:
      "Quadro comparativo concluído e aprovação no quiz.",
    estimatedMinutes: 150,
    skillIds: ["near-rt-ric", "oran-nodes", "scheduling"],
    prereqMissionIds: ["w07-m1"],
    quiz: [
      createQuestion(
        "w07-m2-q1",
        "Qual ação abaixo viola a escala de tempo da interface E2 do Near-RT RIC?",
        [
          "Ajustar a fração de PRBs de um slice a cada 100 ms.",
          "Disparar comando de Handover de um UE com base em medições recentes.",
          "Substituir diretamente o laço HARQ ACK/NACK de 0,5 ms da camada MAC.",
          "Atualizar parâmetros de política de escalonamento da O-DU a cada 50 ms.",
        ],
        2,
        "HARQ ocorre em sub-milissegundo dentro da O-DU; a interface E2 (10 ms – 1 s) não fecha laço nesse prazo.",
      ),
    ],
  }),
  createMission({
    id: "w07-m3",
    week: 7,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m2",
    title: "Leitura Científica Guiada: Understanding O-RAN (Polese et al., 2023)",
    description:
      "Estudar a fundo o survey referência de Open RAN da IEEE Communications Surveys & Tutorials.",
    type: "secondary",
    xpCategory: "paper",
    learningObjective:
      "Extrair terminologia padrão, taxonomia de interfaces e lacunas de pesquisa abertas do principal survey da área.",
    theoryContent: [
      "Visão sistemática de Polese et al. (2023): arquitetura, algoritmos, segurança e desafios.",
    ],
    references: [
      { refId: "polese2023", detail: "Seções I a III completas" },
    ],
    practicalActivity:
      "Criar fichamento estruturado no repositório destacando 5 desafios abertos de pesquisa apontados pelos autores.",
    exercise:
      "Anotar a diferença entre padronização O-RAN Alliance e implementações experimentais acadêmicas.",
    completionCriterion:
      "Fichamento registrado com resumo de desafios.",
    estimatedMinutes: 160,
    skillIds: ["oran-arch"],
    prereqMissionIds: ["w07-m1"],
    quiz: [
      createQuestion(
        "w07-m3-q1",
        "O que diferencia a O-RAN Alliance da O-RAN Software Community (O-RAN SC)?",
        [
          "A O-RAN Alliance cria especificações técnicas; a O-RAN SC desenvolve código open source alinhado a elas.",
          "Ambas produzem apenas hardware de antena.",
          "A O-RAN SC substitui o 3GPP.",
          "Não existe relação entre elas.",
        ],
        0,
        "A O-RAN Alliance publica especificações (WGs 1–11); a O-RAN SC (com Linux Foundation) mantém implementações abertas.",
      ),
    ],
  }),

  // Semana 8
  createMission({
    id: "w08-m1",
    week: 8,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m2",
    title: "Interfaces O-RAN: E2, A1, O1 e O2 em Detalhe",
    description:
      "Compreender o papel exato de cada interface aberta e os fluxos de mensagem entre SMO, RICs, nós E2 e O-Cloud.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Identificar origem, destino, protocolo e propósito das interfaces E2, A1, O1 e O2.",
    theoryContent: [
      "Interface E2: conecta Near-RT RIC a O-CU-CP, O-CU-UP e O-DU.",
      "Interface A1: conecta Non-RT RIC ao Near-RT RIC (políticas, enriquecimento e modelos).",
      "Interface O1: gerenciamento FCAPS e coleta histórica de dados/VES.",
      "Interface O2: gerenciamento de infraestrutura e implantação em nuvem O-Cloud.",
    ],
    references: [
      { refId: "polese2023", detail: "Seção IV — Interfaces abertas O-RAN" },
      { refId: "oranSpecs", detail: "O-RAN.WG3.E2GAP e O-RAN.WG2.A1GAP" },
    ],
    practicalActivity:
      "Mapear em diagrama o fluxo de ponta a ponta para um caso de uso de Traffic Steering envolvendo O1, A1 e E2.",
    exercise:
      "Associar 8 tipos de mensagens (ex.: política JSON de SLA, relatório KPM a cada 100 ms, alarme FCAPS, provisionamento de container) às interfaces E2/A1/O1/O2.",
    completionCriterion:
      "Mapeamento sem erros das 4 interfaces.",
    estimatedMinutes: 165,
    skillIds: ["iface-e2", "iface-a1", "oran-arch"],
    prereqMissionIds: ["w07-m2"],
    quiz: [
      createQuestion(
        "w08-m1-q1",
        "Qual interface envia políticas declarativas de alto nível (ex.: metas de SLA) do Non-RT RIC para o Near-RT RIC?",
        ["E2", "A1", "O1", "O2"],
        1,
        "A interface A1 interliga Non-RT RIC e Near-RT RIC para políticas, informações de enriquecimento (EI) e gerenciamento de modelos.",
      ),
      createQuestion(
        "w08-m1-q2",
        "Qual interface gerencia recursos de nuvem (computação, containers e orquestração) da infraestrutura O-Cloud?",
        ["E2", "A1", "O1", "O2"],
        3,
        "A interface O2 conecta o SMO à infraestrutura de nuvem O-Cloud.",
      ),
    ],
  }),
  createMission({
    id: "w08-m2",
    week: 8,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m2",
    title: "E2AP vs Service Models (E2SM-KPM e E2SM-RC)",
    description:
      "Separar transporte de protocolo (E2AP) da semântica de telemetria e controle de rádio (E2SM).",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Explicar os procedimentos E2AP (Setup, Subscription, Indication, Control) e a estrutura de E2SM-KPM e E2SM-RC.",
    theoryContent: [
      "E2AP (E2 Application Protocol): envelope de transporte sobre SCTP (RIC Subscription, RIC Indication, RIC Control).",
      "E2SM-KPM: leitura padronizada de métricas de desempenho por célula, slice ou UE.",
      "E2SM-RC: envio de ações de controle de rádio (ex.: Handover, controle de recursos por slice/PRB).",
    ],
    references: [
      { refId: "polese2023", detail: "Seção IV-B — Arquitetura E2 e Service Models" },
      { refId: "oranSpecs", detail: "O-RAN.WG3.E2SM-KPM e O-RAN.WG3.E2SM-RC" },
    ],
    practicalActivity:
      "Inspecionar exemplos reais de políticas A1 (JSON) e definições ASN.1 de relatórios KPM nos repositórios públicos O-RAN SC / OpenRAN Gym.",
    exercise:
      "Especificar exatamente quais indicadores E2SM-KPM e quais ações E2SM-RC são necessários para controlar Handover entre duas células.",
    completionCriterion:
      "Tabela completa de KPMs + ações RC por caso de uso (Slicing e Traffic Steering).",
    estimatedMinutes: 180,
    skillIds: ["iface-e2", "e2sm-kpm", "e2sm-rc"],
    prereqMissionIds: ["w08-m1"],
    quiz: [
      createQuestion(
        "w08-m2-q1",
        "Qual é a diferença fundamental entre E2AP e E2SM?",
        [
          "E2AP define o protocolo de transporte/procedimentos na interface E2; E2SM define o modelo semântico específico (ex.: métricas KPM ou controle RC).",
          "E2AP roda apenas na O-RU e E2SM no núcleo 5GC.",
          "E2SM substitui SCTP por UDP.",
          "Não existe diferença; são sinônimos.",
        ],
        0,
        "E2AP é o protocolo genérico de sinalização/transporte; os Service Models (E2SM-KPM, E2SM-RC, E2SM-CCC) carregam o significado de rádio.",
      ),
      createQuestion(
        "w08-m2-q2",
        "Qual Service Model uma xApp usa para enviar um comando explícito de redirecionamento/handover de um UE para outra gNB?",
        ["E2SM-KPM", "E2SM-RC", "A1-EI", "O1-VES"],
        1,
        "E2SM-KPM faz monitoramento/telemetria; E2SM-RC (RAN Control) executa ações de controle de rádio.",
      ),
    ],
  }),
  createMission({
    id: "w08-m3",
    week: 8,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m2",
    title: "Mapeamento E2SM-KPM & E2SM-RC por Caso de Uso",
    description:
      "Traduzir métricas de rádio em vetores de observação (estado MDP) e ações de controle válidas.",
    type: "practice",
    xpCategory: "exercise",
    learningObjective:
      "Construir o catálogo KPM -> Estado e Ação -> E2SM-RC para Slicing, Traffic Steering e Energy Saving.",
    theoryContent: [
      "Métricas 3GPP comuns via KPM: DRB.UEThpDl, RRU.PrbUsedDl, DRB.RlcSduDelayDl, medições de RSRP/SINR.",
      "Estilos de controle RC (ex.: Connected Mode Mobility, Radio Resource Allocation).",
    ],
    references: [
      { refId: "oranSpecs", detail: "O-RAN.WG3.E2SM-KPM e E2SM-RC" },
      { refId: "openranGym", detail: "Documentação de KPMs e ações suportadas" },
    ],
    practicalActivity:
      "Criar um documento Markdown/JSON no repositório mapeando os 3 casos de uso principais (Slicing, Handover, Energy Saving) para suas entradas KPM e saídas RC.",
    exercise:
      "Identificar qual taxa de amostragem de indicação KPM (ex.: 100 ms vs 500 ms) equilibra responsividade e overhead na E2.",
    completionCriterion:
      "Tabela de mapeamento salva no repositório e validada.",
    estimatedMinutes: 150,
    skillIds: ["e2sm-kpm", "e2sm-rc", "handover"],
    prereqMissionIds: ["w08-m2"],
    quiz: [
      createQuestion(
        "w08-m3-q1",
        "Em uma assinatura E2 (`RIC Subscription`), qual mensagem do nó E2 (O-DU/O-CU) entrega periodicamente as métricas KPM à xApp?",
        ["RIC Indication", "RIC Control Acknowledge", "A1 Policy Query", "O2 Scale Out"],
        0,
        "Após a xApp assinar um gatilho (ex.: periódico de 100 ms), o nó E2 envia mensagens `RIC Indication` com o payload E2SM-KPM.",
      ),
    ],
  }),
  createMission({
    id: "w08-m4",
    week: 8,
    daySlot: 4,
    campaignId: "c2",
    moduleId: "m2",
    title: "Revisão Ativa: Interfaces E2/A1/O1/O2 e E2SM",
    description:
      "Revisar sem consulta a diferença entre transporte E2AP e semântica KPM/RC.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Garantir clareza absoluta sobre o papel de cada interface antes de estudar o software O-RAN SC.",
    theoryContent: [
      "Fluxos E2 Subscription -> Indication -> Control.",
      "Papel complementar de A1 e O1 no controle hierárquico.",
    ],
    references: [
      { refId: "polese2023", detail: "Seção IV" },
    ],
    practicalActivity:
      "Explicar por escrito o caminho completo de uma telemetria que nasce na O-DU e resulta em uma mudança de parâmetro na célula.",
    exercise:
      "Resolver o quiz de revisão sem consultar especificações.",
    completionCriterion:
      "Quiz >= 70% e explicação clara.",
    estimatedMinutes: 90,
    skillIds: ["iface-e2", "iface-a1"],
    prereqMissionIds: ["w08-m3"],
    quiz: [
      createQuestion(
        "w08-m4-q1",
        "Qual sequência descreve corretamente um ciclo típico de telemetria e controle no Near-RT RIC?",
        [
          "RIC Control Request -> O2 Provision -> E2 Setup",
          "RIC Subscription -> RIC Indication (KPM) -> Inferência na xApp -> RIC Control Request (RC)",
          "A1 Policy -> HARQ ACK -> RLC ARQ",
          "O1 VES -> DNS -> ARP",
        ],
        1,
        "A xApp primeiro assina os eventos desejados (Subscription), recebe indicações (Indication KPM), decide e despacha controle (Control Request RC).",
      ),
    ],
  }),

  // Semana 9
  createMission({
    id: "w09-m1",
    week: 9,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m2",
    title: "Arquitetura Interna do Near-RT RIC (O-RAN SC): RMR, SDL e AppMgr",
    description:
      "Entender os componentes de plataforma do Near-RT RIC onde suas xApps irão rodar.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Compreender E2 Termination, Routing Manager, RMR, Shared Data Layer (SDL/Redis), Subscription Manager e App Manager.",
    theoryContent: [
      "RIC Message Router (RMR): roteamento de baixa latência baseado em message types.",
      "Shared Data Layer (SDL / Redis): estado compartilhado e RNIB (RAN Network Information Base).",
      "Ciclo de vida de uma xApp via App Manager e Subscription Manager.",
    ],
    references: [
      { refId: "oranScRepos", detail: "Documentação da plataforma ric-dep e xapp-frame-py" },
      { refId: "polese2023", detail: "Seção V — Implementações open source O-RAN" },
    ],
    practicalActivity:
      "Clonar os repositórios `o-ran-sc/ric-plt-xapp-frame-py` e `wineslab/ns-o-ran-gym` apenas para leitura e mapear sua estrutura de diretórios.",
    exercise:
      "Identificar no código-fonte de `xapp-frame-py` onde ficam os handlers RMR e chamadas SDL.",
    completionCriterion:
      "Relatório de inspeção da arquitetura de software do Near-RT RIC.",
    estimatedMinutes: 170,
    skillIds: ["oran-sc", "near-rt-ric"],
    prereqMissionIds: ["w08-m4"],
    quiz: [
      createQuestion(
        "w09-m1-q1",
        "No Near-RT RIC da O-RAN SC, qual componente permite que múltiplas xApps consultem e persistam estado em memória compartilhada (ex.: métricas recentes da RAN)?",
        ["RMR", "SDL (Shared Data Layer sobre Redis)", "Wireshark", "Nginx"],
        1,
        "O SDL abstrai acesso rápido ao banco em memória (Redis/RNIB) para estado compartilhado entre componentes e xApps.",
      ),
      createQuestion(
        "w09-m1-q2",
        "Qual biblioteca/mecanismo cuida da troca de mensagens de baixa latência entre E2Term, Subscription Manager e xApps na O-RAN SC?",
        ["RMR (RIC Message Router)", "SMTP", "FTP", "GraphQL"],
        0,
        "O RMR é o barramento de mensagens em C usado pelos containers do Near-RT RIC O-RAN SC.",
      ),
    ],
  }),
  createMission({
    id: "w09-m2",
    week: 9,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m2",
    title: "Fluxo de Vida AI/ML no O-RAN (WG2.AIML & Bonati et al., 2021)",
    description:
      "Estudar como modelos de IA são treinados offline/online no Non-RT RIC e implantados para inferência em xApps.",
    type: "main",
    xpCategory: "paper",
    learningObjective:
      "Descrever o pipeline completo: coleta O1 -> treinamento/validação no Non-RT RIC -> entrega via A1/O2 -> inferência E2 na xApp.",
    theoryContent: [
      "Especificação O-RAN.WG2.AIML: papéis de Model Training Host e Model Inference Host.",
      "Artigo de Bonati et al. (2021): ciclo de vida prático no emulador Colosseum.",
      "Monitoramento de drift de modelo e retreinamento acionado pelo Non-RT RIC.",
    ],
    references: [
      { refId: "bonati2021", detail: "arXiv:2012.01263 — Intelligence and Learning in O-RAN (corrigido)" },
      { refId: "oranSpecs", detail: "O-RAN.WG2.AIML — AI/ML Workflow Description and Requirements" },
    ],
    practicalActivity:
      "Desenhar o diagrama completo do ciclo de vida de um modelo de ML desde a coleta O1 no Non-RT RIC até a inferência E2 na xApp.",
    exercise:
      "Explicar por que treinar redes neurais pesadas diretamente dentro da xApp em tempo real costuma ser inadequado.",
    completionCriterion:
      "Diagrama e análise escrita do ciclo de vida AI/ML aprovados.",
    estimatedMinutes: 170,
    skillIds: ["non-rt-ric", "near-rt-ric", "oran-sc"],
    prereqMissionIds: ["w09-m1"],
    quiz: [
      createQuestion(
        "w09-m2-q1",
        "No fluxo padrão O-RAN.WG2.AIML, onde tipicamente ocorre o treinamento inicial pesado de um modelo usando grandes volumes históricos?",
        [
          "Dentro da O-RU",
          "No Non-RT RIC / SMO (Training Host) alimentado por dados O1",
          "Na placa de rede do UE",
          "No E2 Termination",
        ],
        1,
        "O Non-RT RIC tem visão histórica global (O1) e maior folga temporal (> 1 s) para treinar e validar modelos antes do deploy.",
      ),
    ],
  }),
  createMission({
    id: "w09-m3",
    week: 9,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m2",
    title: "Revisão do Módulo 2 & Preparação para o Boss 2 (Arquiteto O-RAN)",
    description:
      "Consolidar arquitetura desagregada, interfaces, E2SM e arquitetura de software O-RAN SC.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Alcançar domínio sólido da arquitetura Open RAN antes da batalha contra o Arquiteto O-RAN e do módulo de ML Clássico.",
    theoryContent: [
      "Síntese de nós, escalas de tempo, interfaces, service models e workflow WG2 AI/ML.",
    ],
    references: [
      { refId: "polese2023", detail: "Revisão geral" },
      { refId: "bonati2021", detail: "Revisão de fluxo AI/ML" },
    ],
    practicalActivity:
      "Revisar seu documento arquitetural e preparar sua defesa para o Boss 2.",
    exercise:
      "Simular uma pergunta de banca: 'Por que escolher O-RAN em vez de otimização proprietária dentro da gNB?'",
    completionCriterion:
      "Quiz >= 70% e revisão registrada.",
    estimatedMinutes: 110,
    skillIds: ["oran-arch", "oran-nodes", "iface-e2", "iface-a1"],
    prereqMissionIds: ["w09-m2"],
    quiz: [
      createQuestion(
        "w09-m3-q1",
        "Qual combinação descreve corretamente a separação de responsabilidades entre Non-RT RIC e Near-RT RIC?",
        [
          "Non-RT RIC (> 1 s, O1/A1, treino/políticas) e Near-RT RIC (10 ms–1 s, E2, inferência/controle local).",
          "Non-RT RIC (< 1 ms, E2) e Near-RT RIC (> 1 hora, O2).",
          "Ambos atuam apenas na camada física.",
          "Ambos substituem o protocolo IP.",
        ],
        0,
        "A divisão temporal e de interfaces entre Non-RT RIC (>1 s) e Near-RT RIC (10 ms–1 s) é o coração da arquitetura O-RAN.",
      ),
    ],
  }),

  // Semana 10
  createMission({
    id: "w10-m1",
    week: 10,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m4",
    title: "Regressão e Árvores de Decisão em Telecomunicações",
    description:
      "Estudar Regressão Linear/Ridge, Árvores de Decisão, Random Forest e Gradient Boosting (XGBoost/LightGBM).",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Compreender quando modelos lineares falham e como ensembles baseados em árvores capturam não-linearidades de KPIs.",
    theoryContent: [
      "Regressão Linear, Ridge (L2) e trade-off viés-variância.",
      "Árvores de Decisão (CART), Bagging (Random Forest) e Boosting (XGBoost / LightGBM).",
      "Aplicação O-RAN: predição de demanda de tráfego por célula, CQI futuro e carga na O-DU.",
    ],
    references: [
      { refId: "geron2019", detail: "Caps. 4, 6 e 7 — Treinando modelos, Árvores de Decisão e Ensembles" },
      { refId: "sklearnDocs", detail: "Ensemble methods" },
    ],
    practicalActivity:
      "Ler os capítulos indicados do Géron anotando diferenças entre Bagging (variância) e Boosting (viés).",
    exercise:
      "Explicar por que árvores de decisão não extrapolam tendências lineares além do intervalo visto no treino.",
    completionCriterion:
      "Leitura anotada e quiz aprovado.",
    estimatedMinutes: 165,
    skillIds: ["ml-core", "decision-trees", "random-forest", "xgboost"],
    prereqMissionIds: ["w09-m3"],
    quiz: [
      createQuestion(
        "w10-m1-q1",
        "Qual é a principal diferença conceitual entre Random Forest e XGBoost (Gradient Boosting)?",
        [
          "Random Forest treina árvores independentes em paralelo (Bagging); Gradient Boosting treina árvores sequencialmente corrigindo os resíduos anteriores.",
          "Random Forest só faz classificação e XGBoost só faz clustering.",
          "XGBoost é um algoritmo não-supervisionado.",
          "Random Forest exige GPU CUDA obrigatoriamente.",
        ],
        0,
        "Bagging reduz variância combinando árvores paralelas em amostras bootstrap; Boosting reduz viés ajustando resíduos passo a passo.",
      ),
      createQuestion(
        "w10-m1-q2",
        "Quando modelos baseados em árvores costumam superar regressão linear pura em dados de rede?",
        [
          "Quando a relação entre hora do dia, interferência, carga e CQI é fortemente não-linear e possui interações.",
          "Quando há apenas 1 ponto de dado.",
          "Quando se deseja extrapolar linearmente para valores infinitos.",
          "Nunca; regressão linear é sempre superior.",
        ],
        0,
        "Árvores particionam o espaço de forma não-linear e capturam interações complexas sem exigir transformação polinomial manual.",
      ),
    ],
  }),
  createMission({
    id: "w10-m2",
    week: 10,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m4",
    title: "Benchmark Prático: Ridge vs Random Forest vs XGBoost",
    description:
      "Treinar os 3 modelos no dataset de tráfego preparado na Semana 6 e medir RMSE, MAE e latência de inferência.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Avaliar precisão vs custo computacional (ms por inferência) para uso em rApps/xApps.",
    theoryContent: [
      "Métricas de regressão: RMSE, MAE, MAPE.",
      "Benchmarking de tempo de inferência por amostra e em lote.",
    ],
    references: [
      { refId: "geron2019", detail: "Cap. 7 — Implementação prática de ensembles" },
      { refId: "sklearnDocs", detail: "Métricas de regressão" },
    ],
    practicalActivity:
      "Escrever notebook comparando Regressão Ridge, Random Forest e XGBoost sobre o trace temporal de KPIs, reportando RMSE, MAE e tempo médio de inferência (ms).",
    exercise:
      "Inspecionar a importância de atributos (`feature_importances_`) e verificar quais lags e horários mais influenciam a carga.",
    completionCriterion:
      "Notebook comparativo com tabela de métricas e tempos de inferência publicada.",
    estimatedMinutes: 200,
    skillIds: ["random-forest", "xgboost", "ml-core", "stat-eval"],
    prereqMissionIds: ["w10-m1"],
    quiz: [
      createQuestion(
        "w10-m2-q1",
        "Por que é importante reportar tanto o erro (RMSE/MAE) quanto o tempo de inferência em milissegundos no contexto O-RAN?",
        [
          "Porque modelos lentos podem violar orçamentos temporais de controle ou custar caro em escala de milhares de células.",
          "Porque RMSE depende da velocidade da CPU.",
          "Porque Scikit-learn não calcula MAE sem medir tempo.",
          "Apenas para deixar o gráfico mais colorido.",
        ],
        0,
        "Em pesquisa aplicada O-RAN, precisão sem viabilidade temporal/computacional inviabiliza implantação no RIC.",
      ),
    ],
  }),
  createMission({
    id: "w10-m3",
    week: 10,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m4",
    title: "Apoio Curso: Andrew Ng — Árvores e Regressão Regularizada",
    description:
      "Aprofundar intuição de regularização e árvores de decisão com o curso Machine Learning Specialization.",
    type: "secondary",
    xpCategory: "lecture",
    learningObjective:
      "Consolidar trade-off viés vs variância e escolha de hiperparâmetros em regressão e árvores.",
    theoryContent: [
      "Diagnóstico de alto viés (underfitting) vs alta variância (overfitting).",
      "Profundidade máxima, número de estimadores e taxa de aprendizado.",
    ],
    references: [
      { refId: "ngCourse", detail: "Módulos de Regressão e Árvores de Decisão" },
    ],
    practicalActivity:
      "Gerar curvas de aprendizado (erro de treino e validação vs tamanho/profundidade) para Random Forest e XGBoost.",
    exercise:
      "Diagnosticar se seu modelo atual está em regime de viés ou variância.",
    completionCriterion:
      "Diagnóstico documentado no notebook.",
    estimatedMinutes: 120,
    skillIds: ["ml-core", "decision-trees"],
    prereqMissionIds: ["w10-m1"],
    quiz: [
      createQuestion(
        "w10-m3-q1",
        "Quando o erro de treino é muito baixo e o erro de validação é muito alto em uma Árvore de Decisão sem limite de profundidade, qual fenômeno ocorre?",
        ["Underfitting", "Overfitting (alta variância)", "Convergência ótima", "Vazamento invertido"],
        1,
        "Árvores irrestritas memorizam ruído do treino, elevando o erro fora da amostra (overfitting).",
      ),
    ],
  }),

  // Semana 11
  createMission({
    id: "w11-m1",
    week: 11,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m4",
    title: "Classificação (SVM/RF) & Agrupamento (K-Means/DBSCAN)",
    description:
      "Aplicar classificação para detecção de anomalias de KPIs e clustering para perfilamento de células e mobilidade.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Escolher corretamente entre classificação supervisionada e agrupamento não-supervisionado em problemas da RAN.",
    theoryContent: [
      "SVM (margem máxima, kernels RBF) e Random Forest Classifier.",
      "Métricas para classes raras/desbalanceadas: Precision, Recall, F1-Score e PR-AUC (vs acurácia enganosa).",
      "K-Means e DBSCAN para agrupar células com perfis de carga semelhantes (base de políticas de Energy Saving).",
    ],
    references: [
      { refId: "geron2019", detail: "Caps. 3, 5 e 9 — Classificação, SVMs e Aprendizado Não Supervisionado" },
      { refId: "sklearnDocs", detail: "Model evaluation e clustering" },
    ],
    practicalActivity:
      "Aplicar K-Means e DBSCAN nos perfis diários de tráfego celular para identificar clusters de comportamento (ex.: residencial vs comercial).",
    exercise:
      "Explicar por que acurácia de 99% em um detector de falhas pode ser péssima se 99% das amostras são normais.",
    completionCriterion:
      "Análise de clusters e entendimento de métricas para desbalanceamento.",
    estimatedMinutes: 170,
    skillIds: ["ml-core", "random-forest"],
    prereqMissionIds: ["w10-m2"],
    quiz: [
      createQuestion(
        "w11-m1-q1",
        "Em detecção de anomalias onde apenas 2% das janelas de KPI são anômalas, qual conjunto de métricas avalia melhor o modelo?",
        [
          "Apenas Acurácia global",
          "Precision, Recall, F1-Score e PR-AUC",
          "Apenas R²",
          "Número de épocas",
        ],
        1,
        "Acurácia engana quando uma classe domina; Precision, Recall, F1 e PR-AUC focam no desempenho sobre a classe minoritária (anomalia).",
      ),
      createQuestion(
        "w11-m1-q2",
        "Qual vantagem do DBSCAN sobre o K-Means ao agrupar medições ruidosas de células/UEs?",
        [
          "Não exige definir K previamente e isola pontos de ruído/outliers automaticamente.",
          "Exige que todos os clusters sejam esféricos.",
          "Só funciona em 1 dimensão.",
          "É supervisionado.",
        ],
        0,
        "DBSCAN encontra clusters baseados em densidade de formatos arbitrários e marca pontos isolados como ruído (-1).",
      ),
    ],
  }),
  createMission({
    id: "w11-m2",
    week: 11,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m4",
    title: "Rigor Metodológico: TimeSeriesSplit vs Vazamento Temporal",
    description:
      "Demonstrar experimentalmente como embaralhar séries temporais (`KFold`) infla falsamente a performance e corrigir com `TimeSeriesSplit`.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Blindar modelos de séries temporais contra data leakage e ajustar hiperparâmetros respeitando ordem cronológica.",
    theoryContent: [
      "Por que `KFold(shuffle=True)` vaza informação futura em séries autocorrelacionadas.",
      "Validação em janela expansiva / deslizante (`TimeSeriesSplit`).",
      "Seleção de hiperparâmetros com `RandomizedSearchCV` sobre splits temporais.",
    ],
    references: [
      { refId: "sklearnDocs", detail: "TimeSeriesSplit & Cross-validation" },
      { refId: "geron2019", detail: "Cap. 2 e 3" },
    ],
    practicalActivity:
      "Criar experimento em notebook comparando RMSE obtido via `KFold(shuffle=True)` (errado) vs `TimeSeriesSplit` (correto) no mesmo dataset de KPIs e treinar o detector de anomalias.",
    exercise:
      "Documentar em gráficos e números a diferença artificial causada pelo vazamento temporal.",
    completionCriterion:
      "Estudo de vazamento temporal executado e aprovado.",
    estimatedMinutes: 190,
    skillIds: ["ml-core", "stat-eval", "reproducibility"],
    prereqMissionIds: ["w11-m1"],
    quiz: [
      createQuestion(
        "w11-m2-q1",
        "Por que `KFold(shuffle=True)` produz uma estimativa artificialmente otimista em séries temporais de tráfego celular?",
        [
          "Porque janelas adjacentes são muito correlacionadas: amostras de t-1 e t+1 caem no treino enquanto t cai no teste.",
          "Porque KFold remove todos os atributos numéricos.",
          "Porque TimeSeriesSplit sempre usa menos dados no teste.",
          "Porque KFold altera a função objetivo do XGBoost.",
        ],
        0,
        "A autocorrelação temporal faz o modelo 'espiar' pontos imediatamente vizinhos do futuro, inflando o desempenho que falha em produção.",
      ),
    ],
  }),
  createMission({
    id: "w11-m3",
    week: 11,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m4",
    title: "Revisão de ML Clássico & Esquema de Política JSON A1",
    description:
      "Preparar o contrato JSON de política A1 que conectará os modelos do Projeto 1 à lógica do Non-RT RIC.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Traduzir previsões de carga e alertas de anomalia em políticas declarativas estruturadas estilo A1.",
    theoryContent: [
      "Estrutura de políticas A1 (escopo de célula/slice, limiares de recurso, validade).",
      "Revisão de métricas de regressão, classificação e splits temporais.",
    ],
    references: [
      { refId: "oranSpecs", detail: "O-RAN.WG2.A1GAP" },
      { refId: "geron2019", detail: "Revisão Parte I (Caps. 2–7 e 9)" },
    ],
    practicalActivity:
      "Definir um schema JSON simples para a saída da rApp do Projeto 1 (ex.: célula alvo, demanda prevista, flag de anomalia, recomendação de reserva de PRB).",
    exercise:
      "Validar um exemplo de payload JSON contra regras definidas em Python.",
    completionCriterion:
      "Schema JSON pronto e revisão aprovada.",
    estimatedMinutes: 110,
    skillIds: ["iface-a1", "rapp-dev", "ml-core"],
    prereqMissionIds: ["w11-m2"],
    quiz: [
      createQuestion(
        "w11-m3-q1",
        "Qual saída faz sentido ser emitida por uma rApp preditiva pela interface A1 ao detectar risco iminente de pico ou anomalia?",
        [
          "Um comando de bit de modulação QPSK para o próximo símbolo OFDM.",
          "Uma política declarativa JSON definindo metas de reserva/prioridade ou alerta para o Near-RT RIC.",
          "Um pacote TCP raw para o UE.",
          "Um reset completo de firmware da O-RU.",
        ],
        1,
        "A interface A1 trafega políticas declarativas em escala > 1 s orientando as decisões do Near-RT RIC.",
      ),
    ],
  }),

  // Semana 12 — Projeto 1
  createMission({
    id: "w12-m1",
    week: 12,
    daySlot: 1,
    campaignId: "c2",
    moduleId: "m4",
    title: "Projeto 1 — Parte A: Pipeline Preditivo da rApp (Baselines + Ensembles)",
    description:
      "Consolidar ingestão O1 simulada, engenharia temporal e comparação entre Média Móvel/ARIMA, Random Forest e XGBoost.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Alcançar redução >= 20% no erro frente à baseline estatística com validação `TimeSeriesSplit`.",
    theoryContent: [
      "Comparação justa com baselines estatísticas (Média Móvel Simples / ARIMA).",
      "Análise de Feature Importance dos modelos treinados.",
    ],
    references: [
      { refId: "geron2019", detail: "Caps. 2 e 7" },
      { refId: "sklearnDocs", detail: "TimeSeriesSplit" },
    ],
    practicalActivity:
      "Implementar o módulo preditivo do Projeto 1 em scripts Python organizados (não apenas notebook solto) e medir ganho percentual sobre a baseline.",
    exercise:
      "Gerar tabela comparativa final de RMSE, MAE e MAPE por horizonte (15 a 60 min).",
    completionCriterion:
      "Ganho >= 20% comprovado sobre baseline e Feature Importance plotada.",
    estimatedMinutes: 210,
    skillIds: ["xgboost", "random-forest", "ml-core", "python-sci"],
    prereqMissionIds: ["w11-m3"],
    quiz: [
      createQuestion(
        "w12-m1-q1",
        "Por que comparar seu XGBoost contra Média Móvel e ARIMA é indispensável em um projeto de pesquisa em rApp?",
        [
          "Porque baselines estatísticas simples muitas vezes competem bem em séries sazonais e provam se o ML realmente agrega valor.",
          "Porque o XGBoost não roda sem ARIMA antes.",
          "Porque a interface O1 exige formato ARIMA.",
          "Para aumentar o número de dependências.",
        ],
        0,
        "Revisores exigem baselines clássicas simples para comprovar que a complexidade extra do modelo de IA entrega ganho real.",
      ),
    ],
  }),
  createMission({
    id: "w12-m2",
    week: 12,
    daySlot: 2,
    campaignId: "c2",
    moduleId: "m4",
    title: "Projeto 1 — Parte B: Detecção de Anomalias & Saída de Política A1",
    description:
      "Integrar classificador/detector de anomalias de KPIs e gerador automático de políticas JSON estilo interface A1.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Unir predição de tráfego e detecção de anomalias em um fluxo reprodutível que gera decisões acionáveis em JSON.",
    theoryContent: [
      "Avaliação de anomalias via Precision, Recall e F1-Score.",
      "Serialização de políticas A1 baseadas em previsões e limiares de anomalia.",
    ],
    references: [
      { refId: "geron2019", detail: "Caps. 3 e 9" },
      { refId: "oranSpecs", detail: "O-RAN.WG2.A1GAP" },
    ],
    practicalActivity:
      "Implementar o módulo detector de anomalias e o gerador de JSON A1 no repositório do Projeto 1.",
    exercise:
      "Simular um cenário de congestionamento anômalo e verificar o JSON gerado pela sua rApp.",
    completionCriterion:
      "Detector validado com F1-Score reportado e saída JSON gerada corretamente.",
    estimatedMinutes: 190,
    skillIds: ["ml-core", "rapp-dev", "iface-a1"],
    prereqMissionIds: ["w12-m1"],
    quiz: [
      createQuestion(
        "w12-m2-q1",
        "Se um detector de anomalias tem Recall alto (95%), mas Precision muito baixa (20%), o que ocorre na prática operacional da RAN?",
        [
          "Ele ignora quase todas as falhas reais.",
          "Ele detecta quase todas as anomalias, mas dispara muitos alarmes falsos (falsos positivos).",
          "O modelo não tem viés.",
          "A rede nunca altera sua política.",
        ],
        1,
        "Baixa Precision significa muitos falsos positivos entre os alertas disparados, gerando reconfigurações desnecessárias.",
      ),
    ],
  }),
  createMission({
    id: "w12-m3",
    week: 12,
    daySlot: 3,
    campaignId: "c2",
    moduleId: "m4",
    title: "Entrega Final do Projeto 1 & Consolidação Reproduzível",
    description:
      "Empacotar o Projeto 1 no GitHub com execução de ponta a ponta sem erros, gráficos finais e README técnico.",
    type: "main",
    xpCategory: "project",
    learningObjective:
      "Entregar o primeiro marco completo de pesquisa aplicada simulando uma rApp analítica reproduzível.",
    theoryContent: [
      "Checklist de reprodutibilidade: `requirements.txt`, semente fixa, comando único de execução e relatório claro.",
    ],
    references: [
      { refId: "geron2019", detail: "Cap. 2 — Entrega de solução de ponta a ponta" },
    ],
    practicalActivity:
      "Organizar repositório GitHub do Projeto 1 com `README.md` técnico, scripts reproduzíveis, gráficos de avaliação e link/resumo registrado aqui.",
    exercise:
      "Executar em ambiente limpo do início ao fim para garantir zero dependências ocultas.",
    completionCriterion:
      "Repositório completo executando sem erros e métricas validadas documentadas.",
    estimatedMinutes: 200,
    skillIds: ["rapp-dev", "reproducibility", "git", "stat-eval"],
    prereqMissionIds: ["w12-m2"],
    quiz: [
      createQuestion(
        "w12-m3-q1",
        "Qual conjunto mínimo garante que outro pesquisador reproduza o Projeto 1 em sua máquina?",
        [
          "Apenas screenshots dos gráficos.",
          "Código versionado, versões de dependências fixadas, instruções claras de obtenção do dataset e sementes aleatórias definidas.",
          "Apenas o arquivo `.pkl` do modelo sem código de pré-processamento.",
          "Apenas um PDF teórico.",
        ],
        1,
        "Reprodutibilidade científica exige código completo, dependências travadas, acesso aos dados e seeds determinísticas.",
      ),
    ],
  }),
  createMission({
    id: "w12-m4",
    week: 12,
    daySlot: 4,
    campaignId: "c2",
    moduleId: "m4",
    title: "Revisão da Campanha II & Prévia do Boss 3",
    description:
      "Revisar O-RAN + Machine Learning Clássico preparando a conquista do Mestre dos Algoritmos.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Conectar a camada de arquitetura O-RAN com a camada de ciência de dados antes de iniciar Deep Learning e DRL.",
    theoryContent: [
      "Revisão integrada de Módulos 2 e 4 e análise crítica dos resultados do Projeto 1.",
    ],
    references: [
      { refId: "polese2023", detail: "Revisão" },
      { refId: "geron2019", detail: "Revisão Parte I" },
    ],
    practicalActivity:
      "Escrever um parágrafo de autocrítica apontando uma limitação do Projeto 1 (ex.: dataset sem feedback de controle fechado) que motiva o uso de DRL na Fase 3.",
    exercise:
      "Responder ao quiz final da Campanha II.",
    completionCriterion:
      "Aprovação no quiz e reflexão registrada.",
    estimatedMinutes: 90,
    skillIds: ["ml-core", "oran-arch"],
    prereqMissionIds: ["w12-m3"],
    quiz: [
      createQuestion(
        "w12-m4-q1",
        "Por que modelos puramente supervisionados (como XGBoost) NÃO bastam sozinhos para controle dinâmico contínuo de PRBs na xApp?",
        [
          "Porque aprendizado supervisionado apenas prevê com base em dados históricos estáticos, sem otimizar ações cujos efeitos alteram o estado futuro das filas.",
          "Porque XGBoost não aceita números decimais.",
          "Porque redes 5G não têm filas.",
          "Porque PyTorch proíbe árvores.",
        ],
        0,
        "Quando a decisão tomada agora altera as filas e o canal no passo seguinte (decisão sequencial em laço fechado), entra o Reinforcement Learning.",
      ),
    ],
  }),
];
