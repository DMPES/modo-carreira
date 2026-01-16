"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { loadState, persistState, resetState } from "@/lib/storage";
import { type SaveState } from "@/lib/types";

export default function SettingsPage() {
  const { push } = useToast();
  const [openConfirm, setOpenConfirm] = useState(false);
  const [importValue, setImportValue] = useState("");

  const handleReset = () => {
    resetState();
    setOpenConfirm(false);
    push("Carreira resetada.");
  };

  const handleExport = () => {
    const data = loadState();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "mood-carreira-export.json";
    anchor.click();
    URL.revokeObjectURL(url);
    push("Exportação iniciada.");
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importValue) as SaveState;
      if (!parsed.save) {
        push("JSON inválido: save não encontrado.");
        return;
      }
      persistState(parsed);
      push("Importação concluída.");
    } catch (error) {
      push("Não foi possível importar o JSON.");
      console.error(error);
    }
  };

  return (
    <main className="section-spacing">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header>
          <h1 className="text-3xl font-bold text-ink-900 dark:text-white">Configurações</h1>
          <p className="text-sm text-ink-600 dark:text-ink-300">Gerencie seu save local e backups.</p>
        </header>

        <Card className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-ink-900 dark:text-white">Backup do save</h2>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Exporte ou importe o seu save completo (carreira + notícias) em JSON.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleExport}>
              Exportar JSON
            </Button>
          </div>
          <Input
            label="Importar JSON"
            placeholder='Cole aqui o JSON exportado'
            value={importValue}
            onChange={(event) => setImportValue(event.target.value)}
          />
          <Button onClick={handleImport}>Importar</Button>
        </Card>

        <Card className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-ink-900 dark:text-white">Resetar carreira</h2>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Apaga o save ativo e todas as notícias. Esta ação não pode ser desfeita.
          </p>
          <Button variant="secondary" onClick={() => setOpenConfirm(true)}>
            Resetar carreira
          </Button>
        </Card>
      </div>

      <Modal
        open={openConfirm}
        title="Tem certeza?"
        description="Essa ação apagará seu save e todas as notícias salvas."
        onClose={() => setOpenConfirm(false)}
        onConfirm={handleReset}
        confirmLabel="Sim, apagar"
      />
    </main>
  );
}
