import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main>
      <section className="section-spacing">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent-600">mood carreira</p>
            <h1 className="text-4xl font-black leading-tight text-ink-900 dark:text-white lg:text-5xl">
              O seu modo carreira com cara de redação esportiva.
            </h1>
            <p className="text-base text-ink-600 dark:text-ink-300">
              Crie um save completo, gere notícias realistas, organize o humor do elenco e tenha um painel de controle
              para acompanhar a temporada.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/setup">
                <Button size="lg">Começar carreira</Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="secondary">
                  Ir para o dashboard
                </Button>
              </Link>
            </div>
          </div>
          <Card tone="highlight" className="flex flex-col gap-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-300">
              Destaques do produto
            </p>
            <ul className="space-y-4 text-sm text-ink-600 dark:text-ink-200">
              <li>• Wizard completo para configurar o save em 5 etapas.</li>
              <li>• Feed jornalístico com tags, impacto e prompts de imagem.</li>
              <li>• Dashboard com metas, próxima partida e atalhos rápidos.</li>
              <li>• Armazenamento local e exportação do seu histórico.</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="section-spacing">
        <div className="mx-auto max-w-6xl">
          <div className="card-grid">
            {[
              {
                title: "Narrativa realista",
                description: "Gerador de notícias com tom jornalístico brasileiro e dados do seu save."
              },
              {
                title: "Imagens prontas",
                description: "Prompts 1:1 e 16:9 para usar no Nano Banana e ilustrar cada manchete."
              },
              {
                title: "Controle total",
                description: "Salve, exporte e edite seu histórico sem depender de servidor."
              }
            ].map((item) => (
              <Card key={item.title} className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-ink-900 dark:text-white">{item.title}</h2>
                <p className="text-sm text-ink-600 dark:text-ink-300">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
