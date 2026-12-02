import { createMission, createQuestion } from "./helpers.js";

export const PHASE4_WEEKS = [
  {
    week: 19,
    campaignId: "c4",
    moduleId: "m7",
    title: "Anatomia e Desenvolvimento de uma xApp (O-RAN SC)",
    estimatedHours: 14,
    deliverable: "Container Docker funcional da xApp em Python (ricxappframe) com modelo ONNX embarcado (< 5 ms).",
    masteryCriterion: "Garantir que o tempo de processamento interno da xApp por mensagem seja inferior a 5 ms.",
  },
  {
    week: 20,
    campaignId: "c4",
    moduleId: "m7",
    title: "Desenvolvimento de rApps, Interface A1 e C++ Essencial (Parte 1)",
    estimatedHours: 14,
    deliverable: "Demonstração integrada rApp FastAPI/Flask (política JSON A1) -> xApp + leitura básica de código C++.",
    masteryCriterion: "Implementar a hierarquia completa de dois laços (Non-RT + Near-RT) prevista pela O-RAN Alliance.",
  },
  {
    week: 21,
    campaignId: "c4",
    moduleId: "m7",
    title: "C++ Pragmático de Apoio & Fundamentos do Simulador NS-3",
    estimatedHours: 15,
    deliverable: "Script C++ de simulação 5G multi-célula no NS-3 (3 gNBs, 15 UEs móveis, 3GPP UMa) gerando logs de KPIs.",
    masteryCriterion: "Compilar cenários NS-3 sem erros e compreender callbacks Trace Sources em C++ (sem precisar dominar C++ avançado).",
  },
  {
    week: 22,
    campaignId: "c4",
    moduleId: "m8",
    title: "Integração NS-3 + Near-RT RIC com ns-O-RAN",
    estimatedHours: 14,
    deliverable: "Ambiente de co-simulação ns-O-RAN + Near-RT RIC operacional executando exemplo nativo de coleta KPM.",
    masteryCriterion: "Diagnosticar conexões SCTP/E2 e verificar chegada periódica das indicações E2SM-KPM.",
  },
  {
    week: 23,
    campaignId: "c4",
    moduleId: "m8",
    title: "Implementação do Laço Fechado no Projeto 3",
    estimatedHours: 15,
    deliverable: "Sistema completo operando em laço fechado (NS-3 <-> E2 <-> Near-RT RIC <-> xApp) sob testes de estresse (15/30/45 UEs).",
    masteryCriterion: "Coletar séries temporais completas mostrando ação da xApp mitigando degradação de KPIs.",
  },
  {
    week: 24,
    campaignId: "c4",
    moduleId: "m8",
    title: "Campanha Monte Carlo, Rigor IEEE e Entrega do Projeto 3",
    estimatedHours: 15,
    deliverable: "Projeto 3 finalizado no GitHub com automação de 15+ seeds, gráficos IEEE (CCDF/IC 95%) e rascunho de metodologia.",
    masteryCriterion: "Qualquer pesquisador externo consegue clonar o repositório e reproduzir os mesmos gráficos estatísticos.",
    projectId: "p3",
  },
];

