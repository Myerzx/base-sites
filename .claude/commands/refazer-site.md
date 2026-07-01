---
description: Refaz o site de um cliente do zero, do design ao código limpo
argument-hint: [URL do site atual ou descrição do negócio]
---

Você vai refazer o site para: $ARGUMENTS

Siga este pipeline, em ordem, sem pular etapas. Pare e me mostre o resultado ao
fim de cada etapa antes de seguir pra próxima.

1. **Briefing.** Identifique: tipo de negócio, público, e o que o site precisa
   converter (ligação, WhatsApp, reserva, visita). Se passei uma URL de referência,
   aponte objetivamente o que está ruim nela: estrutura, hierarquia, mobile,
   velocidade percebida, clareza do CTA.

2. **Design.** Delegue ao subagente `designer` pra gerar o design system com a
   skill ui-ux-pro-max e gravar em `design-system/MASTER.md`. Não escreva código ainda.

3. **Conteúdo.** Preencha `src/content/site.ts` com textos, serviços, contatos e
   CTAs reais. Nada de lorem ipsum — se faltar informação do cliente, deixe
   placeholders marcados com `// TODO:`.

4. **Frontend.** Delegue ao subagente `frontend` pra implementar as seções
   seguindo ESTRITAMENTE o `design-system/MASTER.md` e o `src/content/site.ts`.
   Código limpo, um componente por seção, zero conteúdo hardcoded.

5. **Revisão final.** Rode o checklist de entrega do CLAUDE.md (contraste, hover,
   responsivo 375/768/1024/1440, sem emoji como ícone, foco visível). Liste o que
   ficou pendente.

Ao final, me diga o que rodar pra ver (`npm run dev`) e o que ainda depende de
informação do cliente.
