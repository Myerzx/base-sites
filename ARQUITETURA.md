# Arquitetura

Princípio: **a base é estável, o que muda por cliente é isolado.** Você nunca mexe
na estrutura quando troca de cliente — só nos dois arquivos de fonte.

## As duas fontes que mudam por cliente
| Arquivo | O que define | Quem gera |
|---|---|---|
| `design-system/MASTER.md` | cores, tipografia, espaçamento, estilo | subagente `designer` |
| `src/content/site.ts` | textos, serviços, contatos, CTAs | etapa de conteúdo |

Todo o resto abaixo é fixo e reaproveitado.

## Estrutura de pastas
```
src/
├── app/                      # roteamento (App Router) — só composição, sem lógica de UI
│   ├── layout.tsx            # fontes, metadata, <html>
│   ├── page.tsx              # monta as seções na ordem do design system
│   └── globals.css           # tokens de design no @theme (Tailwind v4)
├── components/
│   ├── ui/                   # primitivos reutilizáveis e sem contexto (Button, Container)
│   ├── sections/             # blocos da página (Hero, Services, Testimonials, CTA, Contact)
│   └── layout/               # Header, Footer
├── content/
│   └── site.ts               # ÚNICA fonte do conteúdo do cliente (+ a interface dele)
└── lib/
    └── utils.ts              # helpers puros (cn, formatadores)
design-system/
└── MASTER.md                 # direção visual do cliente
```

## Fluxo de dados (uma direção só)
```
site.ts ──► sections/ ──► ui/ ──► tokens (@theme em globals.css)
(conteúdo)   (montam)     (renderiza)  (aparência)
```
- Conteúdo entra **só** pelo `site.ts`. Nenhuma seção tem texto de cliente fixo no JSX.
- Aparência sai **só** dos tokens. Nenhum componente usa cor crua (`#hexadecimal`) direto.
- `ui/` não conhece o cliente: recebe tudo por props/children.

## Camadas e responsabilidades
- **`app/`** — só decide o que aparece e em que ordem. Zero estilo de detalhe.
- **`sections/`** — leem do `site.ts` e dos tokens, montam um bloco da página. Uma seção = um arquivo.
- **`ui/`** — peças genéricas, reutilizáveis em qualquer cliente. Não importam `site.ts`.
- **`layout/`** — Header e Footer, que também leem do `site.ts`.
- **`lib/`** — funções puras, sem JSX.

## Tokens de design
No Tailwind v4 os tokens vivem no bloco `@theme` de `src/app/globals.css` — **não
existe `tailwind.config.ts`**. Definir um token `--color-accent` ali já gera as
classes `bg-accent`, `text-accent`, `border-accent`; `--radius-lg` gera `rounded-lg`;
`--font-display` gera `font-display`. O `designer` decide os valores a partir do
`MASTER.md`; os componentes só usam os nomes (`bg-background`, `text-foreground`,
`bg-accent`). Trocar a identidade visual do cliente = trocar valores em um lugar.

## Convenções
- Arquivos de componente em `kebab-case` (`hero.tsx`), componentes exportados em `PascalCase` (`Hero`).
- Import por alias `@/` (ex.: `@/components/ui/button`), nunca caminho relativo longo.
- Código e nomes em inglês; conteúdo do cliente em português.
- Sem default export em componentes (exceto páginas do `app/`), pra facilitar busca e refactor.

## Regra de ouro
Antes de criar qualquer coisa nova, pergunte: *isso é do cliente ou da base?*
Se é do cliente, vai pro `site.ts` ou pro `MASTER.md`. Se é da base, tem que servir
pra qualquer cliente sem alteração.
