// Personagem pixel art do pesquisador — matriz 24x27 composta por camadas.
// Baseado integralmente no sprite do repositório de referência, adaptado à jornada 5G/O-RAN/IA.

export const GRID_W = 24;
export const GRID_H = 27;

export const PALETTE = {
  k: "#17141f", // contorno/escuro
  s: "#e9b489", // pele
  S: "#d19a6e", // sombra da pele
  h: "#2a1c14", // cabelo escuro cacheado
  H: "#43301f", // brilho do cabelo
  e: "#201d2b", // olhos
  w: "#f8f8ff", // brilho do olho
  m: "#c96f5e", // boca
  n: "#262230", // camiseta preta (nível 1)
  y: "#d7dce8", // lente clara dos óculos
  p: "#46425a", // calça
  P: "#343048", // sombra da calça
  o: "#2a2635", // sapatos
  g: "#d4af37", // ouro
  G: "#f5e7b2", // ouro claro
  r: "#e63946", // rubi
  c: "#4cc9f0", // ciano (telas/telemetria O-RAN)
  f: "#7a5230", // café
  F: "#f0e6d2", // espuma
  N: "#c3bdd4", // cinza claro (caneca, base do laptop)
  x: "#00e07f", // verde terminal
  v: "#9b5de5", // violeta neural
  b: "#9a93ad", // hoodie principal (dinâmico por nível)
  B: "#6f6982", // sombra do hoodie (dinâmico)
  L: "#bcb6cb", // brilho do hoodie (dinâmico)
};

function makeLayer(top, rows) {
  const grid = Array.from({ length: GRID_H }, () => ".".repeat(GRID_W));
  rows.forEach((row, i) => {
    grid[top + i] = row;
  });
  return grid;
}

export const LAYERS = {
  skin: makeLayer(4, [
    "........ssssssss........",
    ".......ssssssssss.......",
    "......ssssssssssss......",
    "......ssssssssssss......",
    "......ssssssssssss......",
    "......ssssssssssss......",
    "......ssssssssssss......",
    ".......ssssssssss.......",
    "........ssSSSSss........",
  ]),
  hair: makeLayer(1, [
    ".........h.h.hh.........",
    "........hhhhhhhh........",
    ".......hhhhhhhhhh.......",
    "......hhhhhhhhhhhh......",
    "......hHHhhhhhhHHh......",
    "......hhhhhhhhhhhh......",
    "......hh........hh......",
    "......hh........hh......",
  ]),
  face: makeLayer(7, [
    "........................",
    "........ew....ew........",
    "...........mm...........",
  ]),
  glasses: makeLayer(7, [
    ".......kkk....kkk.......",
    "......kyyykkkkyyyk......",
    ".......kkk....kkk.......",
  ]),
  facial: makeLayer(9, [
    "..........h..h..........",
    "..........hhhh..........",
    "...........hh...........",
  ]),
  headset: makeLayer(2, [
    "........kkkkkkkk........",
    ".......k........k.......",
    "......k..........k......",
    "......k..........k......",
    "......k..........k......",
    ".....kkk........kkk.....",
    ".....kNk........kNk.....",
    ".....kkk........kkk.....",
  ]),
  tee: makeLayer(13, [
    "......nnnnkkkknnnn......",
    "....nnnnnnnnnnnnnnnn....",
    "....nnnnnnnnnnnnnnnn....",
    "....ssnnnnnnnnnnnnss....",
    "....ssnnnnnnnnnnnnss....",
    "....ssnnnnnnnnnnnnss....",
    "...ssnnnnnnnnnnnnnnss...",
  ]),
  hoodie: makeLayer(13, [
    "......bbbbkkkkbbbb......",
    "....bbbbbbbbbbbbbbbb....",
    "....bbbLLbbbbbbLLbbb....",
    "....bbbbbbbbbbbbbbbb....",
    "....bbbLLbbbbbbLLbbb....",
    "....BBbbbbbbbbbbbbBB....",
    "...sbbbbbbbbbbbbbbbbs...",
  ]),
  legs: makeLayer(20, [
    ".......pppp..pppp.......",
    ".......pppp..pppp.......",
    ".......PPPP..PPPP.......",
    "......oooo...oooo.......",
    "......oooo...oooo.......",
  ]),
  laptop: makeLayer(16, [
    "......kkkkkkkkkkkk......",
    "......kcgcggcgcgck......",
    "......kggccggccggk......",
    "....NNNNNNNNNNNNNNNN....",
  ]),
  coffee: makeLayer(8, [
    "....................N...",
    ".....................N..",
    "...................FFF..",
    "...................NNNk.",
    "...................NfNk.",
    "...................NNN..",
  ]),
  keyboard: makeLayer(14, [
    "..................kkkkkk",
    "..................kgcrcg",
    "..................kcggcr",
  ]),
  terminal: makeLayer(11, [
    "..kkkkkkkk..............",
    "..kxxx.x.k..............",
    "..kx.xx..k..............",
    "..kkkkkkkk..............",
  ]),
  antenna: makeLayer(0, [
    "..c.....................",
    "...c....................",
    "..cc....................",
  ]),
  neural: makeLayer(0, [
    "................v..c..v.",
    "...............c....v..c",
    "................c....vc.",
  ]),
  diagram: makeLayer(0, [
    ".................kkkk...",
    ".................kggk...",
    ".................kkkk...",
    "....................c...",
    "....................c...",
  ]),
  crown: makeLayer(0, [
    "........g..g..g.........",
    "........gGgGgGg.........",
    "........grggrgg.........",
  ]),
};

