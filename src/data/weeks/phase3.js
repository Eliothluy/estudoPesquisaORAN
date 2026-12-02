import { createMission, createQuestion } from "./helpers.js";

export const PHASE3_WEEKS = [
  {
    week: 13,
    campaignId: "c3",
    moduleId: "m5",
    title: "Deep Learning com PyTorch e Redes Temporais (LSTM/GRU)",
    estimatedHours: 14,
    deliverable: "Modelo LSTM em PyTorch para predição multi-passo de demanda de PRBs comparado ao XGBoost.",
    masteryCriterion: "Escrever loops de treino e avaliação em PyTorch sem depender de wrappers de alto nível.",
  },
  {
    week: 14,
    campaignId: "c3",
    moduleId: "m5",
    title: "Fundamentos de Reinforcement Learning, MDPs e DQN",
    estimatedHours: 14,
    deliverable: "Simulador simples de MDP de telecom resolvido por Q-Learning tabular e DQN em PyTorch com análise de reward hacking.",
    masteryCriterion: "Projetar funções de recompensa normalizadas que equilibrem múltiplos objetivos sem divergência.",
  },
  {
    week: 15,
    campaignId: "c3",
    moduleId: "m5",
    title: "DRL Avançado: Policy Gradient, PPO, SAC e Offline RL",
    estimatedHours: 15,
    deliverable: "Pipeline padronizado com Gymnasium + Stable-Baselines3 (PPO e SAC) + logs TensorBoard.",
    masteryCriterion: "Diagnosticar problemas de treino DRL (colapso de entropia, explosão de gradiente) pelos gráficos.",
  },
  {
    week: 16,
    campaignId: "c3",
    moduleId: "m6",
    title: "IA Aplicada ao O-RAN: Network Slicing e Alocação de PRBs",
    estimatedHours: 14,
    deliverable: "Especificação formal do MDP do Projeto 2 (estados, ação contínua Softmax, recompensa multi-objetivo).",
    masteryCriterion: "Garantir que a soma das frações de PRBs alocadas sempre respeite a capacidade física total da célula.",
  },
  {
    week: 17,
    campaignId: "c3",
    moduleId: "m6",
    title: "Traffic Steering, Energy Saving e Conflitos entre xApps",
    estimatedHours: 14,
    deliverable: "Baselines clássicas (Estática e Queue-Aware) implementadas e validadas no ambiente Gymnasium + mapa de conflito.",
    masteryCriterion: "Avaliar criticamente um artigo de O-RAN identificando possíveis conflitos não tratados pelos autores.",
  },
  {
    week: 18,
    campaignId: "c3",
    moduleId: "m6",
    title: "Execução e Entrega do Projeto 2 (DRL Slicing + ONNX)",
    estimatedHours: 15,
    deliverable: "Repositório GitHub do Projeto 2 com ambiente gym.Env, PPO/SAC, avaliação multi-semente, CCDF e modelo exportado em ONNX.",
    masteryCriterion: "Comprovar estatisticamente violação URLLC < 1% e superioridade frente às baselines.",
    projectId: "p2",
  },
];

