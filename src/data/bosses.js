export const BOSSES = [
  {
    id: "boss-1",
    order: 1,
    name: "O Guardião das Redes Móveis",
    subtitle: "Chefe do Módulo 1 — Fundamentos 5G/6G e Camadas PHY/MAC",
    campaignId: "c1",
    week: 3,
    unlockAfterWeek: 3,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Demonstrar compreensão sólida da arquitetura 5G NR (SA/NSA), pilha 3GPP (PHY/MAC/RLC/PDCP/RRC), PRBs, SINR, CQI, MCS e Functional Splits.",
    approvalCriteria: [
      "Atingir >= 75% (3 de 4 questões) no desafio teórico-prático.",
      "Confirmar entrega do resumo da pilha 5G, calculadora TS 38.306 e tabela de Functional Splits.",
      "Registrar explicação resumida sobre a cadeia física SINR -> CQI -> MCS -> PRBs.",
    ],
    practicalChecklist: [
      { id: "c1", label: "Resumo técnico ilustrado da pilha protocolar 5G NR (Semana 1) finalizado" },
      { id: "c2", label: "Calculadora de capacidade 5G NR (TS 38.306) funcionando em Python (Semana 2)" },
      { id: "c3", label: "Tabela comparativa Split 8 vs Split 7.2x vs Split 2 e Docker testado (Semana 3)" },
    ],
    questions: [
      {
        id: "b1-q1",
        topicTag: "Pilha 3GPP",
        prompt:
          "Durante uma transmissão downlink 5G NR, qual ordem de encapsulamento de plano de usuário é percorrida antes de chegar ao canal físico?",
        options: [
          "PHY -> MAC -> RLC -> PDCP -> SDAP",
          "SDAP -> PDCP -> RLC -> MAC -> PHY",
          "RRC -> MAC -> PDCP -> UPF -> PHY",
          "PDCP -> SDAP -> MAC -> RLC -> PHY",
        ],
        correctIndex: 1,
        explanation:
          "Os pacotes descem de SDAP (mapeamento QoS flow/DRB) para PDCP, RLC, MAC e finalmente modulação/grade OFDM na PHY.",
      },
      {
        id: "b1-q2",
        topicTag: "OFDM & PRBs",
        prompt:
          "Por que reduzir o espaçamento de subportadoras de 30 kHz para 15 kHz dobra a duração do slot em 5G NR?",
        options: [
          "Porque a duração de símbolo OFDM é inversamente proporcional ao espaçamento entre subportadoras (T_u = 1 / Delta_f).",
          "Porque 15 kHz usa 28 símbolos por slot em vez de 14.",
          "Porque cada PRB passa a ter 24 subportadoras.",
          "Porque a banda dobra automaticamente.",
        ],
        correctIndex: 0,
        explanation:
          "Subportadoras mais estreitas exigem símbolos mais longos no tempo para preservar ortogonalidade.",
      },
      {
        id: "b1-q3",
        topicTag: "SINR/CQI/MCS",
        prompt:
          "Um UE reporta queda de CQI de 13 para 5 mantendo demanda constante de 20 Mbps. Qual é o efeito imediato na célula?",
        options: [
          "A gNB reduz o índice MCS e precisa alocar substancialmente mais PRBs ao UE, aumentando a ocupação da célula.",
          "A gNB sobe a modulação para 256QAM para compensar.",
          "O UE passa a consumir zero PRBs.",
          "O core 5GC muda o endereço IP do UE.",
        ],
        correctIndex: 0,
        explanation:
          "CQI menor força MCS mais conservador (menos bits por elemento de recurso), exigindo mais PRBs para manter a mesma taxa.",
      },
      {
        id: "b1-q4",
        topicTag: "Functional Splits",
        prompt:
          "Qual é a razão central da escolha do Split 7.2x pela O-RAN Alliance para a interface Open Fronthaul entre O-DU e O-RU?",
        options: [
          "Mantém processamento de radiofrequência e Low-PHY (FFT/CP) na O-RU, reduzindo banda de fronthaul frente ao Split 8 e mantendo MAC/High-PHY centralizáveis na O-DU.",
          "Move o escalonador MAC para dentro de cada antena analógica.",
          "Substitui fibras ópticas por comunicação via satélite.",
          "Elimina a separação entre O-CU e O-DU.",
        ],
        correctIndex: 0,
        explanation:
          "O Split 7.2x equilibra simplicidade de hardware na O-RU, redução drástica da vazão no fronthaul (eCPRI) e centralização de MAC/High-PHY na O-DU.",
      },
    ],
    recoveryTemplates: {
      "Pilha 3GPP": "Revisão direcionada: desenhar sem consulta o papel de SDAP, PDCP, RLC, MAC e PHY e conferir contra Cap. 6 de Dahlman.",
      "OFDM & PRBs": "Exercício de recuperação: recalcular manualmente duração de slot e número de PRBs para mu = 0, 1 e 2.",
      "SINR/CQI/MCS": "Exercício de recuperação: executar `calc_5g_throughput.py` variando MCS de QPSK a 256QAM e registrar quantos PRBs são necessários para 50 Mbps.",
      "Functional Splits": "Revisão direcionada: comparar taxas de fronthaul de Split 8 vs Split 7.2x nas Seções I–II de Polese et al. (2023).",
    },
  },
  {
    id: "boss-2",
    order: 2,
    name: "O Arquiteto O-RAN",
    subtitle: "Chefe do Módulo 2 — Anatomia O-RAN, Interfaces e RICs",
    campaignId: "c2",
    week: 9,
    unlockAfterWeek: 9,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Explicar a arquitetura O-RAN completa, distinguir E2, A1, O1 e O2, separar E2AP de E2SM-KPM/RC e diferenciar Near-RT RIC de Non-RT RIC.",
    approvalCriteria: [
      "Atingir >= 75% (3 de 4 questões) no desafio arquitetural.",
      "Confirmar diagrama O-RAN, tabela KPM/RC e relatório do fluxo WG2 AI/ML.",
      "Registrar justificativa técnica de fronteira entre rApp, xApp e escalonador MAC.",
    ],
    practicalChecklist: [
      { id: "c1", label: "Diagrama arquitetural O-RAN completo com escalas de tempo anotadas (Semana 7)" },
      { id: "c2", label: "Tabela de mapeamento E2SM-KPM e E2SM-RC por caso de uso (Semana 8)" },
      { id: "c3", label: "Relatório do Near-RT RIC (RMR/SDL) e ciclo WG2.AIML (Semana 9)" },
    ],
    questions: [
      {
        id: "b2-q1",
        topicTag: "Escalas de Controle",
        prompt:
          "Qual mapeamento respeita rigorosamente os laços de controle padronizados pela O-RAN Alliance?",
        options: [
          "O-DU (< 10 ms: HARQ/TTI scheduling) | Near-RT RIC (10 ms–1 s: xApps via E2) | Non-RT RIC (> 1 s: rApps via O1/A1).",
          "Non-RT RIC (< 1 ms via E2) | Near-RT RIC (> 10 min via O2) | O-RU (treinamento DRL).",
          "xApps controlam bits na camada física a cada 0,1 ms via A1.",
          "rApps substituem o protocolo SCTP na O-DU.",
        ],
        correctIndex: 0,
        explanation:
          "Cada camada de controle respeita latências físicas de interface: sub-10 ms na O-DU, 10 ms–1 s no Near-RT RIC e > 1 s no Non-RT RIC.",
      },
      {
        id: "b2-q2",
        topicTag: "E2AP vs E2SM",
        prompt:
          "Ao depurar mensagens E2 entre uma gNB e o Near-RT RIC, qual é o papel específico de `E2SM-KPM` em contraste com `E2AP`?",
        options: [
          "E2AP define o envelope de sinalização (Subscription/Indication/Control); E2SM-KPM define o modelo de métricas de desempenho reportadas dentro da indicação.",
          "E2SM-KPM transporta pacotes SCTP e E2AP calcula médias móveis.",
          "E2SM-KPM envia comandos de Handover e E2AP gerencia containers Docker.",
          "Ambos atuam apenas na interface O2.",
        ],
        correctIndex: 0,
        explanation:
          "E2AP é o protocolo genérico de transporte da interface E2; E2SM-KPM define quais KPIs e granularidades (célula/UE/slice) viajam no payload.",
      },
      {
        id: "b2-q3",
        topicTag: "Interfaces A1/O1/O2",
        prompt:
          "Uma rApp precisa coletar históricos de desempenho de 24h de dezenas de células, treinar um preditor e enviar metas de prioridade ao Near-RT RIC. Quais interfaces usa respectivamente?",
        options: [
          "Coleta via O1 e envio de política/enriquecimento via A1.",
          "Coleta via E2 e envio via O2.",
          "Coleta via Split 7.2x e envio via HARQ.",
          "Coleta via DNS e envio via SMTP.",
        ],
        correctIndex: 0,
        explanation:
          "O1 coleta dados históricos e FCAPS para o SMO/Non-RT RIC; A1 entrega políticas declarativas e enriquecimento ao Near-RT RIC.",
      },
      {
        id: "b2-q4",
        topicTag: "Arquitetura Interna RIC",
        prompt:
          "Qual dupla de componentes internos do Near-RT RIC O-RAN SC permite, respectivamente, rotear mensagens entre containers e compartilhar estado recente da RAN em memória?",
        options: [
          "RMR (roteamento) e SDL sobre Redis (estado compartilhado).",
          "Matplotlib e Scikit-learn.",
          "Nginx e PostgreSQL.",
          "Wireshark e CPRI.",
        ],
        correctIndex: 0,
        explanation:
          "RMR roteia mensagens de baixa latência entre xApps/plataforma e SDL persiste/compartilha estado da RAN via Redis.",
      },
    ],
    recoveryTemplates: {
      "Escalas de Controle": "Revisão direcionada: reclassificar 10 funções de rádio entre O-DU, Near-RT RIC e Non-RT RIC pela latência de laço.",
      "E2AP vs E2SM": "Exercício de recuperação: revisar Seção IV de Polese et al. (2023) separando mensagens E2AP de payloads KPM e RC.",
      "Interfaces A1/O1/O2": "Revisão direcionada: desenhar o fluxo de dados O1 -> rApp -> A1 -> xApp -> E2 -> O-DU.",
      "Arquitetura Interna RIC": "Exercício de recuperação: inspecionar README e handlers RMR/SDL em `o-ran-sc/ric-plt-xapp-frame-py`.",
    },
  },
  {
    id: "boss-3",
    order: 3,
    name: "O Mestre dos Algoritmos",
    subtitle: "Chefe da Campanha II — ML Clássico & Projeto 1 (rApp Preditiva)",
    campaignId: "c2",
    week: 12,
    unlockAfterWeek: 12,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Desenvolver, validar sem vazamento temporal e comparar modelos de ML (Ridge, Random Forest, XGBoost e detector de anomalias) no Projeto 1.",
    approvalCriteria: [
      "Atingir >= 75% (3 de 4 questões) no desafio de ML metodológico.",
      "Concluir o Projeto 1 superando baseline estatística com `TimeSeriesSplit`.",
      "Informar métricas obtidas (RMSE/MAE/F1) e link/resumo do repositório do Projeto 1.",
    ],
    practicalChecklist: [
      { id: "c1", label: "Pipeline temporal sem data leakage (`TimeSeriesSplit` + scalers no treino)" },
      { id: "c2", label: "Comparação justa XGBoost/Random Forest vs Média Móvel/ARIMA (>= 20% redução de erro)" },
      { id: "c3", label: "Detector de anomalias avaliado (F1/PR-AUC) + saída JSON simulando interface A1" },
    ],
    questions: [
      {
        id: "b3-q1",
        topicTag: "Data Leakage Temporal",
        prompt:
          "Um colega aplicou `KFold(n_splits=5, shuffle=True)` e `StandardScaler().fit(X_todo)` em uma série temporal horária de carga de células, reportando R² = 0,98. O que está errado?",
        options: [
          "Nada; embaralhar melhora a generalização de séries temporais.",
          "Há duplo data leakage: normalização global vaza estatísticas futuras e KFold embaralhado permite prever t usando t-1 e t+1 no treino.",
          "StandardScaler não pode ser usado com Random Forest.",
          "Faltou aumentar `n_splits` para 50.",
        ],
        correctIndex: 1,
        explanation:
          "Séries temporais exigem divisão cronológica (`TimeSeriesSplit`) e ajuste de pré-processadores exclusivamente no split de treino.",
      },
      {
        id: "b3-q2",
        topicTag: "Seleção de Modelo",
        prompt:
          "Para prever demanda de PRBs por célula na escala de 15–60 minutos em uma rApp com dados tabulares de KPIs, por que XGBoost costuma ser primeira escolha antes de redes profundas?",
        options: [
          "Costuma atingir altíssima acurácia em dados tabulares heterogêneos com treino rápido, menor necessidade de dados e fácil interpretabilidade (Feature Importance).",
          "Porque XGBoost prevê automaticamente o futuro sem features.",
          "Porque redes neurais não aceitam dados tabulares.",
          "Porque XGBoost substitui o protocolo E2.",
        ],
        correctIndex: 0,
        explanation:
          "Em dados tabulares de médio porte, ensembles de árvores (XGBoost/LightGBM) são fortes baselines rápidas e interpretáveis.",
      },
      {
        id: "b3-q3",
        topicTag: "Classes Desbalanceadas",
        prompt:
          "Em um dataset de anomalias de KPI onde 98,5% das janelas são normais e 1,5% são falhas de interferência, um classificador trivial que sempre prevê 'normal' atinge 98,5% de acurácia. Qual métrica revela imediatamente essa falha?",
        options: [
          "Recall e F1-Score da classe anômala (que serão 0).",
          "Apenas acurácia ponderada.",
          "Tempo de treinamento.",
          "Número de colunas do CSV.",
        ],
        correctIndex: 0,
        explanation:
          "Precision, Recall, F1 e PR-AUC sobre a classe minoritária revelam que o modelo trivial não detecta nenhuma anomalia real.",
      },
      {
        id: "b3-q4",
        topicTag: "Arquitetura rApp",
        prompt:
          "No contexto do Projeto 1, como a saída preditiva da rApp se traduz para o ecossistema O-RAN real?",
        options: [
          "Em políticas JSON declarativas enviadas via interface A1 para ajustar limiares ou reservas no Near-RT RIC.",
          "Em comandos HARQ enviados diretamente ao UE a cada 0,5 ms.",
          "Em alteração do kernel do roteador doméstico.",
          "Em remoção dos registros do Redis.",
        ],
        correctIndex: 0,
        explanation:
          "A rApp agrega inteligência de médio/longo prazo via O1 e influencia o controle Near-RT enviando políticas A1.",
      },
    ],
    recoveryTemplates: {
      "Data Leakage Temporal": "Exercício de recuperação: revisar Cap. 2 de Géron e rodar o experimento comparando `KFold` vs `TimeSeriesSplit`.",
      "Seleção de Modelo": "Exercício de recuperação: comparar tempo de inferência e RMSE entre Ridge, Random Forest e XGBoost na Semana 10.",
      "Classes Desbalanceadas": "Revisão direcionada: estudar matriz de confusão, Precision-Recall e F1 no Cap. 3 de Géron.",
      "Arquitetura rApp": "Revisão direcionada: revisar o contrato JSON A1 criado na Semana 11/12.",
    },
  },
  {
    id: "boss-4",
    order: 4,
    name: "O Dragão dos MDPs",
    subtitle: "Chefe da Campanha III — DRL, Network Slicing & Projeto 2",
    campaignId: "c3",
    week: 18,
    unlockAfterWeek: 18,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Formular um problema de controle O-RAN como MDP fisicamente consistente, treinar PPO/SAC em Gymnasium, validar contra baselines com CCDF e exportar para ONNX.",
    approvalCriteria: [
      "Atingir >= 75% (3 de 4 questões) no desafio de formulação MDP & DRL.",
      "Concluir o Projeto 2 com violação URLLC < 1% e superioridade frente às baselines.",
      "Confirmar exportação ONNX e análise de cauda (99º percentil) registrada.",
    ],
    practicalChecklist: [
      { id: "c1", label: "Ambiente `OranSlicingEnv(gym.Env)` aprovado pelo `check_env()` e formulação MDP formal" },
      { id: "c2", label: "Agentes PPO/SAC avaliados em seeds inéditas vs Baselines (Estática e Queue-Aware)" },
      { id: "c3", label: "Gráfico CCDF (p99 URLLC < 1%) gerado e política exportada para ONNX (< 5 ms)" },
    ],
    questions: [
      {
        id: "b4-q1",
        topicTag: "Formulação MDP",
        prompt:
          "Ao projetar um agente DRL para alocar PRBs entre slices eMBB e URLLC, você nota que o agente maximiza a recompensa zerando os PRBs de um slice congestionado para focar só em eMBB. Qual diagnóstico e correção estão corretos?",
        options: [
          "É reward hacking por subpenalização de violação de SLA; deve-se incluir penalidade proporcional/exponencial às violações de fila/latência URLLC (ou restrição Lagrangiana).",
          "É falta de camadas na LSTM; basta colocar 20 camadas ocultas.",
          "Deve-se zerar o fator de desconto gamma.",
          "Basta reduzir o batch size para 1.",
        ],
        correctIndex: 0,
        explanation:
          "Quando a recompensa remunera vazão sem penalizar proporcionalmente violações de SLA, a política explora o atalho ignorando o slice crítico.",
      },
      {
        id: "b4-q2",
        topicTag: "Escolha de Algoritmo DRL",
        prompt:
          "Por que PPO e SAC são amplamente adotados no Projeto 2 (partição contínua de PRBs entre 3 slices) em vez de Q-Learning tabular?",
        options: [
          "Porque estados contínuos (CQI, tamanhos de fila) e ações contínuas no simplex de PRBs tornam tabelas Q inviáveis.",
          "Porque Q-Learning tabular exige 10 GPUs.",
          "Porque PPO não precisa de função de recompensa.",
          "Porque SAC só aceita ações binárias.",
        ],
        correctIndex: 0,
        explanation:
          "Aproximação neural contínua (Actor-Critic) lida naturalmente com vetores de estado de rádio e ações contínuas multi-slice.",
      },
      {
        id: "b4-q3",
        topicTag: "Conflitos e O-RAN",
        prompt:
          "Uma xApp de Slicing URLLC aumenta reserva de PRBs enquanto uma xApp de Energy Saving tenta desligar portadoras na mesma O-DU. Como a literatura O-RAN classifica esse problema?",
        options: [
          "Conflito entre xApps (indireto/implícito sobre o mesmo recurso/KPI), exigindo mecanismo de mitigação/coordenação no Near-RT RIC.",
          "Erro de formato CSV no Pandas.",
          "Overfitting temporal de Random Forest.",
          "Falha de protocolo DNS.",
        ],
        correctIndex: 0,
        explanation:
          "Conforme Adamczyk & Kliks (2023), decisões concorrentes que afetam o mesmo pool de recursos ou KPIs acoplados exigem Conflict Mitigation.",
      },
      {
        id: "b4-q4",
        topicTag: "Avaliação Científica",
        prompt:
          "Qual resultado comprova de fato que o agente PPO do Projeto 2 atende aos requisitos URLLC sem sacrificar eMBB?",
        options: [
          "99º percentil de latência URLLC (CCDF em 10^-2) abaixo do limiar de SLA (< 1% de violação) junto com vazão agregada eMBB superior às baselines em múltiplas seeds.",
          "Apenas o log de `ep_rew_mean` na semente de treino.",
          "Latência média baixa mesmo com 5% dos pacotes atrasados em 200 ms.",
          "Apenas tempo de compilação rápido.",
        ],
        correctIndex: 0,
        explanation:
          "URLLC é governado por cauda (99º+ percentil), não pela média; ganhos devem ser comprovados em múltiplas sementes contra baselines reais.",
      },
    ],
    recoveryTemplates: {
      "Formulação MDP": "Exercício de recuperação: testar 2 ajustes de penalidade de SLA na recompensa do `OranSlicingEnv` e validar ausência de starvation.",
      "Escolha de Algoritmo DRL": "Revisão direcionada: revisar Caps. 3 e 13 de Sutton & Barto e comparar espaços de ação de DQN vs PPO/SAC.",
      "Conflitos e O-RAN": "Leitura de recuperação: revisar a taxonomia de conflitos diretos/indiretos/implícitos em Adamczyk & Kliks (2023).",
      "Avaliação Científica": "Exercício de recuperação: gerar novo gráfico CCDF separando explicitamente seeds inéditas de teste.",
    },
  },
  {
    id: "boss-5",
    order: 5,
    name: "O Engenheiro do RIC",
    subtitle: "Chefe do Módulo 7 — xApps, rApps/A1, ONNX & C++ de Apoio NS-3",
    campaignId: "c4",
    week: 21,
    unlockAfterWeek: 21,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Construir xApp containerizada com inferência ONNX < 5 ms, integrar rApp via política JSON A1 e rodar cenário 5G multi-célula no NS-3 usando C++ pragmático.",
    approvalCriteria: [
      "Atingir >= 75% (3 de 4 questões) no desafio de engenharia de xApps/rApps/NS-3.",
      "Confirmar xApp containerizada (< 5 ms), rApp REST->A1 integrada e cenário NS-3 multi-célula compilado.",
      "Registrar evidência de execução dos containers e logs do cenário NS-3.",
    ],
    practicalChecklist: [
      { id: "c1", label: "xApp Docker com `ricxappframe` + ONNX Runtime executando abaixo de 5 ms (Semana 19)" },
      { id: "c2", label: "rApp FastAPI/Flask publicando políticas A1 consumidas pela xApp em runtime (Semana 20)" },
      { id: "c3", label: "Cenário 5G multi-célula no NS-3 (3 gNBs, 15 UEs) compilado em ambiente compatível (Semana 21)" },
    ],
    questions: [
      {
        id: "b5-q1",
        topicTag: "Engenharia xApp",
        prompt:
          "Durante testes de latência na sua xApp Python, o p99 subiu de 2 ms para 85 ms sempre que chegava uma rajada de indicações. Qual erro clássico costuma causar esse pico?",
        options: [
          "Recriar sessão ONNX ou abrir novas conexões Redis/arquivos a cada callback RMR em vez de reutilizar conexões e sessão pré-carregadas.",
          "Usar variável `float32` no NumPy.",
          "Definir `batch_first=True` no treino.",
          "Usar Docker Compose.",
        ],
        correctIndex: 0,
        explanation:
          "Inicializações pesadas ou I/O síncrono por mensagem degradam drasticamente a latência de cauda no loop Near-RT.",
      },
      {
        id: "b5-q2",
        topicTag: "Integração rApp-xApp",
        prompt:
          "Em um sistema hierárquico completo, qual informação deve trafegar da rApp para a xApp pela interface A1?",
        options: [
          "Políticas declarativas (metas de SLA, razão mínima/máxima de PRBs, restrições) validadas por schema JSON.",
          "Cada amostra I/Q bruta da antena a cada microsegundo.",
          "Código-fonte C++ do NS-3 para recompilação a cada segundo.",
          "Senhas de root em texto claro.",
        ],
        correctIndex: 0,
        explanation:
          "A interface A1 transfere intenções/políticas e informações de enriquecimento em escala > 1 s.",
      },
      {
        id: "b5-q3",
        topicTag: "C++ de Apoio no NS-3",
        prompt:
          "Ao adaptar um cenário C++ no NS-3, você encontra `Ptr<Node> gnb = CreateObject<Node>();` e `CommandLine cmd`. Qual compreensão pragmática está correta?",
        options: [
          "`Ptr<T>` é o ponteiro inteligente gerenciado por contagem de referências do NS-3, e `CommandLine` permite variar parâmetros (UEs/seeds) sem recompilar.",
          "Significa que é obrigatório escrever todas as redes neurais em C++ puro.",
          "`Ptr<Node>` aloca memória diretamente na GPU CUDA.",
          "`CommandLine` envia mensagens E2SM-RC via rede.",
        ],
        correctIndex: 0,
        explanation:
          "Basta dominar esse ferramental pragmático (`Ptr<T>`, `CommandLine`, `Trace Sources`) para adaptar experimentos no NS-3 sem precisar ser especialista em C++ avançado.",
      },
      {
        id: "b5-q4",
        topicTag: "Base de Simulação",
        prompt:
          "Por que verificar antes da Fase 4 final a diferença entre `ns-o-ran-ns3-mmwave` e `5G-LENA` (`cttc-lena/nr`)?",
        options: [
          "Porque a implementação E2 oficial do `ns-O-RAN` acopla-se ao fork `ns-3-mmwave`, enquanto `5G-LENA` possui outra estrutura de classes/schedulers.",
          "Porque `5G-LENA` não usa eventos discretos.",
          "Porque `ns-o-ran-ns3-mmwave` roda em JavaScript.",
          "Porque ambos exigem Windows XP.",
        ],
        correctIndex: 0,
        explanation:
          "Alinhar desde cedo o módulo simulador escolhido evita retrabalho incompatível na integração E2.",
      },
    ],
    recoveryTemplates: {
      "Engenharia xApp": "Exercício de recuperação: revisar o ciclo de vida da `InferenceSession` ONNX e medir p50/p99 de 1.000 mensagens na xApp.",
      "Integração rApp-xApp": "Exercício de recuperação: validar envio de política JSON via FastAPI e confirmação nos logs da xApp.",
      "C++ de Apoio no NS-3": "Revisão direcionada: revisar script C++ da Semana 21 identificando `Ptr<T>`, `CommandLine` e `RngRun`.",
      "Base de Simulação": "Revisão direcionada: comparar READMEs de `wineslab/ns-o-ran-ns3-mmwave` e `cttc-lena/nr`.",
    },
  },
  {
    id: "boss-6",
    order: 6,
    name: "O Pesquisador Open RAN",
    subtitle: "Boss Final — Co-simulação ns-O-RAN, Campanha Monte Carlo & Rigor IEEE",
    campaignId: "c4",
    week: 24,
    unlockAfterWeek: 24,
    requiredMainRatio: 0.75,
    xpCategory: "boss",
    objective:
      "Fechar o laço real entre NS-3 (ns-O-RAN) e xApp no Near-RT RIC, executar campanha reproduzível com 15+ sementes contra baseline 3GPP e produzir análise científica IEEE.",
    approvalCriteria: [
      "Atingir >= 80% (4 de 5 questões) no desafio final de rigor científico IEEE.",
      "Concluir o Projeto 3 com campanha multi-semente automatizada e gráficos (IC 95% + CCDF).",
      "Registrar link/resumo do repositório reproduzível e linha de pesquisa escolhida para o mestrado.",
    ],
    practicalChecklist: [
      { id: "c1", label: "Co-simulação `ns-O-RAN` <-> Near-RT RIC <-> xApp operando em laço fechado sob carga (15/30/45 UEs)" },
      { id: "c2", label: "Campanha automatizada com >= 15 sementes independentes comparada à baseline 3GPP padrão" },
      { id: "c3", label: "Gráficos IEEE (CCDF de cauda, 5º percentil, IC 95%, latência xApp) + rascunho metodológico publicados" },
    ],
    questions: [
      {
        id: "b6-q1",
        topicTag: "Arquitetura ns-O-RAN",
        prompt:
          "Na co-simulação `ns-O-RAN` em laço fechado, qual é o fluxo exato de sinalização entre o simulador e sua xApp?",
        options: [
          "NS-3 (`e2sim`) envia `RIC Indication` (E2SM-KPM) via SCTP -> E2Term & RMR -> xApp (lê SDL/infere ONNX) -> envia `RIC Control Request` (E2SM-RC) de volta ao NS-3.",
          "NS-3 exporta CSV no final da simulação e a xApp lê no dia seguinte.",
          "A xApp altera o arquivo `.cc` do NS-3 durante a execução.",
          "O tráfego dos UEs atravessa o servidor FastAPI via HTTP.",
        ],
        correctIndex: 0,
        explanation:
          "O `ns-O-RAN` emula nós E2 reais conversando via SCTP/ASN.1 (KPM e RC) com o Near-RT RIC durante a simulação.",
      },
      {
        id: "b6-q2",
        topicTag: "Rigor Estatístico IEEE",
        prompt:
          "Para sustentar a afirmação 'Nossa xApp supera o padrão 3GPP A3-RSRP / Proportional Fair' em um artigo IEEE, o que é obrigatório na avaliação?",
        options: [
          "Múltiplas sementes independentes (15–30+), intervalos de confiança de 95%, métricas de cauda (5º percentil / CCDF 99º percentil) e reporte de latência computacional da xApp.",
          "Apenas uma execução bem-sucedida em cenário com 2 UEs parados.",
          "Comparar apenas contra alocação aleatória sem citar hiperparâmetros.",
          "Omitir os casos de sobrecarga onde a diferença diminui.",
        ],
        correctIndex: 0,
        explanation:
          "Revisores IEEE auditam validade estatística (seeds + IC 95%), comportamento de cauda/borda e viabilidade temporal da xApp.",
      },
      {
        id: "b6-q3",
        topicTag: "Offline RL & Sim-to-Real",
        prompt:
          "Qual estratégia mitiga o custo computacional de treinar políticas DRL quando o passo de simulação NS-3 + E2 é lento?",
        options: [
          "Coletar datasets de interação no simulador e treinar offline (Offline RL / CQL, como em Lacava et al., 2024) ou pré-treinar e refinar antes do deploy online.",
          "Treinar com apenas 5 passos de simulação sem validação.",
          "Remover a camada MAC e PHY do NS-3.",
          "Fixar todas as ações em zero.",
        ],
        correctIndex: 0,
        explanation:
          "Coleta estruturada de traces + Offline RL evita gargalos de velocidade da simulação de eventos discretos durante a otimização neural.",
      },
      {
        id: "b6-q4",
        topicTag: "Escalabilidade & Profiling",
        prompt:
          "Ao escalar o cenário de 15 para 45 UEs, você observa aumento da latência do loop da xApp. Qual análise completa melhor o resultado para publicação?",
        options: [
          "Plotar distribuição (média e p99) do tempo de ciclo da xApp em função do número de UEs, provando que permanece dentro da janela E2 (>= 10 ms).",
          "Esconder os resultados de 45 UEs.",
          "Dizer que o tempo é zero sem medir.",
          "Trocar os eixos do gráfico.",
        ],
        correctIndex: 0,
        explanation:
          "Reportar escalabilidade computacional transparente comprova maturidade experimental e limites operacionais reais.",
      },
      {
        id: "b6-q5",
        topicTag: "Reprodutibilidade",
        prompt:
          "O que transforma o Projeto 3 de um código local em um artefato científico pronto para pesquisa de mestrado e publicação IEEE?",
        options: [
          "Repositório com ambientes containerizados/fixados, seeds explícitas, script único de reexecução da campanha e geração automatizada das figuras a partir dos logs.",
          "Apenas prints de tela colados em um documento de texto.",
          "Mudar métricas manualmente na planilha depois da execução.",
          "Dependência de arquivos locais não versionados.",
        ],
        correctIndex: 0,
        explanation:
          "Automação de ponta a ponta (execução -> logs -> figuras) com dependências travadas é o padrão-ouro de reprodutibilidade.",
      },
    ],
    recoveryTemplates: {
      "Arquitetura ns-O-RAN": "Exercício de recuperação: revisar logs de E2 Setup, Indication e Control no ambiente `ns-O-RAN`.",
      "Rigor Estatístico IEEE": "Exercício de recuperação: rodar o script de processamento estatístico gerando ICs de 95% e CCDF para todas as 15+ seeds.",
      "Offline RL & Sim-to-Real": "Leitura de recuperação: revisar Seção IV–V de Lacava et al. (IEEE TMC 2024).",
      "Escalabilidade & Profiling": "Exercício de recuperação: medir tempo p50/p99 por mensagem na xApp para 15, 30 e 45 UEs.",
      "Reprodutibilidade": "Checklist de recuperação: executar `reproduce` em diretório limpo e validar geração automática das figuras.",
    },
  },
];
