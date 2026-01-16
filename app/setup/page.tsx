"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { clubs } from "@/data/clubs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";
import { persistState, loadState } from "@/lib/storage";
import { type BudgetLevel, type CareerStyle, type GameOption, type TableSituation } from "@/lib/types";

const gameOptions: GameOption[] = ["PES 2021 (GogozS Patch 26)", "FC26"];

const careerStyles: CareerStyle[] = ["realista", "caos", "lenda", "rebuild"];

const tableSituations: TableSituation[] = [
  "briga por título",
  "top 4",
  "meio de tabela",
  "luta contra rebaixamento"
];

const budgetLevels: BudgetLevel[] = ["baixo", "médio", "alto"];

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [game, setGame] = useState<GameOption | null>(null);
  const [query, setQuery] = useState("");
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [nickname, setNickname] = useState("");
  const [style, setStyle] = useState<CareerStyle>("realista");
  const [league, setLeague] = useState("");
  const [situation, setSituation] = useState<TableSituation>("meio de tabela");
  const [budget, setBudget] = useState<BudgetLevel>("médio");
  const [objective, setObjective] = useState("");
  const [keyPlayers, setKeyPlayers] = useState(["", "", ""]);
  const [formation, setFormation] = useState("4-3-3");

  const filteredClubs = useMemo(() => {
    const term = query.toLowerCase();
    return clubs.filter((club) => club.name.toLowerCase().includes(term) || club.league.toLowerCase().includes(term));
  }, [query]);

  const selectedClub = clubs.find((club) => club.id === selectedClubId) ?? null;

  const goNext = () => setStep((prev) => Math.min(prev + 1, 5));
  const goBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleFinish = () => {
    if (!game || !selectedClub || !nickname.trim()) return;
    const state = loadState();
    const keyPlayersList = keyPlayers.filter(Boolean);
    const save = {
      id: Math.random().toString(36).slice(2),
      createdAt: new Date().toISOString(),
      season: 2026,
      game,
      club: selectedClub,
      nickname: nickname.trim(),
      style,
      context: {
        league: league || selectedClub.league,
        situation,
        budget,
        objective: objective || "Consolidar o time no topo",
        keyPlayers: keyPlayersList.length > 0 ? keyPlayersList : ["Craque do time", "Capitão", "Motorzinho"],
        formation
      },
      mood: 0
    };
    persistState({
      ...state,
      save
    });
    router.push("/dashboard");
  };

  return (
    <main className="section-spacing">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-600">setup wizard</p>
          <h1 className="text-3xl font-bold text-ink-900 dark:text-white">Criação da carreira</h1>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Preencha as etapas para montar o save do seu modo carreira e liberar o dashboard.
          </p>
        </header>

        <div className="flex items-center justify-between text-sm font-semibold text-ink-600 dark:text-ink-300">
          <span>Etapa {step} de 5</span>
          <Tabs
            options={[
              { value: "1", label: "Jogo" },
              { value: "2", label: "Clube" },
              { value: "3", label: "Usuário" },
              { value: "4", label: "Contexto" },
              { value: "5", label: "Finalizar" }
            ]}
            value={String(step) as "1" | "2" | "3" | "4" | "5"}
            onChange={(value) => setStep(Number(value))}
          />
        </div>

        {step === 1 && (
          <Card className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">Selecione o jogo</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {gameOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setGame(option)}
                  className={`rounded-3xl border px-6 py-6 text-left transition ${
                    game === option
                      ? "border-accent-600 bg-accent-600/10"
                      : "border-ink-200 hover:border-accent-600 dark:border-ink-700"
                  }`}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-ink-900 text-white dark:bg-white dark:text-ink-900">
                    ⚽
                  </div>
                  <h3 className="text-lg font-semibold text-ink-900 dark:text-white">{option}</h3>
                  <p className="text-sm text-ink-600 dark:text-ink-300">Selecione para continuar.</p>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <Button onClick={goNext} disabled={!game}>
                Continuar
              </Button>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">Selecione o time</h2>
            <Input
              label="Buscar clube"
              placeholder="Digite o nome do clube ou liga"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="grid gap-3 md:grid-cols-2">
              {filteredClubs.map((club) => (
                <button
                  key={club.id}
                  type="button"
                  onClick={() => setSelectedClubId(club.id)}
                  className={`rounded-3xl border p-4 text-left transition ${
                    selectedClubId === club.id
                      ? "border-accent-600 bg-accent-600/10"
                      : "border-ink-200 hover:border-accent-600 dark:border-ink-700"
                  }`}
                >
                  <p className="text-sm font-semibold text-ink-900 dark:text-white">{club.name}</p>
                  <p className="text-xs text-ink-500 dark:text-ink-300">{club.league}</p>
                </button>
              ))}
            </div>
            {selectedClub && (
              <Card tone="highlight" className="flex flex-wrap items-center gap-6">
                <Image src={selectedClub.logo} alt={selectedClub.name} width={72} height={72} />
                <div>
                  <h3 className="text-lg font-bold text-ink-900 dark:text-white">{selectedClub.name}</h3>
                  <p className="text-sm text-ink-600 dark:text-ink-300">
                    {selectedClub.country} • {selectedClub.league}
                  </p>
                  <p className="text-xs text-ink-500 dark:text-ink-400">Estádio: {selectedClub.stadium}</p>
                </div>
              </Card>
            )}
            <div className="flex justify-between">
              <Button variant="secondary" onClick={goBack}>
                Voltar
              </Button>
              <Button onClick={goNext} disabled={!selectedClub}>
                Confirmar
              </Button>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">Perfil do usuário</h2>
            <Input
              label="Nickname"
              placeholder="Ex.: Rei do Hexa"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
            />
            <Select label="Estilo de carreira" value={style} onChange={(event) => setStyle(event.target.value as CareerStyle)}>
              {careerStyles.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <div className="flex justify-between">
              <Button variant="secondary" onClick={goBack}>
                Voltar
              </Button>
              <Button onClick={goNext} disabled={!nickname.trim()}>
                Continuar
              </Button>
            </div>
          </Card>
        )}

        {step === 4 && (
          <Card className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">Contexto do time</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Liga atual"
                placeholder="Ex.: Brasileirão Série A"
                value={league}
                onChange={(event) => setLeague(event.target.value)}
                hint="Se vazio, usamos a liga do clube selecionado."
              />
              <Input
                label="Objetivo da temporada"
                placeholder="Ex.: Brigar por título"
                value={objective}
                onChange={(event) => setObjective(event.target.value)}
              />
              <Select
                label="Situação na tabela"
                value={situation}
                onChange={(event) => setSituation(event.target.value as TableSituation)}
              >
                {tableSituations.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <Select label="Orçamento" value={budget} onChange={(event) => setBudget(event.target.value as BudgetLevel)}>
                {budgetLevels.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
              <Input
                label="Jogador-chave 1"
                value={keyPlayers[0]}
                onChange={(event) => setKeyPlayers([event.target.value, keyPlayers[1], keyPlayers[2]])}
              />
              <Input
                label="Jogador-chave 2"
                value={keyPlayers[1]}
                onChange={(event) => setKeyPlayers([keyPlayers[0], event.target.value, keyPlayers[2]])}
              />
              <Input
                label="Jogador-chave 3"
                value={keyPlayers[2]}
                onChange={(event) => setKeyPlayers([keyPlayers[0], keyPlayers[1], event.target.value])}
              />
              <Input
                label="Formação preferida"
                value={formation}
                onChange={(event) => setFormation(event.target.value)}
              />
            </div>
            <div className="flex justify-between">
              <Button variant="secondary" onClick={goBack}>
                Voltar
              </Button>
              <Button onClick={goNext}>Continuar</Button>
            </div>
          </Card>
        )}

        {step === 5 && (
          <Card className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-ink-900 dark:text-white">Finalizar setup</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Jogo</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{game}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Clube</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{selectedClub?.name}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Nickname</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{nickname}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Estilo</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{style}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Situação</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{situation}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink-500 dark:text-ink-300">Objetivo</p>
                <p className="text-base font-semibold text-ink-900 dark:text-white">{objective || "Consolidar o time no topo"}</p>
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="secondary" onClick={goBack}>
                Voltar
              </Button>
              <Button onClick={handleFinish}>Salvar e ir para o dashboard</Button>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