export function composeLayers(layerNames) {
  const grid = Array.from({ length: GRID_H }, () => Array(GRID_W).fill("."));
  for (const name of layerNames) {
    const layer = LAYERS[name];
    if (!layer) continue;
    layer.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch !== ".") grid[y][x] = ch;
      }
    });
  }
  return grid.map((row) => row.join(""));
}

export const LEVEL_STAGES = {
  1: {
    layers: ["skin", "hair", "glasses", "face", "facial", "tee", "legs"],
    quote: "Novato na bancada: toda pesquisa começa mapeando o primeiro sinal.",
  },
  2: {
    layers: ["skin", "hair", "glasses", "face", "facial", "hoodie", "legs", "antenna"],
    hoodie: { b: "#4a7dc9", B: "#3a639f", L: "#7fa5e0" },
    quote: "Aprendiz de Telecomunicações: PRBs, SINR e pilha 3GPP no radar!",
  },
  3: {
    layers: ["skin", "hair", "glasses", "face", "facial", "hoodie", "legs", "laptop", "antenna"],
    hoodie: { b: "#2fb3a8", B: "#238a82", L: "#66d0c7" },
    quote: "Engenheiro de Redes: scripts científicos calculando o espectro 5G.",
  },
  4: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "antenna"],
    hoodie: { b: "#7a5fd0", B: "#5f49a8", L: "#a08ae0" },
    quote: "Desenvolvedor de IA: NumPy, Pandas e pipelines livres de vazamento.",
  },
  5: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee"],
    hoodie: { b: "#2ecc71", B: "#22a258", L: "#74e39f" },
    quote: "Especialista em Machine Learning: rApp preditiva validada no tempo.",
  },
  6: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee", "keyboard"],
    hoodie: { b: "#38a3d1", B: "#247ba0", L: "#78d2f5" },
    quote: "Engenheiro de Open RAN: interfaces E2, A1, O1 e RIC dominadas.",
  },
  7: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee", "keyboard", "diagram"],
    hoodie: { b: "#5d5fef", B: "#4749bd", L: "#8f90ff" },
    quote: "Pesquisador em DRL: MDPs bem formulados vencem o slicing multi-serviço.",
  },
  8: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee", "keyboard", "neural"],
    hoodie: { b: "#8b2fd6", B: "#6c22a8", L: "#b26ae8" },
    aura: "violet",
    quote: "Arquiteto de xApps: ONNX abaixo de 5 ms e controle hierárquico A1/E2.",
  },
  9: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee", "terminal", "neural"],
    hoodie: { b: "#d63384", B: "#a82567", L: "#ea6fae" },
    aura: "violet-strong",
    quote: "Cientista de Redes: laço fechado no ns-O-RAN com rigor estatístico IEEE.",
  },
  10: {
    layers: ["skin", "hair", "glasses", "face", "facial", "headset", "hoodie", "legs", "laptop", "coffee", "terminal", "neural", "crown"],
    hoodie: { b: "#d4af37", B: "#a8872a", L: "#f0d878" },
    aura: "gold",
    quote: "Open RAN Master: pronto para o mestrado e publicações de alto impacto!",
  },
};
