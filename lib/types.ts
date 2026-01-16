import { type Club } from "@/data/clubs";

export type GameOption = "PES 2021 (GogozS Patch 26)" | "FC26";

export type CareerStyle = "realista" | "caos" | "lenda" | "rebuild";

export type TableSituation = "briga por título" | "top 4" | "meio de tabela" | "luta contra rebaixamento";

export type BudgetLevel = "baixo" | "médio" | "alto";

export type NewsTag =
  | "mercado"
  | "jogo"
  | "bastidor"
  | "lesão"
  | "polêmica"
  | "imprensa";

export type NewsIntensity = "leve" | "média" | "pesada";

export interface CareerContext {
  league: string;
  situation: TableSituation;
  budget: BudgetLevel;
  objective: string;
  keyPlayers: string[];
  formation: string;
}

export interface CareerSave {
  id: string;
  createdAt: string;
  season: number;
  game: GameOption;
  club: Club;
  nickname: string;
  style: CareerStyle;
  context: CareerContext;
  mood: number;
}

export interface NewsItem {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  tags: NewsTag[];
  intensity: NewsIntensity;
  createdAt: string;
  impact: {
    morale: number;
    fans: number;
    board: number;
  };
  imageUrl?: string;
  imagePrompt1x1: string;
  imagePrompt16x9: string;
  pinned?: boolean;
}

export interface SaveState {
  save: CareerSave | null;
  news: NewsItem[];
}
