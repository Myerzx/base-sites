# MASTER — Design System (base neutra)

> Este é o design system **padrão** que acompanha a base, só pra ela rodar de
> primeira. A cada cliente, o subagente `designer` SOBRESCREVE este arquivo com a
> direção visual real. Os valores aqui já estão refletidos no bloco `@theme` de
> `src/app/globals.css`.

## Padrão de página
Header fixo (nome + telefone) → Hero centralizado com CTA de WhatsApp →
[Services → Testimonials → CTA → Contact] → Footer. Conteúdo em coluna única,
largura máxima confortável, bastante respiro vertical.

## Estilo
Limpo e direto, foco em conversão. Tipografia forte no Hero, corpo legível,
um único tom de destaque (accent) reservado pra ações.

## Cores (tokens → `--color-*` no @theme)
| Token | Valor (HSL) | Uso |
|---|---|---|
| `background` | `0 0% 100%` | fundo da página |
| `foreground` | `222 47% 11%` | texto principal |
| `primary` | `222 47% 11%` | elementos sólidos escuros |
| `primary-foreground` | `0 0% 100%` | texto sobre primary |
| `accent` | `24 95% 53%` | CTAs, destaques (laranja) |
| `accent-foreground` | `0 0% 100%` | texto sobre accent |
| `muted` | `210 40% 96%` | fundos secundários (footer) |
| `muted-foreground` | `215 16% 47%` | texto de apoio |
| `border` | `214 32% 91%` | linhas e bordas |

## Tipografia
- Display (títulos): **Poppins** 600/700 → `font-display`.
- Corpo: **Inter** → `font-sans` (padrão).

## Espaçamento / forma
- Raio: `--radius-lg` 0.75rem (`rounded-lg`), com `md`/`sm` derivados.
- Seções com `py-24 sm:py-32`; container `max-w-7xl px-6`.

## Efeitos
- Transições suaves (150–300ms) em hover/focus.
- Foco visível: `ring-2 ring-accent ring-offset-2`.
- Respeitar `prefers-reduced-motion`.

## Anti-padrões (evitar)
- Cor crua (`#hex`) fora dos tokens.
- Mais de um tom de destaque competindo.
- Emoji como ícone (usar lucide-react).
- Texto cinza-claro sobre branco abaixo de 4.5:1 de contraste.
