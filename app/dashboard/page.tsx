"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { generateNews } from "@/lib/news";
import { loadState, persistState } from "@/lib/storage";
import { formatDateTime } from "@/lib/utils";
import { type NewsItem, type SaveState } from "@/lib/types";

const quickActions = [
  { label: "Ver feed de notícias", href: "/news" },
  { label: "Editar configurações", href: "/settings" },
  { label: "Revisar setup", href: "/setup" }
];

export default function DashboardPage() {
  const { push } = useToast();
  const [state, setState] = useState<SaveState>({ save: null, news: [] });

  useEffect(() => {
    setState(loadState());
  }, []);

  const lastNews = state.news[0];

  const handleGenerateNews = () => {
    if (!state.save) return;
    const quantity = Math.floor(Math.random() * 4) + 3;
    const generated = generateNews(state.save, quantity);
    const nextNews = [...generated, ...state.news];
    const nextState = { ...state, news: nextNews };
    setState(nextState);
    persistState(nextState);
    push("Notícias do dia geradas com sucesso!");
  };

  const simulatedMatch = useMemo(() => {
    if (!state.save) return null;
    const opponents = ["Santos", "River Plate", "Fluminense", "PSG", "Liverpool", "Atlético-MG"];
    const opponent = opponents[Math.floor(Math.random() * opponents.length)];
    return {
      opponent,
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString()
    };
  }, [state.save]);

  if (!state.save) {
    return (
      <main className="section-spacing">
        <Card className="mx-auto flex max-w-3xl flex-col gap-4 text-center">
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Nenhum save ativo</h1>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Você ainda não criou sua carreira. Comece agora para liberar o dashboard completo.
          </p>
          <Link href="/setup" className="self-center">
            <Button>Iniciar setup</Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="section-spacing">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image src={state.save.club.logo} alt={state.save.club.name} width={64} height={64} />
            <div>
              <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">{state.save.game}</p>
              <h1 className="text-2xl font-bold text-ink-900 dark:text-white">{state.save.club.name}</h1>
              <p className="text-sm text-ink-600 dark:text-ink-300">
                {state.save.nickname} • Temporada {state.save.season}
              </p>
            </div>
          </div>
          <Button size="lg" onClick={handleGenerateNews}>
            Gerar notícias do dia
          </Button>
        </header>

        <section className="grid gap-6 lg:grid-cols-4">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Última notícia</h2>
            {lastNews ? (
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-sm font-semibold text-ink-700 dark:text-ink-200">{lastNews.title}</p>
                <p className="text-xs text-ink-500 dark:text-ink-400">{formatDateTime(lastNews.createdAt)}</p>
                <p className="text-sm text-ink-600 dark:text-ink-300">{lastNews.subtitle}</p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">Nenhuma notícia gerada ainda.</p>
            )}
          </Card>
          <Card>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Objetivo da temporada</h2>
            <p className="mt-4 text-sm text-ink-600 dark:text-ink-300">{state.save.context.objective}</p>
          </Card>
          <Card>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Próximo jogo</h2>
            {simulatedMatch && (
              <div className="mt-4 text-sm text-ink-600 dark:text-ink-300">
                <p>{state.save.club.name} x {simulatedMatch.opponent}</p>
                <p className="text-xs text-ink-500 dark:text-ink-400">{formatDateTime(simulatedMatch.date)}</p>
              </div>
            )}
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <Card>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Humor do elenco</h2>
            <p className="mt-4 text-sm text-ink-600 dark:text-ink-300">Indicador visual em construção.</p>
            <div className="mt-4 h-2 w-full rounded-full bg-ink-100 dark:bg-ink-800">
              <div className="h-full w-1/2 rounded-full bg-accent-600" />
            </div>
          </Card>
          <Card>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Atalhos rápidos</h2>
            <div className="mt-4 flex flex-col gap-3">
              {quickActions.map((action) => (
                <Link key={action.href} href={action.href} className="text-sm font-semibold text-accent-600">
                  {action.label}
                </Link>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-lg font-bold text-ink-900 dark:text-white">Resumo da carreira</h2>
            <div className="mt-4 text-sm text-ink-600 dark:text-ink-300">
              <p>Estilo: {state.save.style}</p>
              <p>Orçamento: {state.save.context.budget}</p>
              <p>Formação: {state.save.context.formation}</p>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
