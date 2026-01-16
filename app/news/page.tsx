"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { loadState, persistState } from "@/lib/storage";
import { formatDateTime, formatImpact } from "@/lib/utils";
import { type NewsIntensity, type NewsItem, type NewsTag, type SaveState } from "@/lib/types";

const tagOptions: NewsTag[] = ["mercado", "jogo", "bastidor", "lesão", "polêmica", "imprensa"];
const intensityOptions: NewsIntensity[] = ["leve", "média", "pesada"];

export default function NewsPage() {
  const { push } = useToast();
  const [state, setState] = useState<SaveState>({ save: null, news: [] });
  const [tagFilter, setTagFilter] = useState<NewsTag | "todas">("todas");
  const [intensityFilter, setIntensityFilter] = useState<NewsIntensity | "todas">("todas");

  useEffect(() => {
    setState(loadState());
  }, []);

  const filteredNews = useMemo(() => {
    return state.news.filter((item) => {
      const tagMatch = tagFilter === "todas" || item.tags.includes(tagFilter);
      const intensityMatch = intensityFilter === "todas" || item.intensity === intensityFilter;
      return tagMatch && intensityMatch;
    });
  }, [state.news, tagFilter, intensityFilter]);

  const updateNews = (updates: NewsItem[]) => {
    const nextState = { ...state, news: updates };
    setState(nextState);
    persistState(nextState);
  };

  const handlePin = (item: NewsItem) => {
    const updated = state.news.map((news) => (news.id === item.id ? { ...news, pinned: !news.pinned } : news));
    updateNews(updated);
  };

  const handleDelete = (item: NewsItem) => {
    const updated = state.news.filter((news) => news.id !== item.id);
    updateNews(updated);
  };

  const handleCopy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    push("Prompt copiado!");
  };

  const handleImageUpdate = (item: NewsItem, url: string) => {
    const updated = state.news.map((news) => (news.id === item.id ? { ...news, imageUrl: url } : news));
    updateNews(updated);
  };

  const sortedNews = [...filteredNews].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  if (!state.save) {
    return (
      <main className="section-spacing">
        <Card className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Nenhum save ativo</h1>
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">Crie uma carreira para liberar o feed.</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="section-spacing">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-ink-900 dark:text-white">Feed de notícias</h1>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Feed completo com manchetes, impacto e prompts para gerar imagens realistas.
          </p>
          <div className="flex flex-wrap gap-4">
            <Select label="Tipo de notícia" value={tagFilter} onChange={(event) => setTagFilter(event.target.value as NewsTag | "todas")}>
              <option value="todas">Todas</option>
              {tagOptions.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </Select>
            <Select
              label="Intensidade"
              value={intensityFilter}
              onChange={(event) => setIntensityFilter(event.target.value as NewsIntensity | "todas")}
            >
              <option value="todas">Todas</option>
              {intensityOptions.map((intensity) => (
                <option key={intensity} value={intensity}>
                  {intensity}
                </option>
              ))}
            </Select>
          </div>
        </header>

        <div className="flex flex-col gap-6">
          {sortedNews.length === 0 ? (
            <Card className="text-center">
              <p className="text-sm text-ink-600 dark:text-ink-300">Nenhuma notícia encontrada com esses filtros.</p>
            </Card>
          ) : (
            sortedNews.map((item) => (
              <Card key={item.id} className="flex flex-col gap-6">
                <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                      <span className="tag">{item.intensity}</span>
                      {item.pinned && <span className="tag">fixada</span>}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-ink-900 dark:text-white">{item.title}</h2>
                      <p className="text-sm text-ink-600 dark:text-ink-300">{item.subtitle}</p>
                      <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">{formatDateTime(item.createdAt)}</p>
                    </div>
                    <p className="text-sm text-ink-600 dark:text-ink-300 whitespace-pre-line">{item.body}</p>
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink-600 dark:text-ink-300">
                      <span>Moral: {formatImpact(item.impact.morale)}</span>
                      <span>Torcida: {formatImpact(item.impact.fans)}</span>
                      <span>Diretoria: {formatImpact(item.impact.board)}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="secondary" onClick={() => handleCopy(item.imagePrompt1x1)}>
                        Copiar prompt 1:1
                      </Button>
                      <Button variant="secondary" onClick={() => handleCopy(item.imagePrompt16x9)}>
                        Copiar prompt 16:9
                      </Button>
                      <Button variant="ghost" onClick={() => handlePin(item)}>
                        {item.pinned ? "Desfixar" : "Fixar"}
                      </Button>
                      <Button variant="ghost" onClick={() => handleDelete(item)}>
                        Apagar
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="rounded-3xl border border-dashed border-ink-300 p-4 text-center text-xs text-ink-500 dark:border-ink-700 dark:text-ink-400">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.title} className="rounded-2xl object-cover" />
                      ) : (
                        <div className="flex flex-col gap-2">
                          <p>Sem imagem</p>
                          <p>Cole a URL gerada no Nano Banana.</p>
                        </div>
                      )}
                    </div>
                    <Input
                      label="URL da imagem"
                      placeholder="https://..."
                      value={item.imageUrl ?? ""}
                      onChange={(event) => handleImageUpdate(item, event.target.value)}
                    />
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
