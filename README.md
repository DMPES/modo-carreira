# Mood Carreira

Site web interativo para criar e acompanhar uma carreira de futebol (modo carreira), com notícias realistas e prompts de imagem inspirados no layout do LM Arena.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Armazenamento local via `localStorage`

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## Fluxo do site

1. **/setup**: Wizard em 5 etapas para configurar o save.
2. **/dashboard**: Visão geral da carreira, botão de geração diária e cards de acompanhamento.
3. **/news**: Feed de notícias com filtros, tags, impacto e prompts de imagem.
4. **/settings**: Exportar/importar JSON e resetar carreira.

## Prompts de imagem (Nano Banana)

Cada notícia gera automaticamente prompts 1:1 e 16:9. Use os botões “Copiar prompt 1:1” e “Copiar prompt 16:9” no feed, gere a imagem e cole a URL no card para salvar.

## Estrutura principal

```
app/
  page.tsx
  setup/page.tsx
  dashboard/page.tsx
  news/page.tsx
  settings/page.tsx
components/
  layout/navbar.tsx
  ui/
lib/
  news.ts
  storage.ts
  types.ts
  utils.ts
data/
  clubs.ts
public/logos/
```