export const PHASE3_MISSIONS = [
  // Semana 13
  createMission({
    id: "w13-m1",
    week: 13,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m5",
    title: "Deep Learning em PyTorch: Tensores, Autograd e MLP",
    description:
      "Dominar os blocos fundamentais de PyTorch: tensores, diferenciação automática, MLP, perdas e regularização.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Construir módulos `nn.Module` e loops explícitos de `zero_grad()`, `backward()` e `step()`.",
    theoryContent: [
      "Tensores PyTorch, GPU/CPU device management e grafo dinâmico Autograd.",
      "MLP, ativações (ReLU, Tanh, GELU), Dropout e BatchNorm/LayerNorm.",
      "Apoio conceitual em Géron Caps. 10–11 aplicado diretamente em PyTorch (sem retrabalho em Keras).",
    ],
    references: [
      { refId: "stevens2020", detail: "Capítulos 1 a 8 — Tensores, Autograd e treinamento em PyTorch" },
      { refId: "geron2019", detail: "Caps. 10 e 11 — Teoria de RNAs, ativações e regularização (codificar em PyTorch)" },
    ],
    practicalActivity:
      "Implementar um MLP em PyTorch com loop de treino e validação explícito em dados tabulares de KPIs.",
    exercise:
      "Explicar o que acontece se você esquecer `optimizer.zero_grad()` dentro do laço de treinamento.",
    completionCriterion:
      "MLP treinando com perda caindo de forma estável em treino e validação.",
    estimatedMinutes: 180,
    skillIds: ["deep-learning", "pytorch"],
    prereqMissionIds: ["w12-m4"],
    quiz: [
      createQuestion(
        "w13-m1-q1",
        "Por que chamamos `optimizer.zero_grad()` antes de `loss.backward()` a cada passo em PyTorch?",
        [
          "Para zerar os pesos da rede.",
          "Porque o PyTorch acumula gradientes por padrão no atributo `.grad` a cada chamada `.backward()`.",
          "Para liberar a VRAM da GPU.",
          "Para desligar o Dropout automaticamente.",
        ],
        1,
        "Os gradientes se acumulam em `.grad` (útil para gradient accumulation), logo precisam ser zerados a cada iteração padrão.",
      ),
      createQuestion(
        "w13-m1-q2",
        "Qual método deve ser chamado no modelo durante avaliação/inferência quando a rede usa Dropout ou BatchNorm?",
        ["model.train()", "model.eval() combinado com `with torch.no_grad():`", "model.backward()", "model.reset()"],
        1,
        "`model.eval()` desativa Dropout e fixa médias móveis do BatchNorm; `torch.no_grad()` evita construir o grafo de gradientes.",
      ),
    ],
  }),
  createMission({
    id: "w13-m2",
    week: 13,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m5",
    title: "Redes Temporais LSTM/GRU para Predição Multi-Passo de PRBs",
    description:
      "Construir redes recorrentes em PyTorch para capturar memória temporal de tráfego celular e comparar com XGBoost.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Formatar tensores 3D `(batch, seq_len, features)` e comparar LSTM/GRU contra modelos baseados em árvores.",
    theoryContent: [
      "Estrutura interna de células LSTM (forget/input/output gates) e GRU.",
      "CNNs 1D para padrões locais em séries temporais e espectrais.",
      "Comparação crítica de acurácia e latência de inferência: LSTM vs XGBoost.",
    ],
    references: [
      { refId: "geron2019", detail: "Cap. 15 — Processamento de Sequências com RNNs/LSTMs (teoria)" },
      { refId: "stevens2020", detail: "Cap. 7–8 — Arquitetura e treino em PyTorch" },
    ],
    practicalActivity:
      "Construir uma LSTM em PyTorch para predição multi-passo da demanda de PRBs usando o dataset do Projeto 1 e comparar com o XGBoost da Semana 10.",
    exercise:
      "Testar janelas históricas (`sequence_length`) de 6, 12 e 24 passos e comparar acurácia e tempo de inferência.",
    completionCriterion:
      "LSTM treinada com curvas de treino/validação e análise de trade-off frente ao XGBoost.",
    estimatedMinutes: 210,
    skillIds: ["lstm-gru", "pytorch", "deep-learning"],
    prereqMissionIds: ["w13-m1"],
    quiz: [
      createQuestion(
        "w13-m2-q1",
        "No PyTorch com `nn.LSTM(..., batch_first=True)`, qual deve ser o formato (shape) do tensor de entrada?",
        ["(features, batch, seq_len)", "(batch_size, sequence_length, num_features)", "(seq_len, batch_size)", "(batch_size, num_classes)"],
        1,
        "Com `batch_first=True`, o eixo 0 é o tamanho do lote, o eixo 1 o comprimento temporal e o eixo 2 as features por passo.",
      ),
    ],
  }),
  createMission({
    id: "w13-m3",
    week: 13,
    daySlot: 3,
    campaignId: "c3",
    moduleId: "m5",
    title: "Revisão de PyTorch & Sequências Temporais",
    description:
      "Consolidar Autograd, shapes 3D e critérios práticos para decidir entre XGBoost e LSTM em rApps/xApps.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Reter o pipeline de treino em PyTorch sem consulta antes de iniciar Reinforcement Learning.",
    theoryContent: [
      "Ciclo forward -> loss -> zero_grad -> backward -> step.",
      "Quando redes neurais superam ou perdem para ensembles em séries tabulares.",
    ],
    references: [
      { refId: "stevens2020", detail: "Revisão Caps. 5–8" },
    ],
    practicalActivity:
      "Escrever um checklist curto de debug em PyTorch (verificação de NaN, device mismatch, shape e mode `eval()`).",
    exercise:
      "Responder sem consulta ao quiz de verificação PyTorch/LSTM.",
    completionCriterion:
      "Quiz aprovado e checklist salvo.",
    estimatedMinutes: 90,
    skillIds: ["pytorch", "lstm-gru"],
    prereqMissionIds: ["w13-m2"],
    quiz: [
      createQuestion(
        "w13-m3-q1",
        "Por que uma LSTM ajuda um agente ou preditor em redes móveis quando o estado instantâneo é parcialmente observável?",
        [
          "Porque mantém estado oculto que resume tendências recentes de fila, mobilidade e canal ao longo do tempo.",
          "Porque elimina a interface E2.",
          "Porque transforma ações contínuas em texto.",
          "Porque reduz o tamanho da tabela ASCII.",
        ],
        0,
        "O estado oculto da LSTM/GRU captura dinâmica temporal (ex.: aceleração de queda de SINR ou crescimento de fila).",
      ),
    ],
  }),

  // Semana 14
  createMission({
    id: "w14-m1",
    week: 14,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m5",
    title: "Formulação de MDPs, Equação de Bellman e Q-Learning",
    description:
      "Dominar a matemática de Processos de Decisão de Markov (S, A, P, R, gamma), funções de valor e aprendizado TD.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Formular corretamente estados, ações, recompensas e fator de desconto sem violações físicas ou reward hacking.",
    theoryContent: [
      "Tupla MDP (S, A, P, R, gamma) e retorno descontado G_t.",
      "Funções de valor V(s) e Q(s, a) e Equação de Bellman.",
      "Diferença Temporal (TD) e Q-Learning tabular off-policy.",
    ],
    references: [
      { refId: "sutton2018", detail: "Capítulos 1 a 4 e Capítulo 6 — Bandits, MDPs, Bellman e TD/Q-Learning" },
      { refId: "geron2019", detail: "Cap. 18 — Introdução conceitual a RL" },
    ],
    practicalActivity:
      "Escrever em papel a formulação MDP completa de um problema simples de seleção de canal ou controle discreto de potência.",
    exercise:
      "Explicar o efeito de gamma = 0 vs gamma = 0.99 no comportamento de um agente controlador de fila.",
    completionCriterion:
      "Formulação MDP formalizada e quiz aprovado.",
    estimatedMinutes: 180,
    skillIds: ["rl-core", "q-learning"],
    prereqMissionIds: ["w13-m3"],
    quiz: [
      createQuestion(
        "w14-m1-q1",
        "Na formulação de um MDP, o que ocorre quando definimos o fator de desconto gamma = 0?",
        [
          "O agente valoriza infinitamente recompensas futuras.",
          "O agente torna-se puramente míope, maximizando apenas a recompensa imediata r_t.",
          "O algoritmo converge 10x mais rápido para longo prazo.",
          "O espaço de ações torna-se contínuo.",
        ],
        1,
        "Com gamma = 0, termos futuros são anulados e a política considera exclusivamente a recompensa imediata.",
      ),
      createQuestion(
        "w14-m1-q2",
        "O que caracteriza o erro mais comum de 'reward hacking' em projetos de DRL em telecom?",
        [
          "O agente descobre um atalho numérico na recompensa que maximiza pontos violando o objetivo físico real (ex.: desligar células para zerar energia deixando usuários sem serviço).",
          "A GPU fica sem espaço em disco.",
          "O arquivo JSON tem indentação de 4 espaços.",
          "A biblioteca PyTorch é importada duas vezes.",
        ],
        0,
        "Se a recompensa não penalizar adequadamente perdas/latência/bloqueios, o agente explora brechas indesejadas na função de recompensa.",
      ),
    ],
  }),
  createMission({
    id: "w14-m2",
    week: 14,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m5",
    title: "Q-Learning Tabular e DQN em PyTorch (Sensibilidade de Recompensa)",
    description:
      "Implementar um ambiente simples de controle discreto de potência/canal e resolver com Q-Learning e DQN.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Implementar Experience Replay e Target Network no DQN em PyTorch e testar 3 funções de recompensa diferentes.",
    theoryContent: [
      "Por que Q-Learning tabular explode em estados contínuos de canal/SINR.",
      "DQN e Double DQN: Replay Buffer, Target Network e redução de superestimação de Q.",
    ],
    references: [
      { refId: "sutton2018", detail: "Caps. 6, 9 e 10 — TD e aproximação de funções" },
      { refId: "stevens2020", detail: "PyTorch nn.Module e otimizadores" },
    ],
    practicalActivity:
      "Criar ambiente Python puro de controle de potência/canal com 3 funções de recompensa distintas, resolver via Q-Learning tabular e DQN em PyTorch e documentar casos de reward hacking.",
    exercise:
      "Desabilitar a Target Network por um teste e observar a instabilidade da curva de perda.",
    completionCriterion:
      "Simulação comparando as 3 recompensas com curvas de convergência documentadas.",
    estimatedMinutes: 210,
    skillIds: ["q-learning", "dqn", "pytorch", "rl-core"],
    prereqMissionIds: ["w14-m1"],
    quiz: [
      createQuestion(
        "w14-m2-q1",
        "Quais são os dois mecanismos centrais introduzidos pelo DQN para estabilizar o treinamento de Q-Learning com redes neurais?",
        [
          "Dropout e PCA",
          "Experience Replay (Buffer) e Target Network separada",
          "Árvores de Decisão e K-Means",
          "RMR e SDL",
        ],
        1,
        "O Replay Buffer quebra correlação temporal das amostras e a Target Network estabiliza os alvos de Bellman.",
      ),
    ],
  }),
  createMission({
    id: "w14-m3",
    week: 14,
    daySlot: 3,
    campaignId: "c3",
    moduleId: "m5",
    title: "Revisão de MDPs e Diagnóstico de Recompensas",
    description:
      "Fixar formulação matemática de MDPs e normalização de recompensas multi-objetivo.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Evitar escalas numéricas desproporcionais e violações da propriedade de Markov.",
    theoryContent: [
      "Normalização de estados e recompensas.",
      "Diferença entre DQN (ações discretas) e métodos de política contínua.",
    ],
    references: [
      { refId: "sutton2018", detail: "Revisão Cap. 3 e 6" },
    ],
    practicalActivity:
      "Revisar as 3 funções de recompensa testadas e formular regras práticas de normalização para o Projeto 2.",
    exercise:
      "Responder sem consulta ao quiz de MDPs e DQN.",
    completionCriterion:
      "Quiz >= 70% e regras de projeto de recompensa anotadas.",
    estimatedMinutes: 90,
    skillIds: ["rl-core", "dqn"],
    prereqMissionIds: ["w14-m2"],
    quiz: [
      createQuestion(
        "w14-m3-q1",
        "Por que normalizar os componentes da função de recompensa (ex.: vazão em Mbps vs violação de latência em ms) é crucial antes de somá-los?",
        [
          "Para evitar que um termo em escala 100x maior domine os gradientes e anule os demais objetivos.",
          "Porque PyTorch só aceita recompensas entre 0 e 1.",
          "Para reduzir o número de UEs.",
          "Para tornar o ambiente determinístico.",
        ],
        0,
        "Escalas desbalanceadas fazem o crítico/política ignorar objetivos menores (ex.: penalidade de SLA ofuscada por Mbps).",
      ),
    ],
  }),

  // Semana 15
  createMission({
    id: "w15-m1",
    week: 15,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m5",
    title: "Policy Gradient, Actor-Critic, PPO, SAC e Offline RL",
    description:
      "Dominar algoritmos contínuos de estado da arte (PPO, SAC), noções de MARL/FL e Offline RL para simuladores lentos.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Entender o teorema do gradiente de política, vantagem (GAE), clipping do PPO, entropia máxima do SAC e o papel de Offline RL (como CQL em Lacava et al., 2024).",
    theoryContent: [
      "Teorema de Policy Gradient e arquiteturas Actor-Critic.",
      "PPO (Proximal Policy Optimization) com objetivo clipped e GAE.",
      "SAC (Soft Actor-Critic) off-policy de máxima entropia para ações contínuas.",
      "Visão de MARL (MAPPO/QMIX), Federated Learning entre RICs e Offline RL (CQL) sobre traces coletados.",
    ],
    references: [
      { refId: "sutton2018", detail: "Capítulo 13 — Métodos de Gradiente de Política" },
      { refId: "cs285Course", detail: "Aulas de Policy Gradients, Actor-Critic, PPO/SAC e Offline RL (Sergey Levine)" },
      { refId: "sb3Docs", detail: "Documentação de PPO e SAC" },
    ],
    practicalActivity:
      "Comparar em tabela PPO, SAC e DQN segundo espaço de ações, eficiência amostral (on-policy vs off-policy) e adequação a simuladores.",
    exercise:
      "Explicar por que algoritmos on-policy como PPO são difíceis de treinar diretamente em passo real sobre o NS-3, motivando Offline RL ou gym rápido.",
    completionCriterion:
      "Tabela comparativa e respostas corretas no quiz.",
    estimatedMinutes: 190,
    skillIds: ["ppo", "sac", "rl-core"],
    prereqMissionIds: ["w14-m3"],
    quiz: [
      createQuestion(
        "w15-m1-q1",
        "Por que PPO ou SAC são preferidos ao DQN padrão quando a xApp precisa decidir frações contínuas de PRBs entre 3 slices (ex.: [0.55, 0.30, 0.15])?",
        [
          "Porque DQN clássico exige enumerar ações discretas (que explodem combinatorialmente), enquanto PPO/SAC parametrizam políticas contínuas diretamente.",
          "Porque PPO não usa redes neurais.",
          "Porque SAC dispensa definição de recompensa.",
          "Porque DQN não roda em Linux nem Python.",
        ],
        0,
        "Discretizar vetores contínuos multi-slice gera explosão combinatória; PPO e SAC produzem distribuições contínuas diretamente.",
      ),
      createQuestion(
        "w15-m1-q2",
        "Qual mecanismo torna o treinamento do PPO mais estável que o Policy Gradient (REINFORCE) puro?",
        [
          "Uso de árvores XGBoost no ator.",
          "Clipping da razão de probabilidades entre política nova e antiga, impedindo atualizações destrutivas.",
          "Remoção da função de valor.",
          "Taxa de aprendizado fixa em 10.0.",
        ],
        1,
        "O clipping limita o tamanho do passo de atualização de política, evitando colapso súbito de desempenho.",
      ),
    ],
  }),
  createMission({
    id: "w15-m2",
    week: 15,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m5",
    title: "Pipeline DRL com Gymnasium, Stable-Baselines3 e TensorBoard",
    description:
      "Instalar e validar `gymnasium` e `stable-baselines3`, treinando PPO e SAC com monitoramento completo no TensorBoard.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Construir pipeline padronizado com salvamento de checkpoints, `EvalCallback` e diagnóstico via TensorBoard.",
    theoryContent: [
      "Interface padrão `gym.Env`: `observation_space`, `action_space`, `reset()`, `step()`.",
      "Leitura de métricas TensorBoard: `ep_rew_mean`, `entropy_loss`, `approx_kl`, `value_loss`.",
    ],
    references: [
      { refId: "sb3Docs", detail: "Custom Environments, PPO, SAC e Callbacks" },
    ],
    practicalActivity:
      "Configurar ambiente virtual com `gymnasium`, `stable-baselines3` e `tensorboard`; treinar PPO e SAC em ambiente contínuo de referência e validar com `check_env()`.",
    exercise:
      "Capturar e interpretar no TensorBoard o comportamento de `entropy_loss` e `approx_kl` ao longo do treino.",
    completionCriterion:
      "Pipeline com checkpoints e logs TensorBoard funcionando sem erros.",
    estimatedMinutes: 200,
    skillIds: ["ppo", "sac", "pytorch"],
    prereqMissionIds: ["w15-m1"],
    quiz: [
      createQuestion(
        "w15-m2-q1",
        "O que indica uma queda brusca da entropia da política para quase zero logo no início do treinamento PPO/SAC?",
        [
          "Convergência garantida no ótimo global.",
          "Colapso prematuro de exploração: o agente travou em uma ação subótima antes de explorar o ambiente.",
          "Aumento de throughput da antena.",
          "Erro de leitura do CSV.",
        ],
        1,
        "Quando a entropia colapsa cedo demais, a política torna-se determinística antes de descobrir boas estratégias.",
      ),
    ],
  }),
  createMission({
    id: "w15-m3",
    week: 15,
    daySlot: 3,
    campaignId: "c3",
    moduleId: "m5",
    title: "Revisão do Módulo 5: Diagnóstico DRL & Transição para O-RAN",
    description:
      "Revisar seleção de algoritmos DRL e leitura de curvas TensorBoard antes de modelar casos de uso O-RAN.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Diagnosticar instabilidades de treinamento DRL e saber justificar a escolha entre DQN, PPO, SAC e Offline RL.",
    theoryContent: [
      "Checklist de diagnóstico DRL e adequação à latência e coleta de amostras.",
    ],
    references: [
      { refId: "sb3Docs", detail: "RL Tips and Tricks" },
    ],
    practicalActivity:
      "Escrever um guia rápido pessoal de troubleshooting DRL (4 sintomas comuns e ações corretivas).",
    exercise:
      "Responder ao quiz de revisão sem consulta.",
    completionCriterion:
      "Quiz >= 70% e guia salvo.",
    estimatedMinutes: 90,
    skillIds: ["rl-core", "ppo", "sac"],
    prereqMissionIds: ["w15-m2"],
    quiz: [
      createQuestion(
        "w15-m3-q1",
        "Por que o artigo de Lacava et al. (IEEE TMC 2024) sobre Traffic Steering no ns-O-RAN emprega Offline RL (CQL + REM) em vez de treinar apenas online na simulação?",
        [
          "Porque treinar diretamente sobre simulações completas NS-3 passo a passo consome muito tempo e pode degradar a rede durante exploração aleatória.",
          "Porque o ns-O-RAN não permite ações.",
          "Porque CQL é um algoritmo de clustering.",
          "Porque Python não funciona com NS-3.",
        ],
        0,
        "Offline RL aprende a partir de datasets previamente coletados no simulador/testbed sem expor a rede em tempo real à exploração aleatória lenta.",
      ),
    ],
  }),

  // Semana 16
  createMission({
    id: "w16-m1",
    week: 16,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m6",
    title: "Arquitetura de IA no O-RAN: Regra de Ouro rApp vs xApp & Slicing",
    description:
      "Mapear problemas de Network Slicing dinâmico para a arquitetura O-RAN respeitando escalas de tempo e isolamento de PRBs.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Aplicar a Regra de Ouro Arquitetural (rApp vs xApp) e modelar alocação de PRBs entre eMBB, URLLC e mMTC.",
    theoryContent: [
      "Regra de Ouro: escala de tempo, interfaces, visão macro vs micro e local de treinamento vs inferência.",
      "Network Slicing na RAN: compartilhamento dinâmico de PRBs vs reserva rígida.",
      "Restrições físicas de capacidade: soma das alocações por slice <= PRBs totais da célula.",
    ],
    references: [
      { refId: "bonati2021", detail: "arXiv:2012.01263 — Slicing baseado em DRL no Colosseum/O-RAN" },
      { refId: "polese2023", detail: "Seção V e VI — Casos de uso de IA em O-RAN" },
    ],
    practicalActivity:
      "Definir o intervalo de decisão (Delta_t, ex.: 50 ms ou 100 ms) para a xApp de slicing justificando fisicamente frente à interface E2 e duração de slots 5G.",
    exercise:
      "Mapear quais KPIs (equivalentes E2SM-KPM) compõem o vetor de observação de cada slice.",
    completionCriterion:
      "Justificativa de Delta_t e tabela de observações/ações aprovadas.",
    estimatedMinutes: 170,
    skillIds: ["oran-arch", "e2sm-kpm", "e2sm-rc", "near-rt-ric"],
    prereqMissionIds: ["w15-m3"],
    quiz: [
      createQuestion(
        "w16-m1-q1",
        "Por que uma xApp de Network Slicing deve usar normalização tipo Softmax (ou simplex) sobre a ação contínua de alocação de PRBs?",
        [
          "Para garantir matematicamente que as frações alocadas aos slices sejam não-negativas e somem exatamente 100% da capacidade disponível.",
          "Para permitir alocar 200% dos PRBs físicos.",
          "Para transformar o problema em regressão linear.",
          "Para remover o slice URLLC.",
        ],
        0,
        "O Softmax mapeia saídas reais arbitrárias para o simplex de probabilidades, respeitando o limite físico total de PRBs.",
      ),
    ],
  }),
  createMission({
    id: "w16-m2",
    week: 16,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m6",
    title: "Especificação Formal e Implementação do Ambiente gym.Env (Projeto 2)",
    description:
      "Codificar o simulador de canal sem fio e filas multi-slice em `gymnasium.Env` para o Projeto 2.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Construir um ambiente Gymnasium fisicamente consistente com perda de percurso, desvanecimento Rayleigh e tráfego Poisson/CBR por slice.",
    theoryContent: [
      "Modelo de estado s_t: filas por slice, CQI médio por slice, taxa recente de violação de SLA.",
      "Ação a_t: vetor contínuo via Softmax definindo partição de PRBs.",
      "Função de recompensa multi-objetivo penalizando severamente violações de latência URLLC.",
    ],
    references: [
      { refId: "sb3Docs", detail: "Gymnasium API & check_env" },
      { refId: "bonati2021", detail: "Formulação de slicing multi-serviço" },
    ],
    practicalActivity:
      "Implementar a classe `OranSlicingEnv(gym.Env)`, validar com `stable_baselines3.common.env_checker.check_env` e testar episódios aleatórios observando evolução de filas e latências.",
    exercise:
      "Escrever documento formal definindo (S, A, P, R, gamma) do Projeto 2.",
    completionCriterion:
      "`check_env()` passa sem warnings e especificação formal do MDP registrada.",
    estimatedMinutes: 220,
    skillIds: ["rl-core", "scheduling", "cqi-sinr", "prob-stats"],
    prereqMissionIds: ["w16-m1"],
    quiz: [
      createQuestion(
        "w16-m2-q1",
        "Por que incluir o tamanho atual das filas e o CQI médio de cada slice no vetor de estado s_t do agente?",
        [
          "Porque a mesma quantidade de PRBs escoa muito menos bits se o CQI estiver baixo e o agente precisa reagir ao acúmulo iminente na fila URLLC.",
          "Apenas para aumentar o tamanho da rede neural.",
          "Porque o Gymnasium exige no mínimo 100 dimensões.",
          "Para eliminar o desvanecimento Rayleigh.",
        ],
        0,
        "Estado deve capturar tanto a demanda acumulada (filas/SLA) quanto a capacidade instantânea do canal (CQI/SINR).",
      ),
    ],
  }),

  // Semana 17
  createMission({
    id: "w17-m1",
    week: 17,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m6",
    title: "Traffic Steering, Energy Saving e Mitigação de Conflitos entre xApps",
    description:
      "Estudar Handover inteligente (Lacava et al., 2024) e a taxonomia oficial de conflitos entre xApps (Adamczyk & Kliks, 2023).",
    type: "main",
    xpCategory: "paper",
    learningObjective:
      "Distinguir conflitos diretos, indiretos e implícitos entre xApps e analisar criticamente falhas arquiteturais em artigos da área.",
    theoryContent: [
      "Traffic Steering (Lacava et al., IEEE TMC 2024): formulação e resultados em larga escala.",
      "Energy Saving: desligamento dinâmico de portadoras/células sem degradar cobertura.",
      "Conflitos entre xApps (Adamczyk & Kliks, IEEE Comm. Mag. 2023): diretos (mesmo parâmetro), indiretos (parâmetros diferentes afetando mesma métrica/UE) e implícitos (efeitos acoplados em rede).",
    ],
    references: [
      { refId: "lacava2024", detail: "arXiv:2209.14171 — Traffic Steering em 5G com O-RAN" },
      { refId: "adamczyk2023", detail: "arXiv:2305.07117 — Conflict Mitigation Framework (corrigido)" },
    ],
    practicalActivity:
      "Mapear um cenário completo onde uma xApp de Energy Saving entra em conflito indireto com uma xApp de Slicing URLLC ou Traffic Steering.",
    exercise:
      "Auditar um dos dois artigos listando duas hipóteses simplificadoras que podem virar oportunidade de pesquisa.",
    completionCriterion:
      "Mapa de conflito construído e análise crítica registrada.",
    estimatedMinutes: 190,
    skillIds: ["handover", "near-rt-ric", "oran-arch"],
    prereqMissionIds: ["w16-m2"],
    quiz: [
      createQuestion(
        "w17-m1-q1",
        "Quando uma xApp de Energy Saving desliga uma célula secundária enquanto uma xApp de Traffic Steering tenta redirecionar UEs para essa mesma célula, que problema ocorre?",
        [
          "Erro de compilação C++.",
          "Conflito entre xApps no Near-RT RIC, gerando oscilações e degradação de QoS.",
          "Saturação do protocolo DNS.",
          "Falha de sintaxe no Docker.",
        ],
        1,
        "Ações não coordenadas sobre recursos ou objetivos acoplados caracterizam conflitos entre xApps no Near-RT RIC.",
      ),
      createQuestion(
        "w17-m1-q2",
        "O que define um conflito indireto entre duas xApps segundo a taxonomia O-RAN / Adamczyk & Kliks (2023)?",
        [
          "As duas xApps alteram exatamente o mesmo parâmetro de controle no mesmo UE.",
          "As xApps ajustam parâmetros distintos, mas seus efeitos interferem no mesmo KPI ou grupo de usuários (ex.: potência vs handover).",
          "As xApps usam linguagens de programação diferentes.",
          "Falta de conexão com a internet.",
        ],
        1,
        "No conflito direto há colisão no mesmo parâmetro; no indireto, parâmetros diferentes (ex.: tilt de antena vs offset de handover) colidem no efeito físico.",
      ),
    ],
  }),
  createMission({
    id: "w17-m2",
    week: 17,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m6",
    title: "Implementação das Baselines do Projeto 2 (Estática & Queue-Aware)",
    description:
      "Codificar e validar baselines clássicas e heurísticas justas sobre o ambiente `OranSlicingEnv` antes do treino DRL.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Garantir comparação científica justa implementando alocação igualitária/estática e heurística proporcional às filas.",
    theoryContent: [
      "Por que baselines heurísticas bem calibradas são essenciais para artigos IEEE.",
      "Avaliação preliminar sob carga baixa, média e picos de rajada.",
    ],
    references: [
      { refId: "lacava2024", detail: "Metodologia de comparação contra baselines clássicas" },
    ],
    practicalActivity:
      "Implementar os agentes baseline (`StaticSlicingPolicy` e `QueueAwareHeuristicPolicy`) no repositório do Projeto 2 e registrar vazão eMBB e cauda URLLC.",
    exercise:
      "Ajustar os pesos da heurística Queue-Aware e observar onde ela começa a violar SLA sob sobrecarga.",
    completionCriterion:
      "Baselines implementadas e resultados base coletados em múltiplas sementes.",
    estimatedMinutes: 170,
    skillIds: ["scheduling", "stat-eval", "python-sci"],
    prereqMissionIds: ["w17-m1"],
    quiz: [
      createQuestion(
        "w17-m2-q1",
        "Por que comparar seu agente DRL apenas contra alocação aleatória leva à rejeição quase imediata em revisões IEEE?",
        [
          "Porque alocação aleatória não representa nenhum sistema real; o ganho precisa superar padrões 3GPP e heurísticas conscientes de fila/canal.",
          "Porque números aleatórios não funcionam em Python.",
          "Porque heurísticas usam mais GPU.",
          "Porque o Gymnasium proíbe políticas aleatórias.",
        ],
        0,
        "Revisores exigem comparação justa contra baselines fortes da engenharia de redes (ex.: Proportional Fair, Queue-Aware).",
      ),
    ],
  }),
  createMission({
    id: "w17-m3",
    week: 17,
    daySlot: 3,
    campaignId: "c3",
    moduleId: "m6",
    title: "Revisão de Casos de Uso O-RAN & Conflitos",
    description:
      "Revisar seleção rApp vs xApp, slicing e mitigação de conflitos preparando a execução final do Projeto 2.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Consolidar arquitetura de controle inteligente antes de rodar a campanha de treino DRL do Projeto 2.",
    theoryContent: [
      "Revisão da tabela comparativa rApp vs xApp e taxonomia de conflitos.",
    ],
    references: [
      { refId: "adamczyk2023", detail: "Revisão da taxonomia de conflitos" },
    ],
    practicalActivity:
      "Listar 3 hipóteses experimentais que você deseja provar com os gráficos finais do Projeto 2.",
    exercise:
      "Responder sem consulta ao quiz de revisão.",
    completionCriterion:
      "Quiz >= 70% e hipóteses registradas.",
    estimatedMinutes: 90,
    skillIds: ["oran-arch", "near-rt-ric", "non-rt-ric"],
    prereqMissionIds: ["w17-m2"],
    quiz: [
      createQuestion(
        "w17-m3-q1",
        "Qual combinação respeita a arquitetura O-RAN para economia de energia com preservação de SLA?",
        [
          "rApp histórica decide desligamento macroscópico de portadora via O1/A1; xApp executa handovers proativos rápidos via E2.",
          "rApp altera bits HARQ a cada 0,5 ms; xApp treina modelos de 10 GB a cada mês.",
          "Nenhuma usa interface E2.",
          "Ambas atuam apenas no núcleo 5GC sem contato com gNB.",
        ],
        0,
        "Controle hierárquico rApp-xApp combina visão histórica de longo prazo (rApp) com reação rápida por UE (xApp).",
      ),
    ],
  }),

  // Semana 18 — Projeto 2
  createMission({
    id: "w18-m1",
    week: 18,
    daySlot: 1,
    campaignId: "c3",
    moduleId: "m6",
    title: "Projeto 2 — Parte A: Treinamento & Ajuste de PPO e SAC em Slicing",
    description:
      "Treinar agentes PPO e SAC no ambiente `OranSlicingEnv`, acompanhar TensorBoard e validar estabilidade multi-semente.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Alcançar política DRL estável capaz de manter violação URLLC < 1% com alta vazão eMBB.",
    theoryContent: [
      "Ajuste fino de hiperparâmetros (gamma, learning rate, ent_coef, recompensa).",
      "Separação rigorosa entre sementes de treino e sementes de avaliação.",
    ],
    references: [
      { refId: "sb3Docs", detail: "Treinamento PPO/SAC e avaliação" },
    ],
    practicalActivity:
      "Treinar modelos PPO e SAC no Projeto 2, salvar checkpoints ótimos e verificar curvas de convergência sem reward hacking.",
    exercise:
      "Testar o agente sob um perfil de carga de tráfego diferente do usado no treino (generalização).",
    completionCriterion:
      "Agentes PPO e SAC convergidos mantendo SLA URLLC < 1%.",
    estimatedMinutes: 220,
    skillIds: ["ppo", "sac", "rl-core", "scheduling"],
    prereqMissionIds: ["w17-m3"],
    quiz: [
      createQuestion(
        "w18-m1-q1",
        "Por que nunca devemos avaliar o desempenho final de um agente DRL exatamente nas mesmas sementes aleatórias usadas durante o treino?",
        [
          "Para evitar sobreajuste a uma sequência fixa de realizações de canal/tráfego e comprovar generalização.",
          "Porque Stable-Baselines3 bloqueia sementes repetidas.",
          "Porque PPO não funciona com seeds pares.",
          "Para reduzir a resolução dos gráficos.",
        ],
        0,
        "Avaliar em seeds inéditas e perfis variados comprova que a política aprendeu o controle físico e não decorou a sequência de ruído.",
      ),
    ],
  }),
  createMission({
    id: "w18-m2",
    week: 18,
    daySlot: 2,
    campaignId: "c3",
    moduleId: "m6",
    title: "Projeto 2 — Parte B: Exportação ONNX & Benchmark de Latência",
    description:
      "Exportar a rede ator treinada em PyTorch para ONNX Runtime e medir a latência por inferência (média e p99).",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Garantir que o modelo treinado execute em poucos milissegundos pronto para embarque em uma xApp.",
    theoryContent: [
      "Extração da sub-rede de inferência determinística do ator PPO/SAC.",
      "Exportação `torch.onnx.export` e execução com `onnxruntime` verificando equivalência numérica.",
    ],
    references: [
      { refId: "stevens2020", detail: "Deploy e exportação de modelos PyTorch" },
    ],
    practicalActivity:
      "Exportar a melhor política para `.onnx`, validar erro máximo absoluto < 1e-5 frente ao PyTorch e medir latência média e 99º percentil em 1.000 chamadas.",
    exercise:
      "Comparar tempo de inferência de PyTorch puro vs ONNX Runtime em CPU.",
    completionCriterion:
      "Arquivo `.onnx` validado com latência p99 < 5 ms.",
    estimatedMinutes: 170,
    skillIds: ["pytorch", "xapp-dev", "stat-eval"],
    prereqMissionIds: ["w18-m1"],
    quiz: [
      createQuestion(
        "w18-m2-q1",
        "Qual é a vantagem prática de exportar a política treinada para ONNX dentro de uma xApp containerizada?",
        [
          "Dispensa instalar todo o ambiente pesado de treino (PyTorch/SB3) no runtime da xApp e acelera a inferência.",
          "Aumenta automaticamente o número de antenas da gNB.",
          "Substitui o protocolo SCTP da E2.",
          "Transforma o container em sistema operacional bare-metal.",
        ],
        0,
        "ONNX Runtime reduz tamanho da imagem Docker, remove dependências de treino e oferece inferência ultrarrápida e determinística.",
      ),
    ],
  }),
  createMission({
    id: "w18-m3",
    week: 18,
    daySlot: 3,
    campaignId: "c3",
    moduleId: "m6",
    title: "Entrega Final do Projeto 2 & Relatório Estatístico (CCDF)",
    description:
      "Rodar avaliação multi-semente completa (PPO, SAC vs Baselines), gerar gráficos CCDF/Throughput e publicar o Projeto 2.",
    type: "main",
    xpCategory: "project",
    learningObjective:
      "Comprovar estatisticamente os ganhos do agente DRL frente às baselines com rigor gráfico de publicação.",
    theoryContent: [
      "Gráficos de CCDF da latência URLLC (destacando 10^-2 / p99), vazão eMBB com intervalos de confiança e tabela resumo.",
    ],
    references: [
      { refId: "sb3Docs", detail: "Avaliação estatística de políticas" },
    ],
    practicalActivity:
      "Finalizar repositório GitHub do Projeto 2 com `gym.Env`, scripts de treino/avaliação, modelo ONNX, gráficos CCDF/Throughput e relatório técnico.",
    exercise:
      "Escrever um resumo estruturado (estilo Abstract IEEE de 150 palavras) descrevendo problema, método e ganho obtido.",
    completionCriterion:
      "Repositório completo + gráficos CCDF + abstract técnico registrados.",
    estimatedMinutes: 200,
    skillIds: ["stat-eval", "reproducibility", "ppo", "sac"],
    prereqMissionIds: ["w18-m2"],
    quiz: [
      createQuestion(
        "w18-m3-q1",
        "Ao apresentar os resultados do Projeto 2, qual combinação de evidências mostra melhor o atendimento simultâneo a eMBB e URLLC?",
        [
          "Apenas o gráfico de reward médio do treino.",
          "Vazão agregada eMBB (com intervalo de confiança) combinada à CCDF da latência URLLC (99º percentil) e taxa de violação de SLA.",
          "Apenas a quantidade de linhas de código do arquivo env.py.",
          "Apenas o número de épocas executadas.",
        ],
        1,
        "A recompensa de treino não prova atendimento físico de SLA; métricas de vazão + cauda de latência (CCDF p99) são a evidência científica real.",
      ),
    ],
  }),
  createMission({
    id: "w18-m4",
    week: 18,
    daySlot: 4,
    campaignId: "c3",
    moduleId: "m6",
    title: "Revisão da Campanha III & Prévia do Boss 4 (Dragão dos MDPs)",
    description:
      "Consolidar Deep Learning, formulação MDP, DRL e casos de uso O-RAN antes da batalha contra o Boss 4.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Validar que não restam lacunas em DRL e arquitetura de controle antes da engenharia de xApps e NS-3.",
    theoryContent: [
      "Síntese dos Módulos 5 e 6 e lições sobre transição de ambiente toy para simulador 3GPP real.",
    ],
    references: [
      { refId: "sutton2018", detail: "Revisão Caps. 3, 6 e 13" },
      { refId: "lacava2024", detail: "Revisão metodológica" },
    ],
    practicalActivity:
      "Listar as diferenças esperadas quando o modelo passar do `gym.Env` simplificado para a pilha completa HARQ/RLC/PDCP no NS-3.",
    exercise:
      "Responder ao quiz integrador da Campanha III.",
    completionCriterion:
      "Quiz aprovado e notas de transição registradas.",
    estimatedMinutes: 90,
    skillIds: ["rl-core", "ppo", "sac", "oran-arch"],
    prereqMissionIds: ["w18-m3"],
    quiz: [
      createQuestion(
        "w18-m4-q1",
        "Por que uma política DRL treinada em um ambiente matemático simples frequentemente degrada quando conectada ao NS-3 / pilha 3GPP real?",
        [
          "Porque enfrenta atrasos de sinalização E2, segmentação RLC, retransmissões HARQ e dinâmicas de canal ausentes no modelo simplificado (sim-to-real gap).",
          "Porque o NS-3 não usa coordenadas numéricas.",
          "Porque redes neurais não executam em C++.",
          "Porque o Docker apaga os pesos.",
        ],
        0,
        "O descompasso entre a dinâmica idealizada e a pilha protocolar completa causa o chamado gap de transferência.",
      ),
    ],
  }),
];
