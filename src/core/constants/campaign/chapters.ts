import type { CampaignMode } from "./modes";

/** O desenho de cada um está em sprites.ts, pelo nome. */
export type Enemy = {
  name: string;
  title: string;
};

export type Chapter = {
  id: number;
  name: string;
  /** 12 batalhas; a última é o chefe do capítulo. */
  enemies: Enemy[];
};

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: "Cinzas",
    enemies: [
      { name: "Rato de Pira", title: "o que engordou no incêndio" },
      { name: "Cão sem Dono", title: "que ainda guarda a casa" },
      { name: "Saqueador", title: "o que voltou pelas alianças" },
      { name: "Corvo Gordo", title: "o que não tem mais fome" },
      { name: "Espantalho", title: "vestido com roupas conhecidas" },
      { name: "Fogo-Fátuo", title: "a brasa que não apaga" },
      { name: "Coveiro", title: "o que cobra por corpo" },
      { name: "Vizinho", title: "o que abriu o portão" },
      { name: "Sineiro", title: "o que não tocou o sino" },
      { name: "Lenhador", title: "o que trancou as portas" },
      { name: "Sombra do Porão", title: "você, naquela noite" },
      { name: "Varro", title: "o Portador da Tocha" },
    ],
  },
  {
    id: 2,
    name: "A Mata sem Pássaros",
    enemies: [
      { name: "Verme da Raiz", title: "o que cresce no escuro" },
      { name: "Lince Cego", title: "o que caça pelo medo" },
      { name: "Enxame", title: "a fome de mil bocas" },
      { name: "Rastreador", title: "o que conhece suas pegadas" },
      { name: "Casca Oca", title: "a árvore que respira" },
      { name: "Escuta", title: "o que ouve você chorar" },
      { name: "Roedor de Ossos", title: "o que não deixa rastro" },
      { name: "Arqueiro Mudo", title: "o que nunca errou" },
      { name: "Afogada", title: "a que pede companhia" },
      { name: "Velho Casco", title: "o que esqueceu de morrer" },
      { name: "Pinheiro dos Nomes", title: "onde penduram as listas" },
      { name: "Irena", title: "a Caçadora de Órfãos" },
    ],
  },
  {
    id: 3,
    name: "A Cidade que Ajoelhou",
    enemies: [
      { name: "Porteiro", title: "o que escolhe quem entra" },
      { name: "Cobrador", title: "o que aceita filhos" },
      { name: "Máscara Risonha", title: "a festa obrigatória" },
      { name: "Escriba", title: "o que riscou seu sobrenome" },
      { name: "Ferreiro", title: "o que faz correntes pequenas" },
      { name: "Vigia", title: "o que viu e não contou" },
      { name: "Devoto", title: "o que agradece a dor" },
      { name: "Estivador", title: "o que carrega os caixotes" },
      { name: "Guarda Partido", title: "o que já foi pai" },
      { name: "Carrasco", title: "o que dorme bem" },
      { name: "Acorrentado", title: "o que não quer ser solto" },
      { name: "Juiz Oren", title: "o que assinou a sua noite" },
    ],
  },
  {
    id: 4,
    name: "O Trono Oco",
    enemies: [
      { name: "Vento Norte", title: "o que apaga as fogueiras" },
      { name: "Sentinela de Gelo", title: "de pé desde o primeiro inverno" },
      { name: "Colosso", title: "a montanha que recusa" },
      { name: "Casulo", title: "o que guarda vozes" },
      { name: "Lua Falsa", title: "a noite que não termina" },
      { name: "Ossário", title: "os que tentaram antes" },
      { name: "Punho Branco", title: "a última guarda" },
      { name: "Escudo do Rei", title: "o que nunca perguntou por quê" },
      { name: "Ampulheta", title: "os anos que você perdeu" },
      { name: "Eco da Mãe", title: "a voz que ele roubou" },
      { name: "O Sem Rosto", title: "o que você pode virar" },
      { name: "O Coletor", title: "Rei do Trono Oco" },
    ],
  },
];

export const BATTLES_PER_CHAPTER = 12;
export const TOTAL_BATTLES = CHAPTERS.length * BATTLES_PER_CHAPTER;

/** `battle` é o índice global, de 0 a 47. */
export function getBattle(battle: number) {
  const chapter = CHAPTERS[Math.floor(battle / BATTLES_PER_CHAPTER)];
  const position = battle % BATTLES_PER_CHAPTER;
  return {
    chapter,
    number: position + 1,
    enemy: chapter.enemies[position],
    isChapterBoss: position === BATTLES_PER_CHAPTER - 1,
  };
}

/** Dano médio de cada contra-ataque: cresce a cada batalha, com um salto nos chefes. */
export function getEnemyAttack(battle: number, mode: CampaignMode) {
  const base = (8 + battle) * (getBattle(battle).isChapterBoss ? 1.3 : 1);
  return Math.round(base * mode.attackMultiplier);
}