export const PHASE4_MISSIONS = [
  // Semana 19
  createMission({
    id: "w19-m1",
    week: 19,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m7",
    title: "Anatomia da xApp no O-RAN SC (Docker, RMR, SDL e ASN.1)",
    description:
      "Dominar a estrutura de software de uma xApp: descritor JSON, App Manager, `ricxappframe`, mensageria RMR e Redis SDL.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Compreender o ciclo de inicialização, registro, assinatura E2 e leitura/escrita em memória SDL de uma xApp.",
    theoryContent: [
      "Descritor `config-file.json`, variáveis RMR e Dockerfile da xApp.",
      "`ricxappframe` (Python) para prototipação rápida vs C++ para latências extremas.",
      "Noções de codificação/decodificação ASN.1 em mensagens E2AP/E2SM.",
    ],
    references: [
      { refId: "oranScRepos", detail: "o-ran-sc/ric-plt-xapp-frame-py — Guias e exemplos" },
      { refId: "openranGym", detail: "Tutoriais de implantação de xApps" },
    ],
    practicalActivity:
      "Analisar um `config-file.json` e o `Dockerfile` de uma xApp exemplo da O-RAN SC listando portas RMR, mensagens assinadas e namespace SDL.",
    exercise:
      "Explicar o papel do campo `messaging.rxMessages` e `txMessages` no descritor da xApp.",
    completionCriterion:
      "Anatomia documentada e quiz aprovado.",
    estimatedMinutes: 165,
    skillIds: ["xapp-dev", "oran-sc", "docker"],
    prereqMissionIds: ["w18-m4"],
    quiz: [
      createQuestion(
        "w19-m1-q1",
        "Para que serve o arquivo `config-file.json` (xApp descriptor) ao implantar uma xApp no Near-RT RIC da O-RAN SC?",
        [
          "Armazena os pesos da rede neural em texto puro.",
          "Declara metadados, portas, tipos de mensagem RMR (rx/tx) e controles consumidos pelo App Manager e Routing Manager.",
          "Substitui o código Python da xApp.",
          "Configura o kernel da placa de vídeo.",
        ],
        1,
        "O descritor informa ao App Manager e ao Routing Manager como rotear mensagens RMR e gerenciar a xApp.",
      ),
      createQuestion(
        "w19-m1-q2",
        "Por que usar Python (`ricxappframe`) combinado com ONNX Runtime em vez de escrever toda a rede neural em C++ puro na fase de pesquisa?",
        [
          "Combina prototipação ágil e ecossistema de IA em Python com motor de inferência C++ otimizado do ONNX Runtime.",
          "Porque C++ não suporta multiplicação de matrizes.",
          "Porque RMR não existe em C++.",
          "Porque Redis só aceita strings Python.",
        ],
        0,
        "Python agiliza engenharia de estado/experimentos enquanto ONNX Runtime entrega inferência em milissegundos.",
      ),
    ],
  }),
  createMission({
    id: "w19-m2",
    week: 19,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m7",
    title: "Construção da xApp Containerizada com Modelo ONNX Embarcado",
    description:
      "Construir e rodar uma xApp Python em container Docker simulando recepção de mensagens e executando inferência ONNX < 5 ms.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Integrar o modelo ONNX treinado no Projeto 2 ao callback de mensagens da xApp respeitando o orçamento Near-RT.",
    theoryContent: [
      "Estrutura de `RMRXapp` / handler de callbacks em `ricxappframe`.",
      "Carregamento único da sessão `onnxruntime.InferenceSession` na inicialização (nunca dentro do callback!).",
    ],
    references: [
      { refId: "oranScRepos", detail: "Exemplos RMRXapp em xapp-frame-py" },
    ],
    practicalActivity:
      "Criar container Docker da xApp em Python recebendo payloads simulados (RMR ou mock local), atualizando janela de estado, rodando o `.onnx` do Projeto 2 e medindo latência interna por mensagem.",
    exercise:
      "Verificar o impacto de instanciar a sessão ONNX fora vs dentro do callback.",
    completionCriterion:
      "Container funcionando e latência média + p99 interna < 5 ms.",
    estimatedMinutes: 220,
    skillIds: ["xapp-dev", "docker", "stat-eval"],
    prereqMissionIds: ["w19-m1"],
    quiz: [
      createQuestion(
        "w19-m2-q1",
        "Por que a `InferenceSession` do ONNX Runtime deve ser inicializada uma única vez no startup da xApp e não a cada mensagem recebida?",
        [
          "Porque carregar o grafo e alocar buffers a cada mensagem adicionaria dezenas de milissegundos, estourando o orçamento Near-RT.",
          "Porque o arquivo `.onnx` é apagado após a primeira leitura.",
          "Porque o Docker reinicia se chamar duas vezes.",
          "Porque o SDL impede múltiplas sessões.",
        ],
        0,
        "Inicializar a sessão no startup mantém a inferência por callback na casa de sub-milissegundo a poucos milissegundos.",
      ),
    ],
  }),
  createMission({
    id: "w19-m3",
    week: 19,
    daySlot: 3,
    campaignId: "c4",
    moduleId: "m7",
    title: "Revisão: Orçamento de Latência & Estado Compartilhado na xApp",
    description:
      "Consolidar boas práticas de engenharia em tempo quase-real para xApps antes de integrar rApps e A1.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Identificar gargalos de I/O, serialização e alocação dentro do laço da xApp.",
    theoryContent: [
      "Orçamento de tempo ponta a ponta: O-DU -> E2 -> E2Term -> RMR -> xApp -> RMR -> E2 -> O-DU.",
    ],
    references: [
      { refId: "openranGym", detail: "Arquitetura de execução de xApps" },
    ],
    practicalActivity:
      "Profile rápido do loop de callback da sua xApp identificando quanto tempo vai para parsing vs inferência ONNX.",
    exercise:
      "Responder sem consulta ao quiz de revisão.",
    completionCriterion:
      "Quiz aprovado e breakdown de latência registrado.",
    estimatedMinutes: 90,
    skillIds: ["xapp-dev", "near-rt-ric"],
    prereqMissionIds: ["w19-m2"],
    quiz: [
      createQuestion(
        "w19-m3-q1",
        "Se o ciclo máximo desejado do laço E2 for 20 ms e o transporte ida-e-volta consumir 8 ms, quanto resta de orçamento total para E2Term, RMR e lógica interna da xApp?",
        ["28 ms", "12 ms", "100 ms", "0,1 ms"],
        1,
        "O tempo de processamento dentro do Near-RT RIC e da xApp soma-se ao atraso de rede E2, sobrando no máximo 12 ms neste cenário.",
      ),
    ],
  }),

  // Semana 20
  createMission({
    id: "w20-m1",
    week: 20,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m7",
    title: "Arquitetura de rApps, O1/VES e Políticas A1-PMS",
    description:
      "Compreender como microsserviços no Non-RT RIC consomem telemetria histórica e publicam políticas JSON via A1.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Projetar uma rApp REST/HTTP que traduz análise de longo prazo em políticas A1 acionáveis para xApps.",
    theoryContent: [
      "Non-RT RIC (O-RAN SC / ONAP): A1 Policy Management Service (A1-PMS).",
      "Coleta de eventos via O1/VES (Virtual Event Streaming).",
      "Ciclo de retreinamento e atualização de metas de SLA sem reiniciar a RAN.",
    ],
    references: [
      { refId: "oranSpecs", detail: "O-RAN.WG2.A1GAP e O-RAN.WG2.AIML" },
      { refId: "oranScRepos", detail: "Serviços REST e esquemas A1" },
    ],
    practicalActivity:
      "Definir os endpoints REST e o contrato JSON A1 entre uma rApp e a xApp desenvolvida na Semana 19.",
    exercise:
      "Especificar como a xApp deve reagir caso receba uma política A1 com `target_urllc_latency_ms` mais restritivo.",
    completionCriterion:
      "Contrato REST/JSON documentado e quiz aprovado.",
    estimatedMinutes: 160,
    skillIds: ["rapp-dev", "rest-api", "iface-a1", "non-rt-ric"],
    prereqMissionIds: ["w19-m3"],
    quiz: [
      createQuestion(
        "w20-m1-q1",
        "Qual formato e protocolo predominam na comunicação de serviços e políticas A1 entre componentes do Non-RT RIC / rApps e o Near-RT RIC?",
        ["HTTP REST com payloads JSON validados por JSON Schema", "CPRI bruto em camada física", "Assembly x86", "Bitstreams HARQ"],
        0,
        "rApps atuam como microsserviços cloud-native comunicando políticas estruturadas via APIs REST/JSON (A1-PMS).",
      ),
    ],
  }),
  createMission({
    id: "w20-m2",
    week: 20,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m7",
    title: "Integração Prática: rApp FastAPI -> Política A1 -> xApp Adaptativa",
    description:
      "Desenvolver uma rApp REST em Python (FastAPI/Flask) que publica políticas JSON dinâmicas consumidas pela xApp em tempo real.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Implementar o controle hierárquico de dois laços (Non-RT + Near-RT) em containers conectados.",
    theoryContent: [
      "Criação de API REST com validação automática (FastAPI/Pydantic ou Flask).",
      "Adaptação dinâmica de pesos/limiares dentro da xApp ao receber nova política A1.",
    ],
    references: [
      { refId: "oranSpecs", detail: "O-RAN.WG2.A1GAP" },
    ],
    practicalActivity:
      "Subir rApp FastAPI e xApp via Docker Compose; enviar uma política JSON (`max_prb_ratio` / `target_latency_ms`) da rApp para a xApp e registrar logs comprovando alteração imediata no comportamento de controle.",
    exercise:
      "Testar envio de política inválida (ex.: razão > 1.0) garantindo rejeição HTTP 422/400 com mensagem clara.",
    completionCriterion:
      "Fluxo rApp -> xApp demonstrado em logs reproduzíveis.",
    estimatedMinutes: 200,
    skillIds: ["rapp-dev", "rest-api", "xapp-dev", "docker"],
    prereqMissionIds: ["w20-m1"],
    quiz: [
      createQuestion(
        "w20-m2-q1",
        "Por que validar o JSON de política A1 com um schema estrito antes de aplicá-lo na xApp?",
        [
          "Para evitar que valores fora de faixa (ex.: fração negativa ou acima de 100% de PRBs) corrompam a execução do controle na RAN.",
          "Porque JSON não suporta números negativos.",
          "Para acelerar a transmissão de rádio na O-RU.",
          "Porque Docker exige Pydantic.",
        ],
        0,
        "Políticas malformadas ou fora de domínio podem provocar comportamento inseguro; validação de schema na fronteira protege o Near-RT RIC.",
      ),
    ],
  }),
  createMission({
    id: "w20-m3",
    week: 20,
    daySlot: 3,
    campaignId: "c4",
    moduleId: "m7",
    title: "C++ Essencial de Apoio (Parte 1): Sintaxe Básica, Ponteiros e Compilação",
    description:
      "Aprender de forma objetiva e sem exageros o mínimo de C++ necessário para ler e adaptar scripts de simulação no NS-3.",
    type: "secondary",
    xpCategory: "exercise",
    learningObjective:
      "Ler arquivos `.cc`/`.h`, entender headers, referências, `std::vector` e compilação básica com `g++`/CMake sem transformar C++ no foco da pesquisa.",
    theoryContent: [
      "Apoio leve (não é foco principal): estrutura `.h` vs `.cc`, tipos estáticos, `std::vector`, `std::string`, referências `&` e ponteiros.",
      "Como ler mensagens de erro de compilação do `g++` e parâmetros CMake.",
    ],
    references: [
      { refId: "ns3Docs", detail: "ns-3 Tutorial — Introdução conceitual ao C++ usado nos scripts" },
    ],
    practicalActivity:
      "Escrever e compilar com `g++` um programa C++ de ~40 linhas simulando uma pequena lista de UEs em `std::vector<double>` e calculando média de SINR.",
    exercise:
      "Identificar a diferença entre passagem por valor e passagem por referência constante (`const std::vector<double>&`) ao ler código de exemplo do NS-3.",
    completionCriterion:
      "Código mínimo compilado com `g++` sem warnings e leitura básica de headers compreendida.",
    estimatedMinutes: 135,
    skillIds: ["cpp"],
    prereqMissionIds: ["w20-m1"],
    quiz: [
      createQuestion(
        "w20-m3-q1",
        "Ao ler cenários C++ do NS-3, por que funções recebem objetos grandes como `const std::string&`?",
        [
          "Para evitar copiar toda a estrutura na memória garantindo que a função não altere o original.",
          "Porque C++ não aceita strings sem `&`.",
          "Para transformar a variável em código Python.",
          "Para rodar automaticamente na GPU.",
        ],
        0,
        "Referência constante (`const &`) evita cópia cara de memória mantendo segurança contra mutação.",
      ),
    ],
  }),

  // Semana 21
  createMission({
    id: "w21-m1",
    week: 21,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m7",
    title: "C++ Pragmático no NS-3 (`Ptr<T>`, Callbacks & Arquitetura de Eventos)",
    description:
      "Compreender os padrões idiomáticos do NS-3 (eventos discretos, `Node`, `Ptr<T>`, `Config`, `Trace Sources`) usando C++ apenas como ferramenta de apoio.",
    type: "main",
    xpCategory: "reading",
    learningObjective:
      "Entender o modelo de eventos discretos do NS-3 e localizar rapidamente onde alterar topologia, mobilidade e coleta de KPIs em scripts C++.",
    theoryContent: [
      "Simulação orientada a eventos discretos (`Simulator::Schedule`, `Simulator::Run`).",
      "Apoio leve C++ no NS-3: smart pointer `Ptr<Node>`, `CreateObject<>()`, `CommandLine` e `Config::Connect` / Trace Sources.",
      "Diferença prática entre a base `5G-LENA` (`cttc-lena/nr`) e o fork `ns-3-mmwave` usado pelo `ns-O-RAN` (para escolher o caminho do experimento sem atrito).",
    ],
    references: [
      { refId: "ns3Docs", detail: "ns-3 Tutorial & 5G-LENA Overview" },
      { refId: "wineslabRepos", detail: "Comparação ns-o-ran-ns3-mmwave vs cttc-lena/nr" },
    ],
    practicalActivity:
      "Inspecionar um script de exemplo 5G no repositório do NS-3 / 5G-LENA / ns-o-ran-ns3-mmwave identificando gNBs, UEs, modelo de canal 3GPP TR 38.901 e callbacks de rastreamento.",
    exercise:
      "Mapear quais flags `CommandLine` permitem variar número de UEs e semente aleatória (`RngSeedManager`) sem recompilar o C++.",
    completionCriterion:
      "Anatomia do script NS-3 mapeada e compatibilidade entre módulos compreendida.",
    estimatedMinutes: 170,
    skillIds: ["cpp", "ns3", "fiveg-lena"],
    prereqMissionIds: ["w20-m2", "w20-m3"],
    quiz: [
      createQuestion(
        "w21-m1-q1",
        "Qual ferramenta do NS-3 permite passar número de UEs ou semente aleatória ao cenário C++ no momento da execução sem recompilar o binário?",
        ["CommandLine", "RMR", "Pickle", "Grafana"],
        0,
        "`CommandLine cmd; cmd.AddValue(...)` expõe argumentos de CLI no executável NS-3, essencial para campanhas Monte Carlo.",
      ),
      createQuestion(
        "w21-m1-q2",
        "Qual cuidado arquitetural é importante ao planejar experimentos integrando NS-3 e Open RAN?",
        [
          "Saber que o `ns-O-RAN` oficial da Northeastern (`wineslab/ns-o-ran-ns3-mmwave`) baseia-se em um fork do `ns-3-mmwave`, diferente do módulo `5G-LENA` (`cttc-lena/nr`).",
          "Ambos são exatamente os mesmos arquivos sem nenhuma diferença.",
          "NS-3 roda apenas no navegador.",
          "5G-LENA não implementa NR.",
        ],
        0,
        "Entender essa distinção evita perder tempo tentando acoplar diretamente código feito para `ns-3-mmwave` no `5G-LENA` sem adaptação.",
      ),
    ],
  }),
  createMission({
    id: "w21-m2",
    week: 21,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m7",
    title: "Compilação & Cenário 5G Multi-Célula no NS-3",
    description:
      "Compilar o simulador NS-3 em ambiente adequado (ex.: container Docker Ubuntu 22.04 para compatibilidade com toolchains C++ antigos) e rodar cenário multi-célula.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Executar simulação 5G multi-usuário com 3 gNBs e 15 UEs móveis extraindo vazão e atraso.",
    theoryContent: [
      "Uso de container Docker Ubuntu 22.04 para compilar NS-3/ns-O-RAN sem conflitos de GCC moderno.",
      "Configuração de canal 3GPP Urban Macro (UMa), mobilidade e coleta via `FlowMonitor` / traces.",
    ],
    references: [
      { refId: "ns3Docs", detail: "Building ns-3 & 5G-LENA Getting Started" },
      { refId: "lena5gRepo", detail: "cttc-lena/nr" },
    ],
    practicalActivity:
      "Compilar o NS-3 com suporte ao módulo 5G escolhido (preferencialmente dentro de container Ubuntu 22.04 para evitar quebras com GCC mais novo), executar cenário com 3 gNBs e 15 UEs móveis e salvar logs estruturados de KPIs.",
    exercise:
      "Executar o mesmo cenário com 2 sementes distintas (`--RngRun=1` e `--RngRun=2`) e comparar a vazão média.",
    completionCriterion:
      "Simulação compilada e executando sem erros gerando logs CSV/TXT estruturados.",
    estimatedMinutes: 230,
    skillIds: ["ns3", "fiveg-lena", "cpp", "docker"],
    prereqMissionIds: ["w21-m1"],
    quiz: [
      createQuestion(
        "w21-m2-q1",
        "Por que recomenda-se rodar builds de versões consolidadas de `ns-O-RAN` / `e2sim` dentro de um container Docker Ubuntu 22.04 em máquinas com SO mais recente?",
        [
          "Para garantir compilador GCC/CMake compatível com as versões testadas pelo projeto, evitando erros de compilação sem perder desempenho de CPU.",
          "Porque Docker melhora o sinal Wi-Fi físico.",
          "Porque C++ não funciona fora de containers.",
          "Para evitar usar Git.",
        ],
        0,
        "Simuladores acadêmicos C++ frequentemente falham em compiladores muito novos (ex.: GCC 15); Docker fixa o toolchain compatível com overhead mínimo.",
      ),
    ],
  }),
  createMission({
    id: "w21-m3",
    week: 21,
    daySlot: 3,
    campaignId: "c4",
    moduleId: "m7",
    title: "Revisão do Módulo 7 & Prévia do Boss 5 (Engenheiro do RIC)",
    description:
      "Revisar engenharia de xApps, rApps/A1, ONNX e cenário NS-3 preparando o desafio do Boss 5.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Assegurar integração sólida entre camada de aplicação (xApp/rApp) e base de simulação antes da ponte E2 real.",
    theoryContent: [
      "Checklist da xApp (Docker + RMR + SDL + ONNX), rApp (REST + A1) e script NS-3 parametrizável.",
    ],
    references: [
      { refId: "oranScRepos", detail: "Revisão xapp-frame-py" },
      { refId: "ns3Docs", detail: "Revisão tutorial ns-3" },
    ],
    practicalActivity:
      "Validar que suas imagens Docker e scripts de simulação executam de forma limpa com um README de comandos.",
    exercise:
      "Responder sem consulta ao quiz de revisão do Módulo 7.",
    completionCriterion:
      "Quiz >= 70% e checklist validado.",
    estimatedMinutes: 90,
    skillIds: ["xapp-dev", "rapp-dev", "ns3"],
    prereqMissionIds: ["w21-m2"],
    quiz: [
      createQuestion(
        "w21-m3-q1",
        "Qual componente permite variar o comportamento de uma xApp sem reconstruir sua imagem Docker nem reiniciar o simulador NS-3?",
        [
          "Publicação de nova política declarativa via interface A1 pela rApp.",
          "Alteração manual do código C++ do NS-3.",
          "Reinstalação do sistema operacional.",
          "Troca da placa de vídeo.",
        ],
        0,
        "Políticas A1 atualizam parâmetros/metas em tempo de execução no Near-RT RIC e nas xApps inscritas.",
      ),
    ],
  }),

  // Semana 22
  createMission({
    id: "w22-m1",
    week: 22,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m8",
    title: "Arquitetura do ns-O-RAN e Integração E2 (Lacava et al., 2023)",
    description:
      "Estudar o artigo `ns-O-RAN` e entender como o NS-3 se comporta como nó E2 real frente a um Near-RT RIC.",
    type: "main",
    xpCategory: "paper",
    learningObjective:
      "Compreender a ponte `e2sim` / `sim-ns3-o-ran-e2`, serialização ASN.1 de E2SM-KPM/RC e transporte SCTP entre simulador e RIC.",
    theoryContent: [
      "Arquitetura do `ns-O-RAN`: `o-ran-e2sim`, `ns-o-ran-ns3-mmwave` e `sim-ns3-o-ran-e2`.",
      "Codificação ASN.1 de relatórios KPM periódicos e decodificação de comandos RC.",
      "Alternativa leve em máquina local: `ns-o-ran-gym` ou comparação com `FlexRIC` quando Kubernetes da O-RAN SC for pesado demais.",
    ],
    references: [
      { refId: "lacava2023", detail: "arXiv:2305.06906 — ns-O-RAN: Simulating O-RAN 5G Systems in ns-3 (corrigido)" },
      { refId: "wineslabRepos", detail: "wineslab/ns-o-ran-ns3-mmwave, o-ran-e2sim e ns-o-ran-gym" },
    ],
    practicalActivity:
      "Mapear o caminho de um pacote/métrica desde os callbacks MAC/RLC/PDCP no NS-3 até a chegada na xApp dentro do Near-RT RIC.",
    exercise:
      "Listar os 4 repositórios que compõem o ecossistema `ns-O-RAN` e o papel de cada um.",
    completionCriterion:
      "Fluxo técnico documentado e quiz aprovado.",
    estimatedMinutes: 175,
    skillIds: ["ns-o-ran", "iface-e2", "e2sm-kpm", "e2sm-rc"],
    prereqMissionIds: ["w21-m3"],
    quiz: [
      createQuestion(
        "w22-m1-q1",
        "Qual biblioteca atua dentro do processo do NS-3 no `ns-O-RAN` para emular o agente E2 e conversar via SCTP/ASN.1 com o Near-RT RIC?",
        ["e2sim (adaptado pela WiNES Lab)", "Pandas", "Scikit-learn", "Matplotlib"],
        0,
        "O módulo `o-ran-e2sim` implementa a terminação E2 simulada ligada às métricas e controles internos do NS-3.",
      ),
      createQuestion(
        "w22-m1-q2",
        "Por que é importante conhecer também `ns-o-ran-gym` e o papel do `FlexRIC` em máquinas individuais de pesquisa?",
        [
          "Porque a implantação completa do Near-RT RIC em Kubernetes pode consumir muita memória e complexidade, enquanto bridges leves aceleram iteração experimental.",
          "Porque Kubernetes proíbe simulações de rádio.",
          "Porque `ns-o-ran-gym` substitui Python por Fortran.",
          "Porque o FlexRIC elimina a interface E2.",
        ],
        0,
        "Wrappers Gymnasium e alternativas leves como FlexRIC reduzem atrito de infraestrutura quando o foco é validar algoritmos de controle.",
      ),
    ],
  }),
  createMission({
    id: "w22-m2",
    week: 22,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m8",
    title: "Setup e Exemplo Nativo ns-O-RAN + Near-RT RIC + Telemetria",
    description:
      "Subir o ambiente de co-simulação ns-O-RAN + Near-RT RIC em Docker e verificar a chegada de mensagens KPM.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Operar a pilha de co-simulação de ponta a ponta e diagnosticar falhas de conexão SCTP/E2 e telemetria.",
    theoryContent: [
      "Ordem correta de build: `o-ran-e2sim` -> `ns-o-ran-ns3-mmwave` + `oran-interface`.",
      "Verificação de handshake `E2 Setup Request / Response` e logs de `RIC Indication`.",
      "Pipelines de observabilidade (InfluxDB/Telegraf/Grafana ou SQLite datalake).",
    ],
    references: [
      { refId: "openranGym", detail: "Guias oficiais de instalação ns-O-RAN" },
      { refId: "wineslabRepos", detail: "Instruções de build e exemplos KPM" },
    ],
    practicalActivity:
      "Subir o ambiente de co-simulação seguindo os guias do OpenRAN Gym (em Docker), rodar o exemplo nativo de coleta KPM e capturar nos logs a chegada periódica das indicações E2SM-KPM.",
    exercise:
      "Visualizar ou tabular os KPIs coletados (throughput, PRBs, SINR) ao longo da execução exemplo.",
    completionCriterion:
      "Handshake E2 e fluxo periódico E2SM-KPM comprovados em logs.",
    estimatedMinutes: 240,
    skillIds: ["ns-o-ran", "oran-sc", "docker", "e2sm-kpm"],
    prereqMissionIds: ["w22-m1"],
    quiz: [
      createQuestion(
        "w22-m2-q1",
        "Se o simulador NS-3 iniciar mas o Near-RT RIC não registrar `E2 Setup Request`, qual é a primeira checagem diagnóstica recomendada?",
        [
          "Verificar IP/porta SCTP do E2 Termination e se os containers estão na mesma rede virtual.",
          "Alterar o fator gamma do PPO.",
          "Reescrever o Pandas.",
          "Mudar a fonte CSS da página.",
        ],
        0,
        "A comunicação E2 usa SCTP; endereçamento incorreto, porta bloqueada ou redes Docker isoladas impedem o E2 Setup.",
      ),
    ],
  }),

  // Semana 23
  createMission({
    id: "w23-m1",
    week: 23,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m8",
    title: "Laço Fechado no Projeto 3 (NS-3 <-> E2 <-> RIC <-> xApp)",
    description:
      "Conectar sua xApp inteligente ao ambiente ns-O-RAN fechando o ciclo KPM -> Inferência -> E2SM-RC em cenário multi-célula.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Executar controle em laço fechado real entre simulação 5G e xApp sem gargalos de I/O ou dessincronização.",
    theoryContent: [
      "Sincronismo entre relógio de simulação (NS-3) e tempo de inferência da xApp.",
      "Prevenção de gargalos de disco/logging durante execuções longas.",
      "Adaptação de observações KPM reais do simulador ao formato esperado pela política.",
    ],
    references: [
      { refId: "lacava2023", detail: "Seção de validação em laço fechado" },
      { refId: "lacava2024", detail: "Arquitetura end-to-end da xApp no ns-O-RAN" },
    ],
    practicalActivity:
      "Conectar sua xApp ao `ns-O-RAN` para controlar Traffic Steering ou RAN Slicing em laço fechado e validar comandos `E2SM-RC` chegando ao simulador.",
    exercise:
      "Registrar uma série temporal mostrando degradação inicial seguida de recuperação após ação da xApp.",
    completionCriterion:
      "Controle em laço fechado operacional com evidência de comandos RC aplicados no NS-3.",
    estimatedMinutes: 240,
    skillIds: ["ns-o-ran", "xapp-dev", "e2sm-rc", "e2sm-kpm"],
    prereqMissionIds: ["w22-m2"],
    quiz: [
      createQuestion(
        "w23-m1-q1",
        "O que acontece se uma xApp imprimir logs pesados síncronos ou gravar arquivos grandes em disco a cada mensagem de 10 ms durante a co-simulação?",
        [
          "Pode gerar gargalo de I/O e atrasar a resposta `E2SM-RC`, dessincronizando ou degradando a ação de controle.",
          "Melhora a precisão do modelo ONNX.",
          "Duplica a largura de banda da portadora.",
          "Zera a perda de pacotes no canal.",
        ],
        0,
        "I/O síncrono excessivo no caminho crítico aumenta a latência de cauda da xApp.",
      ),
    ],
  }),
  createMission({
    id: "w23-m2",
    week: 23,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m8",
    title: "Testes de Estresse Multi-Carga (15, 30 e 45 UEs)",
    description:
      "Submeter o sistema integrado a variação de densidade de usuários e verificar estabilidade da interface E2 e da xApp.",
    type: "practice",
    xpCategory: "exercise",
    learningObjective:
      "Avaliar escalabilidade computacional e degradação graciosa do sistema sob carga crescente.",
    theoryContent: [
      "Análise de escalabilidade: como tempo de parsing KPM e inferência variam com número de UEs.",
      "Monitoramento de perda de mensagens E2 ou aumento da latência de controle sob 45 UEs.",
    ],
    references: [
      { refId: "lacava2024", detail: "Avaliação sob diferentes densidades de UEs" },
    ],
    practicalActivity:
      "Rodar testes de estresse com 15, 30 e 45 UEs no cenário do Projeto 3 medindo latência do loop da xApp, throughput e estabilidade E2.",
    exercise:
      "Tabular latência p50 e p99 do ciclo de controle da xApp em função do número de UEs.",
    completionCriterion:
      "Tabela de escalabilidade e logs de estresse sem queda de conexão E2.",
    estimatedMinutes: 190,
    skillIds: ["ns-o-ran", "stat-eval", "xapp-dev"],
    prereqMissionIds: ["w23-m1"],
    quiz: [
      createQuestion(
        "w23-m2-q1",
        "Por que testar o protótipo com 15, 30 e 45 UEs em vez de apenas um cenário fixo leve?",
        [
          "Para verificar tanto o ganho em regime congestionado quanto a escalabilidade temporal da xApp com mais observações por indicação.",
          "Porque o NS-3 não aceita menos de 15 UEs.",
          "Apenas para encher tabelas no artigo.",
          "Para alterar a numerologia automaticamente.",
        ],
        0,
        "Avaliações científicas exigem testar baixa carga, carga moderada e saturação, além do custo computacional crescente.",
      ),
    ],
  }),

  // Semana 24 — Projeto 3 & Fechamento
  createMission({
    id: "w24-m1",
    week: 24,
    daySlot: 1,
    campaignId: "c4",
    moduleId: "m8",
    title: "Projeto 3 — Campanha Experimental Monte Carlo (15+ Sementes)",
    description:
      "Automatizar via Bash/Python a execução de 15+ sementes independentes comparando sua xApp contra a baseline padrão do 3GPP.",
    type: "practice",
    xpCategory: "practice",
    learningObjective:
      "Construir pipeline experimental automatizado garantindo independência estatística e reprodutibilidade total.",
    theoryContent: [
      "Automação de campanhas Monte Carlo fixando `RngRun` / seeds no NS-3.",
      "Comparação justa contra padrão 3GPP (ex.: Handover A3-RSRP ou escalonador Proportional Fair).",
    ],
    references: [
      { refId: "lacava2024", detail: "Avaliação estatística e baselines 3GPP" },
    ],
    practicalActivity:
      "Escrever script de automação rodando >= 15 sementes para sua xApp e >= 15 sementes para a baseline 3GPP, consolidando todos os CSVs gerados.",
    exercise:
      "Verificar se nenhuma semente falhou silenciosamente ou produziu logs truncados.",
    completionCriterion:
      "Dataset completo das 30+ execuções (xApp + baseline) coletado e verificado.",
    estimatedMinutes: 230,
    skillIds: ["reproducibility", "stat-eval", "ns-o-ran"],
    prereqMissionIds: ["w23-m2"],
    quiz: [
      createQuestion(
        "w24-m1-q1",
        "Qual é o propósito de executar 15 a 30 sementes independentes em uma campanha de simulação no NS-3?",
        [
          "Quantificar a variabilidade estocástica de canal/mobilidade e construir intervalos de confiança de 95% válidos.",
          "Aumentar o tempo do vídeo de apresentação.",
          "Substituir a interface E2.",
          "Evitar o uso de gráficos.",
        ],
        0,
        "Uma única simulação pode ser sorte da semente; múltiplas sementes permitem inferência estatística rigorosa.",
      ),
    ],
  }),
  createMission({
    id: "w24-m2",
    week: 24,
    daySlot: 2,
    campaignId: "c4",
    moduleId: "m8",
    title: "Análise Estatística IEEE (IC 95%, CCDF, 5º/99º Percentis)",
    description:
      "Processar os logs da campanha gerando gráficos científicos com intervalos de confiança de 95% e CCDF de cauda.",
    type: "practice",
    xpCategory: "exercise",
    learningObjective:
      "Produzir figuras em padrão IEEE evidenciando ganhos médios, usuários de borda (5º percentil), latência de cauda (99º percentil) e custo da xApp.",
    theoryContent: [
      "Cálculo de intervalo de confiança de 95% (t-Student / bootstrap).",
      "Gráficos obrigatórios: CCDF de latência PDCP, Throughput médio e 5º percentil, taxa de ping-pong/perda e latência de inferência da xApp.",
    ],
    references: [
      { refId: "lacava2024", detail: "Figuras e métricas de avaliação em IEEE TMC" },
    ],
    practicalActivity:
      "Criar script Python que lê os logs da campanha Monte Carlo e gera todas as figuras finais em PDF/PNG 300 DPI com barras de erro (IC 95%) e CCDF.",
    exercise:
      "Redigir a legenda interpretativa de cada gráfico destacando onde a diferença é estatisticamente significativa.",
    completionCriterion:
      "Conjunto completo de gráficos IEEE gerado automaticamente a partir dos dados brutos.",
    estimatedMinutes: 190,
    skillIds: ["stat-eval", "python-sci", "reproducibility"],
    prereqMissionIds: ["w24-m1"],
    quiz: [
      createQuestion(
        "w24-m2-q1",
        "Quando duas barras apresentam intervalos de confiança de 95% amplamente sobrepostos, o que um revisor rigoroso conclui?",
        [
          "Que não há evidência estatística forte de superioridade consistente apenas com aquela média.",
          "Que o algoritmo é 10x mais rápido.",
          "Que a semente aleatória deve ser descartada manualmente.",
          "Que o Docker falhou.",
        ],
        0,
        "ICs amplamente sobrepostos indicam que a diferença observada pode ser apenas ruído amostral, exigindo análise ou mais sementes.",
      ),
    ],
  }),
  createMission({
    id: "w24-m3",
    week: 24,
    daySlot: 3,
    campaignId: "c4",
    moduleId: "m8",
    title: "Entrega Final do Projeto 3 & Rascunho de Metodologia IEEE",
    description:
      "Empacotar código, Docker, scripts de reprodução, dataset e rascunho técnico para ingresso no mestrado e submissão futura.",
    type: "main",
    xpCategory: "project",
    learningObjective:
      "Entregar um artefato experimental completo que possa ser clonado e reproduzido integralmente por outro pesquisador.",
    theoryContent: [
      "Estrutura de artigo IEEE: Introdução, Trabalhos Relacionados, Modelo de Sistema/MDP, Arquitetura O-RAN, Avaliação Experimental e Conclusões.",
    ],
    references: [
      { refId: "lacava2024", detail: "Estrutura exemplar de artigo IEEE" },
      { refId: "polese2023", detail: "Posicionamento das lacunas científicas" },
    ],
    practicalActivity:
      "Finalizar repositório GitHub do Projeto 3 com Dockerfile/scripts reproduzíveis, dataset de resultados, gráficos finais e documento estendido das seções de Modelo de Sistema, Metodologia e Avaliação Experimental.",
    exercise:
      "Testar o comando completo de reprodução (`reproduce_results.sh` / `python evaluate.py`) gerando os mesmos gráficos.",
    completionCriterion:
      "Projeto 3 reproduzível do zero e rascunho metodológico completo.",
    estimatedMinutes: 210,
    skillIds: ["reproducibility", "ns-o-ran", "xapp-dev", "git"],
    prereqMissionIds: ["w24-m2"],
    quiz: [
      createQuestion(
        "w24-m3-q1",
        "Em um artigo IEEE de Open RAN, qual elemento na seção de Trabalhos Relacionados deixa mais clara a contribuição original da sua pesquisa?",
        [
          "Uma tabela comparativa confrontando os trabalhos existentes (escala, algoritmo, simulador/testbed, restrições) com o seu trabalho.",
          "Uma lista de links sem comentários.",
          "Um glossário de comandos do terminal.",
          "Cópia do resumo de 20 artigos sem síntese.",
        ],
        0,
        "Uma matriz comparativa evidencia objetivamente qual lacuna permanece aberta e o que sua solução resolve.",
      ),
    ],
  }),
  createMission({
    id: "w24-m4",
    week: 24,
    daySlot: 4,
    campaignId: "c4",
    moduleId: "m8",
    title: "Revisão Geral & Escolha da Linha de Pesquisa para o Mestrado",
    description:
      "Consolidar toda a trilha de 24 semanas e formalizar sua linha de pesquisa alvo para enfrentar o Boss Final.",
    type: "review",
    xpCategory: "review",
    learningObjective:
      "Sintetizar competências adquiridas e posicionar uma pergunta de pesquisa original entre as 5 frentes promissoras em O-RAN.",
    theoryContent: [
      "As 5 linhas de pesquisa: Mitigação de Conflitos entre xApps, Safe DRL em Slicing, Controle Hierárquico rApp-xApp, Sim-to-Real/Transferência e Segurança/Adversarial na E2.",
    ],
    references: [
      { refId: "polese2023", detail: "Desafios abertos de pesquisa" },
      { refId: "adamczyk2023", detail: "Pesquisa em conflitos" },
    ],
    practicalActivity:
      "Redigir uma proposta resumida de 1 página definindo problema, hipótese, baseline e métricas da sua pesquisa de mestrado.",
    exercise:
      "Responder ao quiz final integrando toda a jornada de 24 semanas.",
    completionCriterion:
      "Proposta de pesquisa redigida e revisão final aprovada.",
    estimatedMinutes: 120,
    skillIds: ["reproducibility", "oran-arch", "rl-core", "stat-eval"],
    prereqMissionIds: ["w24-m3"],
    quiz: [
      createQuestion(
        "w24-m4-q1",
        "Qual hábito de pesquisa protege melhor uma dissertação ou artigo em O-RAN contra falhas metodológicas?",
        [
          "Formular a partir do problema físico/escala de tempo O-RAN, comparar contra baselines 3GPP reais e reportar custo computacional + cauda (CCDF).",
          "Escolher o algoritmo de IA mais complexo possível antes de entender o problema.",
          "Rodar apenas uma única semente aleatória.",
          "Ignorar a diferença entre rApp e xApp.",
        ],
        0,
        "A maturidade científica começa no problema físico e na arquitetura O-RAN, validados com baselines fortes e estatística rigorosa.",
      ),
    ],
  }),
];
