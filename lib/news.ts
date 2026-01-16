import { type CareerSave, type NewsIntensity, type NewsItem, type NewsTag } from "@/lib/types";
import { seedRandom } from "@/lib/utils";

const tagSets: NewsTag[][] = [
  ["mercado", "imprensa"],
  ["jogo"],
  ["bastidor"],
  ["lesão"],
  ["polêmica", "imprensa"]
];

const intensities: NewsIntensity[] = ["leve", "média", "pesada"];

const titleTemplates = [
  "{club} liga alerta por {topic} e reforça discurso interno",
  "Pressão aumenta e {club} prepara resposta rápida no {league}",
  "Bastidores agitam o {club} com foco em {player}",
  "{club} vira manchete após decisão estratégica na temporada",
  "{player} cresce no {club} e diretoria já projeta próximos passos"
];

const subtitleTemplates = [
  "Movimento forte nos bastidores mexe com o ambiente do elenco.",
  "Comissão técnica acelera ajustes para manter a rota positiva.",
  "Torcida reage e diretoria promete postura firme.",
  "Clube tenta controlar ruído externo em semana decisiva.",
  "Equipe quer virar a chave antes da próxima rodada."
];

const bodyTemplates = [
  "Fontes próximas indicam que o {club} trabalha com um plano interno para proteger o elenco em meio à maratona no {league}. {player} virou referência no vestiário e o objetivo declarado é cumprir a meta de {objective} sem perder fôlego.",
  "A leitura da comissão técnica é de que a temporada exige mais equilíbrio. O {club} colocou foco na {objective} e entende que o contexto atual é de {situation}. O elenco pediu união, enquanto {player} lidera o discurso.",
  "O ambiente nos bastidores mudou depois dos últimos resultados. O {club} reforçou o discurso de concentração e comunicou que o orçamento {budget} exige decisões cirúrgicas no mercado. {player} é peça-chave nessa engrenagem.",
  "Com calendário pesado, o {club} vai administrar minutos e aprofundar o elenco. A estratégia está alinhada ao objetivo de {objective} e ao momento de {situation}, com o {player} carregando a braçadeira moral do grupo."
];

const topics = [
  "uma possível chegada",
  "um jogo decisivo",
  "a recuperação física",
  "o clima da torcida",
  "a sequência de vitórias"
];

export function buildImagePrompt1x1(club: string) {
  return `fotojornalismo esportivo realista, notícia de futebol profissional, jogadores do ${club} com camisa oficial, escudo oficial do ${club} visível, estádio lotado, iluminação dramática, HDR equilibrado, grão sutil, expressão emocional intensa, estilo manchete de portal esportivo, alta nitidez, ultra realista, 1:1`;
}

export function buildImagePrompt16x9(club: string) {
  return `fotografia esportiva cinematográfica, jogo profissional do ${club}, camisa oficial e escudo oficial visíveis, ação em campo ou cena de bastidor, iluminação lateral dramática, clima de notícia urgente, realismo extremo, qualidade editorial, 16:9`;
}

function randomItem<T>(items: T[], next: () => number) {
  return items[Math.floor(next() * items.length)];
}

export function generateNews(save: CareerSave, count: number, seed = Date.now()): NewsItem[] {
  const next = seedRandom(seed);

  return Array.from({ length: count }).map(() => {
    const player = randomItem(save.context.keyPlayers, next);
    const title = randomItem(titleTemplates, next)
      .replace("{club}", save.club.name)
      .replace("{topic}", randomItem(topics, next))
      .replace("{league}", save.context.league)
      .replace("{player}", player);
    const subtitle = randomItem(subtitleTemplates, next);
    const body = randomItem(bodyTemplates, next)
      .replace("{club}", save.club.name)
      .replace("{league}", save.context.league)
      .replace("{objective}", save.context.objective)
      .replace("{situation}", save.context.situation)
      .replace("{budget}", save.context.budget)
      .replace("{player}", player);

    const intensity = randomItem(intensities, next);
    const tagSet = randomItem(tagSets, next);
    const impactBase = intensity === "pesada" ? 3 : intensity === "média" ? 2 : 1;

    return {
      id: Math.random().toString(36).slice(2),
      title,
      subtitle,
      body,
      tags: tagSet,
      intensity,
      createdAt: new Date().toISOString(),
      impact: {
        morale: Math.round((next() * 2 - 1) * impactBase),
        fans: Math.round((next() * 2 - 1) * impactBase),
        board: Math.round((next() * 2 - 1) * impactBase)
      },
      imagePrompt1x1: buildImagePrompt1x1(save.club.name),
      imagePrompt16x9: buildImagePrompt16x9(save.club.name)
    };
  });
}
