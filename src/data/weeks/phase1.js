import { createMission, createQuestion } from "./helpers.js";

export const PHASE1_WEEKS = [
  {
    week: 1,
    campaignId: "c1",
    moduleId: "m1",
    title: "Arquitetura 4G/5G e Pilha Protocolar 3GPP",
    estimatedHours: 13,
    deliverable: "Resumo técnico ilustrado (2 páginas) da pilha protocolar 5G + ambiente Python/Wireshark configurado.",
    masteryCriterion: "Explicar sem consulta a diferença de responsabilidade entre MAC, RLC e PDCP.",
  },
  {
    week: 2,
    campaignId: "c1",
    moduleId: "m1",
    title: "Camada Física 5G NR, Recursos de Rádio e Evolução 6G",
    estimatedHours: 14,
    deliverable: "Calculadora de capacidade 5G NR (TS 38.306) em Python versionada no GitHub.",
    masteryCriterion: "Relacionar diretamente queda de SINR -> queda de CQI -> redução de MCS -> aumento de PRBs.",
  },
  {
    week: 3,
    campaignId: "c1",
    moduleId: "m1",
    title: "Virtualização, SDN, NFV e Cloud RAN",
    estimatedHours: 14,
    deliverable: "Tabela comparativa técnica dos Functional Splits (Split 8 vs 7.2x vs 2) e ambiente Docker funcional.",
    masteryCriterion: "Justificar tecnicamente por que o Split 7.2x foi adotado pela O-RAN Alliance.",
  },
  {
    week: 4,
    campaignId: "c1",
    moduleId: "m3",
    title: "Álgebra Linear e Cálculo Instrumental para IA",
    estimatedHours: 13,
    deliverable: "Notebook Jupyter com implementação de Gradiente Descendente do zero em NumPy vetorizado.",
    masteryCriterion: "Entender dimensões de tensores (shape) e evitar erros de broadcasting em NumPy.",
  },
  {
    week: 5,
    campaignId: "c1",
    moduleId: "m3",
    title: "Probabilidade, Estatística e Otimização Aplicada",
    estimatedHours: 14,
    deliverable: "Notebook com simulador estocástico de canal Rayleigh + Poisson e gráficos CCDF padronizados.",
    masteryCriterion: "Interpretar corretamente o percentil 99 (10^-2 na CCDF) de uma distribuição de latência.",
  },
  {
    week: 6,
    campaignId: "c1",
    moduleId: "m3",
    title: "Ecossistema Python Científico (Pandas, Matplotlib, Scikit-learn)",
    estimatedHours: 14,
    deliverable: "Pipeline de pré-processamento temporal de KPIs celulares limpo, documentado e livre de leakage.",
    masteryCriterion: "Transformar logs brutos CSV em matrizes de atributos prontas para algoritmos de ML.",
  },
];

