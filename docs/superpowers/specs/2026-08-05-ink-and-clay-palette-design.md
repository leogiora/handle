# Órbita — paleta "Ink & Clay" + prova social

Date: 2026-08-05
Branch: `palette/ink-and-clay`

## Contexto

Pesquisa de mercado (landing pages de estúdios/agências que convertem bem) + banco de paletas da ui-ux-pro-max confirmaram que a direção anterior (porcelana/bronze) já batia com o arquétipo "Luxury/Premium Brand" validado — não era uma paleta errada. A troca pedida é uma evolução de categoria, não correção de erro: de um tom porcelana claro/bronze para um tom pedra mais encorpado/terracota, seguindo a tendência 2026 de "neutro dominante + um acento intencional com mais densidade cromática".

## Paleta (OKLCH, contraste WCAG AA verificado nos dois fundos — bg e card)

| Token | Valor | Notas |
|---|---|---|
| background | oklch(90.90% 0.0178 81.3) `#E7E0D4` | pedra/greige |
| foreground | oklch(23.40% 0.0112 73.4) `#211D18` | 12.77:1 no bg |
| card | oklch(94.20% 0.0160 82.8) `#F1EBE0` | |
| muted-foreground | oklch(50.00% 0.0120 81.7) `#67635c` | 4.55:1 bg / 5.03:1 card |
| ink-soft | oklch(40.00% 0.0180 81.7) `#4D473D` | 7.01:1 bg / 7.75:1 card |
| accent (terracota) | oklch(51.50% 0.1308 41.9) `#A34922` | 4.53:1 no bg |

## Escopo protegido

Por pedido explícito, dois componentes ficam **inteiramente** fora da troca de paleta (cor E animação): o card-stack "Próximo trabalho" (`animate-card-animation.tsx`) e o "ticket" de e-mail do CTA (`EmailBadge` em `cta.tsx`). Como ambos liam as cores via CSS custom properties (`var(--color-*)`), a troca global os afetaria por tabela — a solução foi congelar as cores desses dois componentes como hex literal, no valor exato que tinham antes da troca, desacoplando-os do sistema de tokens.

## Prova social

Estatística real fornecida pelo usuário: 5 anos de estúdio. Adicionada como um stat discreto no Hero, ao lado do subheadline — não é uma nova seção, é uma linha a mais no bloco que já existia. Sem depoimentos, logos ou métricas fabricadas (nenhum dado desse tipo existe ainda).
