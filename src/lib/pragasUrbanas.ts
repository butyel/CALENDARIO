export type GrupoPra =
  | "inseto"
  | "roedor"
  | "aracnideo"
  | "ave"
  | "mamifero";

export interface PragaUrbana {
  id: string;
  nome: string;
  nomeCientifico?: string;
  grupo: GrupoPra;
  descricao: string;
  /** Intensidade mensal de Jan a Dez: 1 = atividade comum, 2 = alta, 3 = pico/alerta */
  intensidade: number[];
}

export interface Estacao {
  nome: string;
  meses: number[];
}

export const ESTACOES: Estacao[] = [
  { nome: "Verão", meses: [1, 2, 3] },
  { nome: "Outono", meses: [4, 5, 6] },
  { nome: "Inverno", meses: [7, 8, 9] },
  { nome: "Primavera", meses: [10, 11, 12] },
];

function estacaoDe(month: number): Estacao {
  return ESTACOES.find((e) => e.meses.includes(month)) ?? ESTACOES[0];
}

export function estacaoNomeDe(month: number): string {
  return estacaoDe(month).nome;
}

export function mesesDePico(praga: PragaUrbana, nivel = 3): number[] {
  return praga.intensidade
    .map((v, idx) => (v >= nivel ? idx + 1 : 0))
    .filter(Boolean);
}

export function mesesDeAlta(praga: PragaUrbana, nivel = 2): number[] {
  return praga.intensidade
    .map((v, idx) => (v >= nivel ? idx + 1 : 0))
    .filter(Boolean);
}

export const pragasUrbanas: PragaUrbana[] = [
  {
    id: "barata",
    nome: "Barata",
    nomeCientifico: "Periplaneta americana / Blattella germanica",
    grupo: "inseto",
    descricao:
      "Se prolifera no calor e na umidade, com pico de infestação no Verão. Procure-as em frestas, esgotos, caixas de gordura e utensílios de cozinha.",
    intensidade: [3, 3, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2],
  },
  {
    id: "pernilongo",
    nome: "Mosquito / Pernilongo",
    nomeCientifico: "Aedes aegypti / Culex",
    grupo: "inseto",
    descricao:
      "Se intensificam em épocas quentes e chuvosas. O Aedes aegypti eleva o risco de dengue, zika e chikungunya da Primavera ao Verão.",
    intensidade: [3, 3, 3, 3, 2, 1, 1, 1, 2, 2, 3, 3],
  },
  {
    id: "cupim",
    nome: "Cupim",
    nomeCientifico: "Térmitas",
    grupo: "inseto",
    descricao:
      "As revoadas de reprodutores ocorrem na Primavera, formando novas colônias em madeira e estruturas. Vigie móveis, rodapés, esquadrias e forros.",
    intensidade: [1, 1, 1, 1, 1, 1, 2, 3, 3, 3, 3, 2],
  },
  {
    id: "formiga",
    nome: "Formiga",
    grupo: "inseto",
    descricao:
      "Amplia a atividade no Verão ao construir trilhas fixas em busca de alimento. Foco em telhados, jardins, frestas e lixeiras abertas.",
    intensidade: [2, 3, 3, 2, 1, 1, 1, 1, 1, 2, 2, 2],
  },
  {
    id: "mosca",
    nome: "Mosca",
    grupo: "inseto",
    descricao:
      "Explode no calor e na umidade, atraída por lixo e matéria orgânica. O pico concentra-se no Verão em cozinhas, áreas de serviço e comércios de alimentos.",
    intensidade: [2, 3, 3, 3, 2, 2, 1, 1, 2, 2, 2, 2],
  },
  {
    id: "pulga",
    nome: "Pulga",
    grupo: "inseto",
    descricao:
      "Se multiplica em ambientes quentes e úmidos, infestando pets, carpetes e sofás principalmente do Verão ao início do Outono.",
    intensidade: [2, 3, 3, 3, 2, 1, 1, 1, 2, 2, 2, 2],
  },
  {
    id: "carrapato",
    nome: "Carrapato",
    nomeCientifico: "Amblyomma (carrapato-estrela)",
    grupo: "aracnideo",
    descricao:
      "O contato com carrapato-estrela cresce na estação seca, elevando o risco de febre maculosa no Outono-Inverno. Revise pets e áreas de mato.",
    intensidade: [1, 1, 1, 2, 3, 3, 3, 3, 2, 2, 1, 1],
  },
  {
    id: "escorpiao",
    nome: "Escorpião",
    nomeCientifico: "Tityus serrulatus (amarelo)",
    grupo: "aracnideo",
    descricao:
      "Se reproduz no calor, com pico de ocorrências no Verão. Esconde-se em entulhos, ralos, frestas de paredes e embaixo de móveis.",
    intensidade: [3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 2, 3],
  },
  {
    id: "aranha-marrom",
    nome: "Aranha-marrom",
    nomeCientifico: "Loxosceles",
    grupo: "aracnideo",
    descricao:
      "Se refugia do frio em roupas, sapatos e atrás de móveis, elevando os acidentes no Outono-Inverno. Sacuda tecidos e roupas antes do uso.",
    intensidade: [1, 1, 1, 2, 3, 3, 3, 2, 1, 1, 1, 1],
  },
  {
    id: "rato",
    nome: "Rato / Camundongo",
    nomeCientifico: "Rattus norvegicus / Mus musculus",
    grupo: "roedor",
    descricao:
      "Busca abrigo e comida no frio, com pico de infestações no Outono-Inverno. Foco em lixo, forros, vazamentos e frestas de portas e tubulações.",
    intensidade: [2, 2, 2, 3, 3, 3, 3, 2, 2, 2, 2, 2],
  },
  {
    id: "morcego",
    nome: "Morcego",
    grupo: "mamifero",
    descricao:
      "Aumenta a atividade na Primavera e no Verão, formando colônias em forros, caixas d'água e vãos de telhado, com acúmulo de guano.",
    intensidade: [1, 1, 1, 1, 1, 1, 1, 2, 2, 3, 3, 3],
  },
  {
    id: "pombo",
    nome: "Pombo",
    grupo: "ave",
    descricao:
      "Se reproduz ao longo do ano, com pico na Primavera. Ninhos em marquises, janelas e forros geram acúmulo de fezes e risco sanitário.",
    intensidade: [2, 2, 2, 2, 2, 2, 1, 1, 1, 2, 2, 2],
  },
];