export const PHASE1_MISSIONS = [
  // Semana 1
  createMission({
    id: "w01-m1",
    week: 1,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m1",
    title: "Evolução 4G LTE -> 5G NR (SA/NSA) e CUPS",
    description:
      "Compreender a transição do núcleo EPC para o 5GC, modos Standalone vs Non-Standalone e separação Control/User Plane.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Distinguir arquiteturas NSA (EN-DC) e SA, identificar funções AMF/SMF/UPF no 5GC e entender a motivação de CUPS.",
    theoryContent: [
      "4G LTE + EPC vs 5G NR + 5GC (arquitetura baseada em serviços).",
      "Opções de implantação: Non-Standalone (NSA / EN-DC) vs Standalone (SA).",
      "Control and User Plane Separation (CUPS) e caminho do pacote IP até a gNB.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Capítulos 1 e 2 — Visão geral 5G NR e arquitetura de rede" },
    ],
    practicalActivity:
      "Preparar seu ambiente Python 3 (venv/conda) e repositório Git inicial para os scripts e resumos da jornada.",
    exercise:
      "Desenhar o diagrama de fluxo de dados desde a chegada de um pacote IP no UPF até a gNB.",
    completionCriterion:
      "Diagrama finalizado e resposta correta às questões de verificação de arquitetura 4G/5G.",
    estimatedMinutes: 150,
    skillIds: ["net-fundamentals", "lte-arch", "git"],
    prereqMissionIds: [],
    quiz: [
      createQuestion(
        "w01-m1-q1",
        "Na arquitetura 5G Standalone (SA) com CUPS, qual função do núcleo (5GC) encaminha os pacotes de plano de usuário até a gNB?",
        ["AMF", "UPF", "SMF", "AUSF"],
        1,
        "O UPF (User Plane Function) concentra o roteamento e encaminhamento do plano de usuário entre a rede de dados externa e a RAN.",
      ),
      createQuestion(
        "w01-m1-q2",
        "Qual é a principal característica do modo 5G Non-Standalone (NSA / EN-DC)?",
        [
          "Dispensa totalmente estações base LTE.",
          "Usa o plano de controle ancorado em eNB LTE e núcleo EPC.",
          "Opera apenas em bandas sub-THz do 6G.",
          "Substitui o protocolo RRC por HTTP/2.",
        ],
        1,
        "Em NSA (Option 3x), o eNB LTE ancora a sinalização RRC/EPC enquanto a gNB adiciona capacidade de rádio 5G NR.",
      ),
    ],
  }),
  createMission({
    id: "w01-m2",
    week: 1,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m1",
    title: "Pilha Protocolar 3GPP: RRC, PDCP, RLC, MAC e PHY",
    description:
      "Mapear as responsabilidades exatas de cada camada da interface aérea 3GPP entre gNB e UE.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Diferenciar as funções de RRC (medições/handover), PDCP (cifragem/cabeçalho), RLC (ARQ/segmentação) e MAC (scheduling/HARQ).",
    theoryContent: [
      "Plano de controle (RRC) vs Plano de usuário (SDAP, PDCP, RLC, MAC, PHY).",
      "HARQ rápido na camada MAC vs ARQ e reordenação/segmentação na RLC.",
      "Medições RRC (RSRP, RSRQ) e disparo de Handover.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Capítulo 6 — Arquitetura de protocolo de rádio 5G NR" },
    ],
    practicalActivity:
      "Elaborar um resumo técnico ilustrado (2 páginas) detalhando a pilha protocolar completa e os cabeçalhos adicionados em cada camada.",
    exercise:
      "Listar passo a passo como um pacote IP é encapsulado da camada SDAP até os canais físicos da PHY.",
    completionCriterion:
      "Resumo ilustrado concluído e capacidade de distinguir MAC, RLC e PDCP sem consulta.",
    estimatedMinutes: 180,
    skillIds: ["fiveg-nr", "phy-mac", "handover"],
    prereqMissionIds: ["w01-m1"],
    quiz: [
      createQuestion(
        "w01-m2-q1",
        "Qual camada realiza o escalonamento dinâmico de recursos (scheduling), multiplexação de canais lógicos e retransmissões rápidas HARQ?",
        ["PDCP", "RLC", "MAC", "RRC"],
        2,
        "A camada MAC executa o escalonamento por TTI/slot, lê o Buffer Status Report (BSR) e controla o HARQ.",
      ),
      createQuestion(
        "w01-m2-q2",
        "Qual camada é responsável por cifragem, proteção de integridade e compressão de cabeçalho ROHC no plano de usuário?",
        ["PDCP", "PHY", "RLC", "MAC"],
        0,
        "O PDCP trata cifragem, proteção de integridade, ROHC e numeração de sequência antes de entregar à RLC.",
      ),
    ],
  }),
  createMission({
    id: "w01-m3",
    week: 1,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m1",
    title: "Inspeção de Sinalização 5G (NGAP/RRC) no Wireshark",
    description:
      "Instalar e usar o Wireshark para inspecionar capturas PCAP públicas de sinalização 5G e observar mensagens reais de controle.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Associar conceitos teóricos da pilha 3GPP a pacotes reais capturados em fluxos NGAP/RRC.",
    theoryContent: [
      "Filtros de exibição no Wireshark para NGAP, NAS-5GS e NR-RRC.",
      "Identificação de eventos de Setup, Initial UE Message e relatórios de medição.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Cap. 6 — Fluxos de sinalização de controle" },
    ],
    practicalActivity:
      "Instalar o Wireshark, abrir uma captura PCAP pública de 5G NR/5GC e extrair capturas/anotações de 3 mensagens NGAP ou RRC.",
    exercise:
      "Documentar os identificadores de UE e célula encontrados no PCAP analisado.",
    completionCriterion:
      "Pelo menos 3 mensagens reais inspecionadas e anotadas com seu papel na pilha 3GPP.",
    estimatedMinutes: 150,
    skillIds: ["net-fundamentals", "fiveg-nr"],
    prereqMissionIds: ["w01-m2"],
    quiz: [
      createQuestion(
        "w01-m3-q1",
        "Qual protocolo transporta sinalização de controle entre a gNB (RAN) e a AMF no núcleo 5GC?",
        ["GTP-U", "NGAP sobre SCTP", "E2AP", "HTTP/3"],
        1,
        "A interface N2 entre gNB e AMF usa o protocolo NGAP encapsulado sobre SCTP.",
      ),
    ],
  }),
  createMission({
    id: "w01-m4",
    week: 1,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m1",
    title: "Apoio Algorítmico I: Notação Big-O e Estruturas Básicas",
    description:
      "Leitura orientada de Entendendo Algoritmos (Caps. 1 e 2) conectando complexidade assintótica ao orçamento de 10 ms do Near-RT RIC.",
    type: "secondary",
    xpCategory: "exercise",
    learningObjective:
      "Avaliar custo O(1), O(log N), O(N) e O(N²) para rotinas de pré-processamento e escalonamento por quantidade de UEs.",
    theoryContent: [
      "Busca binária e tempo de execução assintótico (Big-O).",
      "Arrays vs Listas encadeadas e impacto em cache/latência.",
    ],
    references: [
      { refId: "bhargava2016", detail: "Capítulos 1 e 2 — Introdução a algoritmos e ordenação por seleção" },
    ],
    practicalActivity:
      "Escrever um pequeno script Python do zero comparando tempo de execução entre busca linear O(N) e busca binária O(log N) em listas de UEs.",
    exercise:
      "Calcular quantas operações aproximadas um algoritmo O(N²) faz para N = 200 UEs versus O(N log N).",
    completionCriterion:
      "Script executado e análise comparativa de complexidade anotada.",
    estimatedMinutes: 120,
    skillIds: ["python-sci"],
    prereqMissionIds: ["w01-m1"],
    quiz: [
      createQuestion(
        "w01-m4-q1",
        "Por que um algoritmo O(N²) de associação de UEs pode violar o orçamento Near-RT de 10 ms ao escalar o número de usuários?",
        [
          "Porque O(N²) sempre usa GPU.",
          "Porque o tempo cresce quadraticamente com N, multiplicando em 100x quando N cresce 10x.",
          "Porque Python não suporta laços duplos.",
          "Porque O(N²) tem complexidade constante.",
        ],
        1,
        "Com crescimento quadrático, aumentar N em 10x multiplica as iterações por ~100x, podendo estourar o laço de 10 ms.",
      ),
    ],
  }),
  createMission({
    id: "w01-m5",
    week: 1,
    daySlot: 5,
    campaignId: "c1",
    moduleId: "m1",
    title: "Revisão Ativa Sem Consulta: Pilha 3GPP",
    description:
      "Consolidar os conceitos da Semana 1 explicando MAC, RLC, PDCP e RRC sem consultar o material.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Reter com precisão as fronteiras entre as camadas do plano de usuário e controle no 5G NR.",
    theoryContent: [
      "Retenção ativa do fluxo UPF -> SDAP -> PDCP -> RLC -> MAC -> PHY.",
      "Diferença entre escalonamento rápido (MAC) e controle de sessão/handover (RRC).",
    ],
    references: [
      { refId: "dahlman2020", detail: "Revisão do Capítulo 6" },
    ],
    practicalActivity:
      "Escrever, sem olhar anotações, uma explicação comparando MAC, RLC e PDCP e corrigir eventuais lacunas após finalizar.",
    exercise:
      "Responder ao questionário de fixação sem consulta.",
    completionCriterion:
      "Aprovação >= 70% no quiz de revisão e explicação discursiva clara.",
    estimatedMinutes: 90,
    skillIds: ["phy-mac", "net-fundamentals"],
    prereqMissionIds: ["w01-m2"],
    quiz: [
      createQuestion(
        "w01-m5-q1",
        "Qual mensagem de retorno da camada MAC do UE informa ao escalonador da gNB quantos dados aguardam transmissão no buffer?",
        ["CQI", "BSR (Buffer Status Report)", "RSRP", "MIB"],
        1,
        "O BSR comunica ao escalonador MAC na gNB o volume de dados pendentes por grupo de canais lógicos.",
      ),
    ],
  }),

  // Semana 2
  createMission({
    id: "w02-m1",
    week: 2,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m1",
    title: "OFDM, Numerologias 5G NR e Grade Tempo-Frequência (PRBs)",
    description:
      "Entender subportadoras ortogonais, numerologias mu=0..4, slots e Physical Resource Blocks.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Calcular espaçamento de subportadora, duração de slot e quantidade de PRBs em função da largura de banda.",
    theoryContent: [
      "OFDMA e espaçamento de subportadora Delta_f = 15 * 2^mu kHz.",
      "Estrutura do frame (10 ms), subframes (1 ms), slots (14 símbolos OFDM) e 1 PRB = 12 subportadoras.",
      "Trade-off entre latência (slots curtos em mu alto) e cobertura/desvanecimento.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Capítulo 7 — Estrutura física tempo-frequência do 5G NR" },
    ],
    practicalActivity:
      "Mapear em tabela as numerologias mu=0, 1, 2 e 3 com respectivos espaçamentos de subportadora e duração de slot.",
    exercise:
      "Calcular quantos PRBs úteis existem em uma portadora de 100 MHz com SCS = 30 kHz (FR1, considerando banda de guarda 3GPP).",
    completionCriterion:
      "Tabela completa e cálculo de PRBs justificado.",
    estimatedMinutes: 165,
    skillIds: ["ofdm-num", "fiveg-nr"],
    prereqMissionIds: ["w01-m5"],
    quiz: [
      createQuestion(
        "w02-m1-q1",
        "Com numerologia mu = 1, qual é o espaçamento entre subportadoras (SCS) e a duração aproximada de um slot (14 símbolos, CP normal)?",
        ["15 kHz e 1 ms", "30 kHz e 0,5 ms", "60 kHz e 0,25 ms", "120 kHz e 0,125 ms"],
        1,
        "Para mu = 1: SCS = 15 * 2^1 = 30 kHz e há 2 slots por subframe de 1 ms (0,5 ms/slot).",
      ),
      createQuestion(
        "w02-m1-q2",
        "Quantas subportadoras consecutivas formam 1 Physical Resource Block (PRB) no 5G NR?",
        ["6 subportadoras", "12 subportadoras", "14 subportadoras", "24 subportadoras"],
        1,
        "No domínio da frequência, 1 PRB corresponde sempre a 12 subportadoras consecutivas.",
      ),
    ],
  }),
  createMission({
    id: "w02-m2",
    week: 2,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m1",
    title: "Adaptação de Enlace (SINR, CQI, MCS) e Pilares 5G/6G",
    description:
      "Conectar qualidade de canal ao índice MCS, entender eMBB/URLLC/mMTC e conhecer os vetores de pesquisa 6G.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Explicar o laço SINR -> CQI -> MCS -> eficiência espectral e diferenciar requisitos de eMBB, URLLC, mMTC e 6G (RIS, ISAC, sub-THz, AI-native).",
    theoryContent: [
      "Relação SINR, relatório CQI do UE e escolha de MCS (QPSK, 16QAM, 64QAM, 256QAM) + taxa de código.",
      "Escalonadores MAC básicos: Round Robin vs Proportional Fair vs Max-Throughput.",
      "Pilares 5G (eMBB, URLLC, mMTC) e visão 6G (AI-native, sub-THz, RIS, ISAC).",
    ],
    references: [
      { refId: "dahlman2020", detail: "Cap. 3 e Cap. 14 — Casos de uso, escalonamento e adaptação de enlace" },
    ],
    practicalActivity:
      "Simular em papel/tabela o consumo de PRBs de um UE quando sua SINR cai de 20 dB para 2 dB mantendo demanda fixa de Mbps.",
    exercise:
      "Comparar Round Robin e Proportional Fair em termos de vazão total da célula vs justiça para usuários de borda.",
    completionCriterion:
      "Explicação completa da cadeia SINR -> CQI -> MCS -> PRBs e comparação dos escalonadores.",
    estimatedMinutes: 165,
    skillIds: ["cqi-sinr", "scheduling", "sixg-vision"],
    prereqMissionIds: ["w02-m1"],
    quiz: [
      createQuestion(
        "w02-m2-q1",
        "Quando um UE se afasta da gNB e sofre queda severa de SINR, o que ocorre para manter a taxa de erro de bloco (BLER) controlada?",
        [
          "O UE reporta CQI maior e recebe MCS 256QAM.",
          "O UE reporta CQI menor, a gNB reduz o MCS e precisa de mais PRBs para a mesma taxa.",
          "A numerologia sobe automaticamente para mu=4.",
          "O PDCP descarta o cabeçalho IP.",
        ],
        1,
        "Menor SINR gera CQI menor, levando a MCS mais robusto (menor taxa de bits por símbolo) e maior consumo de PRBs por bit.",
      ),
      createQuestion(
        "w02-m2-q2",
        "Qual escalonador clássico busca equilibrar vazão instantânea (qualidade de canal) e taxa média histórica recebida por cada usuário?",
        ["Round Robin", "Proportional Fair", "FIFO estrito", "Random Allocation"],
        1,
        "Proportional Fair maximiza a razão entre taxa instantânea suportada e taxa média passada, evitando starvation de borda.",
      ),
    ],
  }),
  createMission({
    id: "w02-m3",
    week: 2,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m1",
    title: "Calculadora de Capacidade 5G NR (TS 38.306) em Python",
    description:
      "Implementar do zero em Python o cálculo aproximado de throughput máximo 5G NR variando banda, numerologia, MIMO e MCS.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Consolidar fundamentos de Python (funções, dicionários, laços, f-strings) aplicando a fórmula 3GPP TS 38.306.",
    theoryContent: [
      "Fórmula TS 38.306: camadas MIMO, ordem de modulação Qm, taxa de código Rmax, PRBs, overhead e fator de escala.",
      "Boas práticas em Python: funções puras, type hints simples e testes rápidos de sanidade.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Capítulo 7 e 14 — Parâmetros de capacidade 5G NR" },
    ],
    practicalActivity:
      "Criar script `calc_5g_throughput.py` em Python (sem bibliotecas externas ainda) variando largura de banda (20, 50, 100 MHz), mu (0, 1) e modulação (QPSK a 256QAM) e publicar no GitHub.",
    exercise:
      "Validar os resultados para 100 MHz, SCS 30 kHz (273 PRBs), 4 camadas MIMO e 256QAM.",
    completionCriterion:
      "Script executando sem erros e repositório Git com commit documentado.",
    estimatedMinutes: 190,
    skillIds: ["python-sci", "ofdm-num", "cqi-sinr", "git"],
    prereqMissionIds: ["w02-m2"],
    quiz: [
      createQuestion(
        "w02-m3-q1",
        "Na fórmula de taxa de dados máxima do 3GPP TS 38.306, qual é a ordem de modulação Qm (bits por símbolo) para 256QAM?",
        ["4", "6", "8", "10"],
        2,
        "256 = 2^8, portanto 256QAM transporta Qm = 8 bits por símbolo de modulação.",
      ),
    ],
  }),
  createMission({
    id: "w02-m4",
    week: 2,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m1",
    title: "Apoio Algorítmico II: Dividir para Conquistar & Algoritmos Gulosos",
    description:
      "Leitura de apoio de Entendendo Algoritmos (Caps. 4 e 8) relacionando abordagem gulosa a heurísticas clássicas de rádio.",
    type: "secondary",
    xpCategory: "exercise",
    learningObjective:
      "Reconhecer quando heurísticas gulosas funcionam em escalonamento de PRBs e onde falham por miopia temporal.",
    theoryContent: [
      "Quicksort e estratégia dividir para conquistar.",
      "Algoritmos gulosos (Greedy): escolhas ótimas locais vs ótimo global em alocação de recursos.",
    ],
    references: [
      { refId: "bhargava2016", detail: "Capítulos 4 e 8 — Quicksort e Algoritmos Gulosos" },
    ],
    practicalActivity:
      "Implementar em Python uma heurística gulosa simples que aloca PRBs primeiro aos UEs com maior CQI e observar o impacto na justiça.",
    exercise:
      "Comparar a saída da heurística gulosa com um critério ponderado por fila (Buffer).",
    completionCriterion:
      "Código de demonstração executado e análise escrita de trade-off.",
    estimatedMinutes: 120,
    skillIds: ["scheduling", "python-sci"],
    prereqMissionIds: ["w02-m3"],
    quiz: [
      createQuestion(
        "w02-m4-q1",
        "Qual é o principal efeito colateral de um escalonador puramente guloso em CQI/SINR (Max-C/I)?",
        [
          "Reduz a vazão agregada ao mínimo.",
          "Pode causar inanição (starvation) nos usuários na borda da célula.",
          "Impede o uso de OFDM.",
          "Elimina a necessidade de BSR.",
        ],
        1,
        "Alocar tudo ao melhor canal maximiza vazão instantânea, mas deixa usuários de borda sem PRBs por longos períodos.",
      ),
    ],
  }),

  // Semana 3
  createMission({
    id: "w03-m1",
    week: 3,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m1",
    title: "De BBU Monolítica para C-RAN, SDN, NFV e Functional Splits",
    description:
      "Entender por que a RAN clássica proprietária motivou a desagregação funcional e virtualização.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Explicar SDN, NFV, C-RAN e as opções de Functional Split 3GPP (especialmente Split 8, Split 7.2x e Split 2).",
    theoryContent: [
      "D-RAN vs C-RAN (BBU pool + RRH).",
      "SDN (separação controle/dados) e NFV (VNFs/CNFs).",
      "Opções de Functional Split do 3GPP e por que o Split 7.2x equilibra banda de fronthaul e centralização.",
    ],
    references: [
      { refId: "polese2023", detail: "Seções I e II — Evolução da RAN, desagregação e Functional Splits" },
    ],
    practicalActivity:
      "Construir tabela comparativa técnica entre Split 8 (CPRI), Split 7.2x (eCPRI) e Split 2 (F1) avaliando banda, latência e complexidade na RU.",
    exercise:
      "Justificar em 1 parágrafo técnico por que o Split 8 inviabiliza larguras de banda massivas de 5G/Massive MIMO no fronthaul.",
    completionCriterion:
      "Tabela comparativa concluída e justificativa técnica do Split 7.2x aprovada.",
    estimatedMinutes: 165,
    skillIds: ["net-fundamentals", "oran-arch"],
    prereqMissionIds: ["w02-m3"],
    quiz: [
      createQuestion(
        "w03-m1-q1",
        "Por que a O-RAN Alliance padronizou o Split 7.2x (Low-PHY na O-RU e High-PHY/MAC/RLC na O-DU) em vez do Split 8?",
        [
          "Porque o Split 8 envia sinais no domínio do tempo (I/Q brutos), exigindo altíssima taxa constante no fronthaul.",
          "Porque o Split 7.2x elimina a necessidade de antenas.",
          "Porque o Split 8 não suporta TCP/IP.",
          "Porque o Split 7.2x coloca todo o RRC na O-RU.",
        ],
        0,
        "No Split 7.2x, FFT/CP e mapeamento de recursos ficam na O-RU, reduzindo drasticamente a banda no fronthaul e tornando-a proporcional ao tráfego.",
      ),
    ],
  }),
  createMission({
    id: "w03-m2",
    week: 3,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m1",
    title: "Containers na Prática: Docker & Redes Virtuais",
    description:
      "Instalar e validar Docker e Docker Compose criando dois containers que simulam separação funcional via rede virtual.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Criar Dockerfiles enxutos, subir serviços via Docker Compose e validar comunicação isolada em rede bridge.",
    theoryContent: [
      "Containers vs Máquinas Virtuais (CNFs no contexto O-RAN/O-Cloud).",
      "Redes bridge do Docker Compose e troca de mensagens simples entre dois serviços Python.",
    ],
    references: [
      { refId: "polese2023", detail: "Seção II — Softwarização e virtualização na RAN" },
    ],
    practicalActivity:
      "Criar um `docker-compose.yml` com dois serviços Python (ex.: produtor de métricas simuladas e consumidor) comunicando-se via rede virtual Docker.",
    exercise:
      "Testar inicialização limpa com `docker compose up --build` e derrubar com `docker compose down`.",
    completionCriterion:
      "Containers comunicando com sucesso e arquivo `docker-compose.yml` salvo.",
    estimatedMinutes: 150,
    skillIds: ["docker", "git"],
    prereqMissionIds: ["w03-m1"],
    quiz: [
      createQuestion(
        "w03-m2-q1",
        "Qual é a principal vantagem de usar containers (CNFs) em vez de hardware dedicado proprietário para funções O-DU/O-CU e xApps?",
        [
          "Elimina totalmente a camada física de rádio.",
          "Permite empacotamento isolado, portabilidade e orquestração em nuvem multi-fornecedor.",
          "Reduz o tempo de propagação eletromagnética no ar.",
          "Dispensa testes unitários.",
        ],
        1,
        "Containerização garante reprodutibilidade de dependências, isolamento e escalabilidade em infraestrutura de nuvem (O-Cloud).",
      ),
    ],
  }),
  createMission({
    id: "w03-m3",
    week: 3,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m1",
    title: "Apoio Algorítmico III: Grafos, Dijkstra e Programação Dinâmica",
    description:
      "Leitura de Entendendo Algoritmos (Caps. 6, 7 e 9) preparando a intuição de topologias multi-célula e Equação de Bellman.",
    type: "secondary",
    xpCategory: "exercise",
    learningObjective:
      "Modelar estações base/roteamento como grafos e entender subproblemas ótimos da Programação Dinâmica.",
    theoryContent: [
      "Busca em Largura (BFS) e Algoritmo de Dijkstra (caminhos mínimos ponderados).",
      "Programação Dinâmica: tabela de estados e ligação direta com funções de valor em RL.",
    ],
    references: [
      { refId: "bhargava2016", detail: "Capítulos 6, 7 e 9 — Grafos, Dijkstra e Programação Dinâmica" },
    ],
    practicalActivity:
      "Implementar em Python um grafo simples de 5 células vizinhas com custos de latência de backhaul e encontrar o melhor caminho via Dijkstra.",
    exercise:
      "Escrever um exemplo mínimo de Programação Dinâmica (ex.: mochila/alocação discreta de PRBs) para fixar o conceito de subestrutura ótima.",
    completionCriterion:
      "Scripts Python executados e relação entre Programação Dinâmica e decisões sequenciais documentada.",
    estimatedMinutes: 140,
    skillIds: ["python-sci", "net-fundamentals"],
    prereqMissionIds: ["w03-m1"],
    quiz: [
      createQuestion(
        "w03-m3-q1",
        "Qual conceito do Capítulo 9 de Entendendo Algoritmos fundamenta diretamente a Equação de Bellman usada em Reinforcement Learning?",
        [
          "Hash Tables",
          "Programação Dinâmica (decomposição em subproblemas ótimos reutilizáveis)",
          "Ordenação por inserção",
          "Árvores B+",
        ],
        1,
        "A Equação de Bellman expressa o valor ótimo de um estado recursivamente a partir do valor de subproblemas/estados futuros.",
      ),
    ],
  }),
  createMission({
    id: "w03-m4",
    week: 3,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m1",
    title: "Síntese do Módulo 1 & Preparação para o Boss 1",
    description:
      "Revisão integrada de 5G NR, PHY/MAC/RLC/PDCP/RRC, PRBs, CQI/MCS e Functional Splits antes de enfrentar o Guardião das Redes Móveis.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Conectar todas as camadas de telecomunicações vistas nas Semanas 1–3 para desbloquear o Boss 1.",
    theoryContent: [
      "Revisão integrada: 5GC/gNB, grade OFDM, adaptação de enlace e splits 3GPP.",
    ],
    references: [
      { refId: "dahlman2020", detail: "Capítulos 1, 2, 6, 7 e 14" },
      { refId: "polese2023", detail: "Seções I e II" },
    ],
    practicalActivity:
      "Consolidar seu caderno de notas do Módulo 1 no repositório Git e revisar erros anteriores.",
    exercise:
      "Resolver o simulado preparatório de 3 questões integrando PHY, MAC e Split 7.2x.",
    completionCriterion:
      "Nota >= 70% e resumo do Módulo 1 commitado.",
    estimatedMinutes: 110,
    skillIds: ["fiveg-nr", "phy-mac", "cqi-sinr", "ofdm-num"],
    prereqMissionIds: ["w03-m2"],
    quiz: [
      createQuestion(
        "w03-m4-q1",
        "Em qual cenário de 5G a combinação de numerologia alta (slots menores) e blocos de recursos dedicados é crítica?",
        ["mMTC com pacotes esporádicos", "URLLC com requisito de latência sub-milissegundo", "Backup noturno de logs O1", "Streaming de vídeo com buffer de 10 s"],
        1,
        "URLLC exige latência ultrabaixa e confiabilidade, beneficiando-se de slots menores (numerologias maiores) e prioridade no MAC.",
      ),
      createQuestion(
        "w03-m4-q2",
        "Qual split posiciona RRC e PDCP na O-CU e RLC/MAC/High-PHY na O-DU?",
        ["Split 8 apenas", "Combinação Split 2 (entre O-CU e O-DU) + Split 7.2x (entre O-DU e O-RU)", "Split 1 na O-RU", "Nenhum split 3GPP"],
        1,
        "A arquitetura O-RAN combina Split 2 (F1 entre CU e DU) e Split 7.2x (Open Fronthaul entre DU e RU).",
      ),
    ],
  }),

  // Semana 4
  createMission({
    id: "w04-m1",
    week: 4,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m3",
    title: "Álgebra Linear Aplicada: Vetores, Matrizes, Normas e PCA",
    description:
      "Estudar apenas a álgebra linear usada para representar estados de rede, pesos neurais e redução de dimensionalidade.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Manipular vetores, produto escalar, normas L1/L2, multiplicação matricial e interpretar autovalores/autovetores.",
    theoryContent: [
      "Vetores de estado, matrizes de pesos, produto interno e ortogonalidade.",
      "Normas L1 e L2 (regularização e distância).",
      "Autovalores/autovetores e intuição de PCA para comprimir KPIs correlacionados.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Capítulo 2 — Álgebra Linear" },
    ],
    practicalActivity:
      "Criar exemplos de estados de múltiplos UEs como matrizes `(num_ues, num_kpis)` e calcular normas por linha em papel e código.",
    exercise:
      "Calcular manualmente o produto escalar e a norma L2 de dois vetores de estado de rede.",
    completionCriterion:
      "Cálculos verificados e domínio de indexação e shape de matrizes.",
    estimatedMinutes: 165,
    skillIds: ["linear-algebra"],
    prereqMissionIds: ["w03-m4"],
    quiz: [
      createQuestion(
        "w04-m1-q1",
        "Se X tem shape (32, 8) (32 amostras de 8 KPIs) e W tem shape (8, 4), qual é o shape do produto matricial X @ W?",
        ["(8, 8)", "(32, 4)", "(4, 32)", "Incompatível para multiplicação"],
        1,
        "Na multiplicação (m x n) por (n x p), o resultado possui dimensão (m x p) = (32, 4).",
      ),
      createQuestion(
        "w04-m1-q2",
        "Qual norma penaliza igualmente desvios grandes de forma quadrática e aparece em regularização Ridge e erro quadrático?",
        ["Norma L0", "Norma L1", "Norma L2 (ao quadrado)", "Norma infinito"],
        2,
        "A norma L2 (Euclidiana) ao quadrado eleva cada componente ao quadrado, base do MSE e da regularização L2/Ridge.",
      ),
    ],
  }),
  createMission({
    id: "w04-m2",
    week: 4,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m3",
    title: "Cálculo Vetorial: Gradiente, Regra da Cadeia e Jacobiana",
    description:
      "Dominar as derivadas parciais e a regra da cadeia que governam Backpropagation e Policy Gradient.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Derivar gradientes de funções de custo e entender o papel da regra da cadeia no ajuste de parâmetros.",
    theoryContent: [
      "Derivadas parciais e vetor gradiente (direção de maior crescimento).",
      "Regra da cadeia multivariada e matriz Jacobiana.",
      "Derivação do gradiente de L(w) = (1/N) ||Xw - y||_2^2.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Capítulo 5 — Cálculo Vetorial" },
    ],
    practicalActivity:
      "Derivar passo a passo o gradiente da função de erro quadrático médio MSE e verificar numericamente por diferenças finitas.",
    exercise:
      "Calcular o gradiente em um ponto específico para uma função quadrática de duas variáveis.",
    completionCriterion:
      "Derivação manual validada numericamente.",
    estimatedMinutes: 165,
    skillIds: ["linear-algebra"],
    prereqMissionIds: ["w04-m1"],
    quiz: [
      createQuestion(
        "w04-m2-q1",
        "Para minimizar uma função diferenciável f(w), em qual direção o Gradiente Descendente atualiza os parâmetros w?",
        [
          "Na mesma direção do gradiente +grad f(w)",
          "Na direção oposta ao gradiente -eta * grad f(w)",
          "Perpendicular ao gradiente",
          "Em direção aleatória uniforme",
        ],
        1,
        "O gradiente aponta para o maior crescimento; para minimizar a perda, movemos no sentido negativo (-grad f).",
      ),
    ],
  }),
  createMission({
    id: "w04-m3",
    week: 4,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m3",
    title: "NumPy Vetorizado & Gradiente Descendente do Zero",
    description:
      "Implementar multiplicação matricial, broadcasting seguro e Gradiente Descendente sem loops for em NumPy.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Escrever código científico vetorizado em NumPy e depurar shapes sem recorrer a loops Python lentos.",
    theoryContent: [
      "Arrays NumPy, eixos (`axis`), broadcasting e operações vetorizadas.",
      "Comparação de tempo entre loop Python puro e operação matricial NumPy.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Cap. 2 e 5 — Implementação numérica" },
    ],
    practicalActivity:
      "Criar notebook Jupyter implementando Regressão Linear via Gradiente Descendente do zero usando apenas NumPy, plotando a queda da loss por época.",
    exercise:
      "Verificar numericamente o gradiente analítico comparado a `(L(w + eps) - L(w - eps)) / (2 * eps)`.",
    completionCriterion:
      "Notebook rodando do início ao fim com erro relativo de gradiente < 1e-5.",
    estimatedMinutes: 195,
    skillIds: ["python-sci", "linear-algebra"],
    prereqMissionIds: ["w04-m2"],
    quiz: [
      createQuestion(
        "w04-m3-q1",
        "Ao normalizar uma matriz X de shape (1000, 6) subtraindo a média de cada uma das 6 features em NumPy, qual axis deve ser passado para X.mean(...) ?",
        ["axis=1", "axis=0", "axis=None", "axis=-2"],
        1,
        "axis=0 agrega ao longo das 1000 amostras, gerando um vetor de 6 médias (1 por coluna/feature) que faz broadcast em (1000, 6).",
      ),
    ],
  }),
  createMission({
    id: "w04-m4",
    week: 4,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m3",
    title: "Revisão de Shapes, Vetorização e Complexidade",
    description:
      "Consolidar Álgebra Linear, Gradiente e Big-O antes de entrar em Probabilidade e Otimização.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Evitar erros clássicos de dimensão em tensores e interpretar custo computacional de rotinas matriciais.",
    theoryContent: [
      "Auditoria mental de shapes antes de multiplicar ou transpor matrizes.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Revisão Caps. 2 e 5" },
      { refId: "bhargava2016", detail: "Revisão Cap. 1" },
    ],
    practicalActivity:
      "Revisar o notebook de Gradiente Descendente garantindo docstrings, gráficos rotulados e zero loops desnecessários.",
    exercise:
      "Responder sem consulta ao quiz de verificação de álgebra e gradiente.",
    completionCriterion:
      "Aprovação no quiz e notebook versionado.",
    estimatedMinutes: 90,
    skillIds: ["linear-algebra", "python-sci"],
    prereqMissionIds: ["w04-m3"],
    quiz: [
      createQuestion(
        "w04-m4-q1",
        "Qual é a razão principal para usar operações vetorizadas em NumPy em vez de laços for puros em Python na extração de KPIs?",
        [
          "Loops for são proibidos em Jupyter.",
          "NumPy executa loops em C/BLAS contíguo com custo ordens de grandeza menor.",
          "NumPy reduz a precisão para 4 bits.",
          "Broadcasting aumenta a complexidade assintótica.",
        ],
        1,
        "Operações vetorizadas delegam o cálculo a rotinas compiladas em C/BLAS, evitando o overhead do interpretador Python por elemento.",
      ),
    ],
  }),

  // Semana 5
  createMission({
    id: "w05-m1",
    week: 5,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m3",
    title: "Probabilidade, Distribuições Sem Fio e Processos de Markov",
    description:
      "Estudar esperança, variância, Gaussiana, Poisson, Rayleigh/Rician, Teorema de Bayes e Cadeias de Markov.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Modelar chegadas de pacotes por Poisson, desvanecimento multipercurso por Rayleigh/Rician e transições por Cadeias de Markov.",
    theoryContent: [
      "Esperança E[X], variância, covariância e Teorema de Bayes.",
      "Distribuições essenciais em redes: Normal (ruído térmico/erros), Poisson/Exponencial (chegada de pacotes), Rayleigh/Rician (fading).",
      "Propriedade de Markov: base dos Processos de Decisão de Markov (MDPs).",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Capítulo 6 — Probabilidade e Distribuições" },
    ],
    practicalActivity:
      "Listar cada distribuição e associar diretamente a um fenômeno físico ou de tráfego em redes 5G.",
    exercise:
      "Calcular esperança e variância empírica de amostras simuladas e comparar com os valores teóricos.",
    completionCriterion:
      "Mapeamento completo e resposta correta às questões de probabilidade.",
    estimatedMinutes: 165,
    skillIds: ["prob-stats"],
    prereqMissionIds: ["w04-m4"],
    quiz: [
      createQuestion(
        "w05-m1-q1",
        "Qual distribuição modela tipicamente a amplitude de envoltória de um canal sem fio sem visada direta (NLOS) com múltiplos caminhos?",
        ["Uniforme discreta", "Rayleigh", "Poisson", "Binomial"],
        1,
        "Em canais NLOS com muitos espalhadores, a soma de componentes em fase e quadratura gera amplitude com distribuição Rayleigh (Rician quando há LOS dominante).",
      ),
      createQuestion(
        "w05-m1-q2",
        "O que estabelece a propriedade de Markov em um processo estocástico?",
        [
          "O futuro depende apenas da média histórica global.",
          "Dado o estado presente s_t, a distribuição do próximo estado s_{t+1} é independente do passado anterior.",
          "As transições são sempre determinísticas.",
          "A variância do processo é sempre zero.",
        ],
        1,
        "A propriedade markoviana garante que o estado atual contém toda informação suficiente para prever a dinâmica futura.",
      ),
    ],
  }),
  createMission({
    id: "w05-m2",
    week: 5,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m3",
    title: "Otimização Convexa, SGD/Adam e Multiplicadores de Lagrange",
    description:
      "Entender otimização com restrições (potência máxima e SLA) e os otimizadores usados no treinamento de IA.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Formular problemas de alocação com restrições via Lagrangiano e compreender SGD/Adam em funções não-convexas.",
    theoryContent: [
      "Conjuntos e funções convexas vs paisagens não-convexas de redes neurais.",
      "Gradiente Descendente Estocástico (SGD), momento e Adam.",
      "Multiplicadores de Lagrange e restrições de capacidade/potência/latência (base de Safe RL).",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Capítulo 7 — Otimização Contínua" },
    ],
    practicalActivity:
      "Formular matematicamente o problema de maximizar a soma de taxas de UEs sujeita à potência total P_max usando Lagrangiano.",
    exercise:
      "Resolver numericamente ou analiticamente um problema de otimização simples com restrição de igualdade.",
    completionCriterion:
      "Formulação Lagrangiana correta com definição clara de variáveis primais e multiplicador dual.",
    estimatedMinutes: 165,
    skillIds: ["prob-stats", "linear-algebra"],
    prereqMissionIds: ["w05-m1"],
    quiz: [
      createQuestion(
        "w05-m2-q1",
        "Para que servem os multiplicadores de Lagrange em problemas de alocação de recursos ou Safe RL no Open RAN?",
        [
          "Para eliminar a necessidade de dados de entrada.",
          "Para incorporar restrições físicas ou de SLA (ex.: potência <= P_max, latência <= L_max) diretamente na função objetivo.",
          "Para converter classificação em regressão.",
          "Para aumentar o número de PRBs físicos da antena.",
        ],
        1,
        "O Lagrangiano penaliza violações de restrições por meio de multiplicadores duais adaptáveis.",
      ),
    ],
  }),
  createMission({
    id: "w05-m3",
    week: 5,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m3",
    title: "Simulador Estocástico de Canal & Gráficos CCDF em Matplotlib",
    description:
      "Simular chegadas de pacotes Poisson e fading Rayleigh em Python e plotar PDF e CCDF em padrão de artigo científico.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Gerar e interpretar corretamente gráficos CCDF (especialmente cauda em 10^-2 / 99º percentil) em Matplotlib.",
    theoryContent: [
      "PDF, CDF e CCDF = 1 - CDF = P(X > x) em escala logarítmica no eixo Y.",
      "Por que médias escondem falhas de cauda em URLLC e usuários de borda.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Cap. 6 — Simulação de variáveis aleatórias" },
    ],
    practicalActivity:
      "Escrever notebook gerando 10.000 amostras de canal Rayleigh e latências simuladas; plotar histograma (PDF) e CCDF em escala log com linha marcando o 99º percentil (10^-2).",
    exercise:
      "Comparar duas distribuições com mesma média, porém caudas diferentes, mostrando como a CCDF evidencia a diferença.",
    completionCriterion:
      "Gráficos salvos em alta resolução com eixos, unidades e legenda científica.",
    estimatedMinutes: 180,
    skillIds: ["prob-stats", "python-sci", "stat-eval"],
    prereqMissionIds: ["w05-m2"],
    quiz: [
      createQuestion(
        "w05-m3-q1",
        "Em um gráfico de CCDF da latência de pacotes, o que significa o ponto onde CCDF(x) = 10^-2 (0,01) corresponde a x = 8 ms?",
        [
          "99% dos pacotes tiveram latência > 8 ms.",
          "1% dos pacotes (a cauda acima do 99º percentil) excedeu 8 ms de latência.",
          "A média da latência é 8 ms.",
          "Apenas 10 pacotes foram simulados.",
        ],
        1,
        "CCDF(x) = P(X > x). Logo, 10^-2 = 1% indica que 1% das amostras ultrapassa x (99º percentil).",
      ),
    ],
  }),
  createMission({
    id: "w05-m4",
    week: 5,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m3",
    title: "Revisão: Cauda Estatística e Formulação de Otimização",
    description:
      "Fixar interpretação de CCDF, Bayes, Markov e Lagrange sem consulta.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Interpretar métricas de cauda de artigos IEEE e associar processos estocásticos aos módulos seguintes.",
    theoryContent: [
      "Revisão de percentil 5 (borda de célula em vazão) e percentil 99 (latência URLLC).",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Revisão Caps. 6 e 7" },
    ],
    practicalActivity:
      "Explicar por escrito por que artigos 5G/6G exigem ECDF/CCDF além de média e desvio padrão.",
    exercise:
      "Responder ao quiz de revisão sem consultar notas.",
    completionCriterion:
      "Quiz aprovado e explicação registrada.",
    estimatedMinutes: 90,
    skillIds: ["prob-stats", "stat-eval"],
    prereqMissionIds: ["w05-m3"],
    quiz: [
      createQuestion(
        "w05-m4-q1",
        "Para avaliar a experiência dos piores 5% dos usuários na borda da célula (cell-edge throughput), qual métrica de quantil se observa?",
        ["95º percentil da vazão", "5º percentil da vazão", "Mediana apenas", "Máximo da vazão"],
        1,
        "Os piores 5% correspondem ao 5º percentil na parte inferior da distribuição de throughput.",
      ),
    ],
  }),

  // Semana 6
  createMission({
    id: "w06-m1",
    week: 6,
    daySlot: 1,
    campaignId: "c1",
    moduleId: "m3",
    title: "Séries Temporais com Pandas & Normalização Segura",
    description:
      "Dominar manipulação de timestamps, reamostragem, valores ausentes e divisão temporal limpa.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Preparar séries temporais de KPIs celulares com Pandas evitando vazamento estatístico na normalização.",
    theoryContent: [
      "Índice DatetimeIndex, `resample`, interpolação e tratamento de faltantes.",
      "Diferença entre `StandardScaler` e `MinMaxScaler` e a regra: ajustar (`fit`) apenas no conjunto de treino.",
    ],
    references: [
      { refId: "pandasDocs", detail: "Time series / date functionality" },
      { refId: "geron2019", detail: "Capítulo 2 — Projeto de Machine Learning de Ponta a Ponta (visão inicial)" },
    ],
    practicalActivity:
      "Ler um dataset aberto de tráfego celular / KPIs celulares em Pandas, inspecionar estatísticas e limpar valores ausentes.",
    exercise:
      "Identificar por que chamar `scaler.fit(df_completo)` antes do split treino/teste causa data leakage.",
    completionCriterion:
      "Script de limpeza e análise exploratória validado.",
    estimatedMinutes: 165,
    skillIds: ["python-sci"],
    prereqMissionIds: ["w05-m4"],
    quiz: [
      createQuestion(
        "w06-m1-q1",
        "Qual é a forma correta de aplicar StandardScaler ou MinMaxScaler em um pipeline de ML?",
        [
          "Ajustar (fit) em todo o dataset antes de dividir em treino e teste.",
          "Ajustar (fit_transform) apenas nos dados de treino e usar somente transform nos dados de validação/teste.",
          "Ajustar separadamente no conjunto de teste com outra média.",
          "Aplicar apenas nos rótulos y.",
        ],
        1,
        "Ajustar no dataset completo vaza média/variância/extremos do futuro (teste) para o treino.",
      ),
    ],
  }),
  createMission({
    id: "w06-m2",
    week: 6,
    daySlot: 2,
    campaignId: "c1",
    moduleId: "m3",
    title: "Pipeline de Engenharia de Atributos Temporais & Visualização 300 DPI",
    description:
      "Construir lags, médias móveis causais e gráficos multi-painel em Matplotlib/Seaborn com qualidade de publicação.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Transformar logs CSV brutos de KPIs em matrizes tabulares de entrada para modelos supervisionados.",
    theoryContent: [
      "Lag features (`shift(k)`), estatísticas em janela móvel (`rolling`) estritamente causais e codificação cíclica de hora/dia.",
      "Boas práticas de visualização científica (300 DPI, paletas acessíveis, intervalos).",
    ],
    references: [
      { refId: "pandasDocs", detail: "Rolling windows e shift" },
      { refId: "geron2019", detail: "Cap. 2 — Transformadores e Pipelines no Scikit-learn" },
    ],
    practicalActivity:
      "Implementar função `build_temporal_features(df)` gerando lags t-1..t-4 e médias móveis causais sobre trace celular e exportar figura multi-painel em 300 DPI.",
    exercise:
      "Garantir via assert/teste que nenhuma linha no instante t usa informação de t+1 nas features.",
    completionCriterion:
      "Pipeline limpo em Python + figura 300 DPI gerada.",
    estimatedMinutes: 195,
    skillIds: ["python-sci", "ml-core", "stat-eval"],
    prereqMissionIds: ["w06-m1"],
    quiz: [
      createQuestion(
        "w06-m2-q1",
        "Ao criar uma média móvel de tráfego como feature para prever o instante t, por que ela deve usar apenas dados até t-1 (ou rolling sem center=True)?",
        [
          "Porque `center=True` inclui observações futuras (t+1, t+2) gerando vazamento de dados.",
          "Porque `center=True` só funciona em C++.",
          "Porque janelas causais sempre têm média zero.",
          "Para reduzir a resolução do gráfico.",
        ],
        0,
        "Janelas centralizadas olham para o futuro, o que é impossível em inferência online numa rApp/xApp.",
      ),
    ],
  }),
  createMission({
    id: "w06-m3",
    week: 6,
    daySlot: 3,
    campaignId: "c1",
    moduleId: "m3",
    title: "Apoio Teórico: Projeto de ML de Ponta a Ponta (Géron Cap. 1 e 2)",
    description:
      "Ler Caps. 1 e 2 de Mãos à Obra (Aurélien Géron) estruturando checklist metodológico para a Campanha II.",
    type: "secondary",
    xpCategory: "reading",
    learningObjective:
      "Adotar o fluxo profissional de enquadramento do problema, seleção de métrica, preparação de dados e pipelines Scikit-learn.",
    theoryContent: [
      "Tipos de aprendizado, enquadramento do problema e seleção de medida de desempenho.",
      "Pipelines reproduzíveis no Scikit-learn.",
    ],
    references: [
      { refId: "geron2019", detail: "Capítulos 1 e 2 — Panorama de ML e Projeto de Ponta a Ponta" },
    ],
    practicalActivity:
      "Rascunhar um `Pipeline` básico do Scikit-learn com `SimpleImputer` e `StandardScaler` sobre os dados da Semana 6.",
    exercise:
      "Escrever 3 perguntas de diagnóstico para validar se um dataset aberto tem informações suficientes para o problema desejado.",
    completionCriterion:
      "Pipeline rascunhado e checklist de dados anotado.",
    estimatedMinutes: 130,
    skillIds: ["ml-core", "python-sci"],
    prereqMissionIds: ["w06-m1"],
    quiz: [
      createQuestion(
        "w06-m3-q1",
        "Qual benefício direto de encapsular pré-processamento e modelo em um `Pipeline` do Scikit-learn?",
        [
          "Acelera a GPU em 100x automaticamente.",
          "Garante que o ajuste de transformadores ocorra apenas nos folds de treino durante a validação cruzada.",
          "Substitui a necessidade de métrica de erro.",
          "Converte automaticamente para código C++.",
        ],
        1,
        "O Pipeline impede vazamento entre treino e validação ao chamar fit apenas no split de treino de cada fold.",
      ),
    ],
  }),
  createMission({
    id: "w06-m4",
    week: 6,
    daySlot: 4,
    campaignId: "c1",
    moduleId: "m3",
    title: "Checkpoint da Campanha I: Fundamentos de Telecom & Python",
    description:
      "Revisão de fechamento da Campanha I integrando Python científico, matemática instrumental e conceitos físicos de 5G.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Validar prontidão completa da Campanha I para ingressar na arquitetura Open RAN e Machine Learning.",
    theoryContent: [
      "Revisão de matrizes/gradientes, distribuições, CCDF, pipelines Pandas e pilha 5G.",
    ],
    references: [
      { refId: "deisenroth2020", detail: "Caps. 2, 5, 6 e 7" },
      { refId: "pandasDocs", detail: "Séries temporais" },
    ],
    practicalActivity:
      "Executar o script de pré-processamento da Semana 6 de ponta a ponta gerando resumo estatístico e gráfico CCDF.",
    exercise:
      "Responder ao questionário integrador da Campanha I.",
    completionCriterion:
      "Aprovação no quiz >= 70% e confirmação de todos os entregáveis da Fase 1.",
    estimatedMinutes: 100,
    skillIds: ["python-sci", "prob-stats", "linear-algebra"],
    prereqMissionIds: ["w06-m2"],
    quiz: [
      createQuestion(
        "w06-m4-q1",
        "Ao preparar séries de tráfego de rádio por célula para prever o próximo intervalo, qual técnica combina engenharia temporal segura e prevenção de data leakage?",
        [
          "Embaralhar aleatoriamente todas as linhas antes de criar médias móveis.",
          "Ordenar cronologicamente, criar lags estritamente passados e ajustar scalers somente no conjunto de treino anterior ao corte temporal.",
          "Usar o valor de saída y como coluna de entrada.",
          "Remover todos os picos de tráfego da avaliação.",
        ],
        1,
        "Séries temporais exigem causalidade estrita tanto nas features quanto na separação e normalização treino/teste.",
      ),
    ],
  }),
];
