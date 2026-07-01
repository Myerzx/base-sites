# Guia de setup — base para refazer sites

Linha de montagem em Claude Code: joga um site ruim, sai um redesign com código
limpo, sempre do mesmo jeito.

## 1. Criar o projeto base
```bash
npx create-next-app@latest base-sites --typescript --tailwind --app --src-dir
cd base-sites
npm install clsx tailwind-merge lucide-react
```
Depois copie pra dentro **todo o conteúdo desta pasta** (`CLAUDE.md`, `AGENTS.md`,
`ARQUITETURA.md`, `.claude/`, `design-system/` e todo o `src/`), sobrescrevendo os
arquivos que o create-next-app gerou. O esqueleto já vem pronto: tokens, primitivos,
Header, Footer e uma seção Hero de exemplo.

> O create-next-app atual já vem com **Next 16 + Tailwind v4**. No v4 não há
> `tailwind.config.ts`: os tokens ficam no bloco `@theme` de `src/app/globals.css`.
> Esta base já está montada nesse formato.

## 2. Instalar a skill de design (ui-ux-pro-max)
Precisa de Python 3 instalado. Dentro do projeto:
```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude            # instala em .claude/skills/ deste projeto
# ou, pra ter em todos os projetos:
uipro init --ai claude --global   # instala em ~/.claude/skills/
```
Alternativa pelo marketplace do Claude Code:
```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```
A skill é opcional: sem ela o subagente `designer` ainda decide a direção visual,
só não usa o gerador automático.

## 3. Skill de frontend
O subagente `frontend` usa automaticamente qualquer skill de frontend/design que
você tiver instalada. Se não tiver nenhuma, ele já segue as regras de código limpo
embutidas — funciona dos dois jeitos.

## 4. Como os "agentes" se encaixam
- **Orquestrador** = a sessão principal do Claude Code, governada pelo `CLAUDE.md`.
- **`designer`** (`.claude/agents/designer.md`) = decide a direção visual e grava `design-system/MASTER.md`.
- **`frontend`** (`.claude/agents/frontend.md`) = implementa o código seguindo o design system e o conteúdo.

Você não chama os subagentes na mão — o orquestrador delega sozinho quando você
roda o comando.

## 5. Usar (o "pront")
Dentro do Claude Code, no projeto:
```
/refazer-site https://site-ruim-do-cliente.com.br
```
ou, sem URL:
```
/refazer-site hamburgueria artesanal em Maringá, foco em delivery no WhatsApp
```
O orquestrador roda: briefing → designer → conteúdo → frontend → revisão.

## 6. O segredo do reaproveitamento
A estrutura é sempre a mesma. Por cliente, só mudam:
- `design-system/MASTER.md` (gerado pelo `designer`)
- `src/content/site.ts` (o conteúdo)

Estrutura recomendada:
```
src/
├── app/                  layout.tsx, page.tsx, globals.css (tokens no @theme)
├── components/
│   ├── ui/               primitivos reutilizáveis (Button, Container...)
│   ├── sections/         Hero, Services, Testimonials, CTA, Contact...
│   └── layout/           Header, Footer
├── content/
│   └── site.ts           conteúdo do cliente (troca aqui)
└── lib/
    └── utils.ts
design-system/
└── MASTER.md             direção visual do cliente (troca aqui)
```

Pra começar um cliente novo: duplica a pasta, roda `/refazer-site`, e os dois
arquivos acima são reescritos. O resto continua igual.
