# Base para refazer sites de clientes

Este repositório é o **modelo base** para recriar sites de pequenos negócios
(restaurantes, oficinas, prestadores de serviço) com qualidade de portfólio,
pra apresentar e vender o redesign.

A cada cliente novo, só mudam **DUAS coisas**:
- `design-system/MASTER.md`  → a direção visual daquele cliente
- `src/content/site.ts`      → textos, serviços, contatos e CTAs daquele cliente

Todo o resto da estrutura é reaproveitado. É isso que mantém o código limpo
e o trabalho rápido.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

> Atenção: Next 16 e Tailwind v4 têm mudanças de quebra em relação a versões
> anteriores. Leia `AGENTS.md` e, na dúvida sobre uma API, consulte
> `node_modules/next/dist/docs/` antes de codar. No Tailwind v4 **não há
> `tailwind.config.ts`**: os tokens de design vivem no bloco `@theme` de
> `src/app/globals.css`.

## Arquitetura
A estrutura de pastas, o fluxo de dados e as convenções estão em `ARQUITETURA.md`.
Leia esse arquivo antes de criar qualquer componente e siga ele à risca.

## Fluxo de trabalho (orquestração)
Quando eu pedir pra "refazer o site" de um cliente, **você é o orquestrador**.
Não faça tudo de uma vez: delegue pros subagentes na ordem certa.

1. **Briefing** → entender o negócio e o que o site precisa converter (ligação, WhatsApp, reserva, visita).
2. **`designer`** (subagente) → gera o design system com a skill `ui-ux-pro-max` e grava em `design-system/MASTER.md`.
3. **Conteúdo** → preencher `src/content/site.ts` com dados reais (sem lorem ipsum).
4. **`frontend`** (subagente) → implementa as seções seguindo o MASTER.md e o site.ts.
5. **Revisão** → rodar o checklist de entrega abaixo e listar pendências.

Para disparar o fluxo inteiro use o comando `/refazer-site`.

## Regras de código limpo (inegociável)
- Uma seção da página = um componente em `src/components/sections/`.
- Componentes "burros": recebem dados via props, não buscam dado nem têm texto fixo do cliente.
- Todo texto/serviço/contato do cliente vive em `src/content/site.ts`. Nunca hardcode no JSX.
- Nada de CSS inline solto nem cor crua: use os tokens do Tailwind gerados a partir do MASTER.md (bloco `@theme` em `globals.css`).
- Código e nomes em inglês; conteúdo do cliente em português.
- Sem dependência que não vá usar. Sem componente morto. Sem import sobrando.

## Checklist de entrega
- [ ] Responsivo testado em 375 / 768 / 1024 / 1440 px
- [ ] Contraste de texto mínimo 4.5:1
- [ ] `cursor-pointer` e hover suave (150–300ms) em tudo clicável
- [ ] Foco visível pra navegação por teclado
- [ ] `prefers-reduced-motion` respeitado
- [ ] Ícones em SVG (Lucide/Heroicons), nunca emoji
- [ ] Nenhum `// TODO:` de conteúdo esquecido
