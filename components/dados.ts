export type Tipo = "redes" | "youtube" | "cinema" | "espacos" | "design";
export type Peca = readonly [src: string, alt: string, w: number, h: number];

// `nome` titles the piece (a line said in it, its subject), `projeto` says what it is and for whom,
// `feito` what Handle did on it.
// `yt` plays from the client's own channel and only loads after the click.
// `foco` is what stays in frame when the still is cropped.
export type Obra = {
  id: string;
  nome: string;
  projeto: string;
  feito: string;
  tipo: Tipo;
  alto?: boolean;
  foco?: string;
  yt?: string;
  src?: string;
  pecas?: readonly Peca[];
};

export const tipos: readonly (readonly [Tipo, string])[] = [
  ["redes", "Redes sociais"],
  ["youtube", "YouTube"],
  ["cinema", "Cinema"],
  ["espacos", "Imóveis"],
  ["design", "Design"],
];

const local = (id: string) => `/trabalhos/${id}.mp4`;

// in this order wide (2 columns) and tall (1 column) pieces close every row of four
export const obras: readonly Obra[] = [
  {
    id: "show",
    nome: "Gato Galáctico Show",
    projeto: "Clipe musical da turnê de 2022",
    feito: "Edição de vídeo",
    tipo: "youtube",
    foco: "46% 30%",
    yt: "VjCzESI38OQ",
  },
  {
    id: "andro-tempo",
    nome: "“Em quanto tempo eu melhoro?”",
    projeto: "Reel para a AndroClinic",
    feito: "Corte, legenda e motion",
    tipo: "redes",
    alto: true,
    src: local("andro-tempo"),
  },
  {
    id: "meno-ano-novo",
    nome: "Recado de ano novo",
    projeto: "Reel para a Menopausa Cancelada",
    feito: "Corte, legenda e motion",
    tipo: "redes",
    alto: true,
    src: local("meno-ano-novo"),
  },
  {
    id: "machado",
    nome: "Machado Vivo!",
    projeto: "Curta-metragem, 2025",
    feito: "Edição do making of",
    tipo: "cinema",
    foco: "52% 30%",
    yt: "VdGxnlLyI3w",
  },
  {
    id: "design-avery",
    nome: "Linha AD PRO",
    projeto: "Três expositores de 1,80 m para a Avery Dennison",
    feito: "Design gráfico",
    tipo: "design",
    pecas: [
      ["avery-1", "Expositor AD PRO New Generation", 340, 1200],
      ["avery-2", "Expositor AD PRO Neo Metallic", 341, 1200],
      ["avery-3", "Expositor AD PRO Ceramic Studio", 340, 1200],
    ],
  },
  {
    id: "andro-roma",
    nome: "Direto do Coliseu, em Roma",
    projeto: "Anúncio para a AndroClinic",
    feito: "Corte, legenda e tela dividida",
    tipo: "redes",
    alto: true,
    src: local("andro-roma"),
  },
  {
    id: "pedra-sala",
    nome: "Do vazio ao decorado",
    projeto: "Vídeo de venda de um espaço corporativo",
    feito: "Captação, edição e antes e depois",
    tipo: "espacos",
    src: local("pedra"),
  },
  {
    id: "elvare",
    nome: "O manual do seu corpo",
    projeto: "Vídeo para a clínica Elvare",
    feito: "Edição e legenda",
    tipo: "redes",
    alto: true,
    yt: "QzabbElTeD0",
  },
  {
    id: "gato",
    nome: "A casa dos 10.000 post-its",
    projeto: "Vídeo do Gato Galáctico no YouTube",
    feito: "Edição e efeitos visuais",
    tipo: "youtube",
    foco: "82% 30%",
    yt: "kfRtCZJW_8w",
  },
  {
    id: "design-apro",
    nome: "Linha completa A-pro",
    projeto: "Quatro expositores de 1,80 m para a A-pro",
    feito: "Design gráfico",
    tipo: "design",
    pecas: [
      ["apro-1", "Expositor da linha Pro", 340, 1200],
      ["apro-2", "Expositor da linha Nano Carbon", 340, 1200],
      ["apro-3", "Expositor da linha Nano Ceramic", 340, 1200],
      ["apro-4", "Expositor da linha HP Metallic", 340, 1200],
    ],
  },
  {
    id: "andro-cidade",
    nome: "Cidade de 20 mil habitantes",
    projeto: "Reel para a AndroClinic",
    feito: "Corte, mapa animado e contagem",
    tipo: "redes",
    alto: true,
    src: local("andro-cidade"),
  },
  {
    id: "bigua",
    nome: "As Aventuras do Capitão Biguá",
    projeto: "Curta-metragem",
    feito: "Edição de vídeo",
    tipo: "cinema",
    foco: "56% 20%",
    yt: "yh8JXKg7rK8",
  },
  {
    id: "meno-live",
    nome: "“E os sintomas?”",
    projeto: "Corte de live da Menopausa Cancelada",
    feito: "Corte, legenda e motion",
    tipo: "redes",
    alto: true,
    src: local("meno-live"),
  },
  {
    id: "gato-short",
    nome: "Não pegar sem pedir",
    projeto: "Shorts do Gato Galáctico",
    feito: "Edição e legenda",
    tipo: "youtube",
    alto: true,
    yt: "R_3C706SCMs",
  },
  {
    id: "prisma",
    nome: "O Guerreiro Prismágico",
    projeto: "Episódio 15 da série Prismágicos no YouTube",
    feito: "Edição de vídeo",
    tipo: "youtube",
    foco: "40% 20%",
    yt: "Ouq1cpedRfY",
  },
  {
    id: "andro-milao",
    nome: "Em frente ao Duomo, em Milão",
    projeto: "Anúncio para a AndroClinic",
    feito: "Corte, legenda e tela dividida",
    tipo: "redes",
    alto: true,
    src: local("andro-milao"),
  },
  {
    id: "andro-lista",
    nome: "“Sou um caso perdido?”",
    projeto: "Reel para a AndroClinic",
    feito: "Corte, legenda e motion",
    tipo: "redes",
    alto: true,
    src: local("andro-lista"),
  },
  {
    id: "design-armis",
    nome: "Linha Elite",
    projeto: "Três boletins técnicos para a Armis",
    feito: "Design gráfico",
    tipo: "design",
    pecas: [
      ["armis-gloss", "Boletim técnico Elite Gloss", 777, 1100],
      ["armis-colors", "Boletim técnico Elite Colors", 777, 1100],
      ["armis-black", "Boletim técnico Elite Black", 777, 1100],
    ],
  },
];

// the five on the home page: one of each thing Handle does, two full rows
export const escolhidas = obras.slice(0, 5);

// one-colour logos in /clientes; the number is the width, in % of the row, that makes them look
// the same size
export const clientes: readonly (readonly [
  id: string,
  nome: string,
  w: number,
  h: number,
  largura: number,
])[] = [
  ["androclinic", "AndroClinic", 586, 160, 7.8],
  ["gato", "Gato Galáctico", 228, 200, 4.1],
  ["avery", "Avery Dennison", 491, 160, 6.8],
  ["menopausa", "Menopausa Cancelada", 608, 160, 8.4],
  ["machado", "Machado Vivo!", 640, 117, 8],
  ["armis", "Armis", 640, 119, 8.4],
  ["bigua", "Capitão Biguá", 341, 200, 5.3],
  ["apro", "A-pro", 611, 160, 6.6],
  ["prismagico", "O Guerreiro Prismágico", 640, 127, 8.6],
  ["elvare", "Elvare", 640, 99, 7.4],
];
