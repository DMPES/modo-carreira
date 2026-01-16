import { type SaveState } from "@/lib/types";

const STORAGE_KEY = "mood-carreira";

export const defaultState: SaveState = {
  save: null,
  news: []
};

export function loadState(): SaveState {
  if (typeof window === "undefined") {
    return defaultState;
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    return JSON.parse(raw) as SaveState;
  } catch (error) {
    console.warn("Falha ao ler o save", error);
    return defaultState;
  }
}

export function persistState(state: SaveState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
