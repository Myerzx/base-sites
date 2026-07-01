# base-sites

Modelo base para **refazer sites de pequenos negócios** com qualidade de
portfólio. A estrutura é sempre a mesma; por cliente só mudam dois arquivos:

- `design-system/MASTER.md` — direção visual do cliente
- `src/content/site.ts` — textos, serviços, contatos e CTAs do cliente

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

## Rodar
```bash
npm install
npm run dev
```
Abra http://localhost:3000.

## Como usar (Claude Code)
No projeto, rode o comando que orquestra todo o pipeline:
```
/refazer-site https://site-do-cliente.com.br
# ou
/refazer-site oficina mecânica em (cidade), foco em orçamento por WhatsApp
```
Fluxo: briefing → `designer` (gera o design system) → conteúdo (`site.ts`) →
`frontend` (implementa as seções) → revisão pelo checklist.

## Documentação
- `CLAUDE.md` — regras do orquestrador e checklist de entrega.
- `ARQUITETURA.md` — pastas, fluxo de dados e convenções (leia antes de codar).
- `GUIA-SETUP.md` — como montar a base do zero e instalar as skills.
- `AGENTS.md` — avisos sobre o Next 16 (mudanças de quebra).

## Onde mexer
- **Tokens de design** → bloco `@theme` em `src/app/globals.css` (Tailwind v4,
  sem `tailwind.config.ts`).
- **Conteúdo** → `src/content/site.ts`.
- **Seções** → `src/components/sections/` (uma seção = um arquivo).
