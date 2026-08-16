# Handle — redesign "Punch editorial" (tipografia + cor em bloco)

Date: 2026-08-16
Branch: `redesign/punch-editorial`

## Contexto

O usuário pediu pra deixar a paleta Noir & Bordô (preto `#000000`, branco `#FFFFFF`, bordô `#6D001A`) mais "blocada, aparente" na landing, e mandou duas imagens de referência tipográfica: uma assinatura em brush script vermelho ("Estrella") e um pareamento de fonte bem pesada/blocada ("Arial Bold + Epic Pro"). Pesquisa de mercado (landing pages de agência que convertem em 2026) confirma que blocos de cor cheia por seção + tipografia bem pesada é padrão validado, não modismo.

Decisões já fechadas com o usuário (via brainstorming):
- As duas imagens são **inspiração tipográfica**, não ativos a embutir no site.
- "Mais blocada" = **seções inteiras em cor cheia**, alternando, não só elementos de UI.
- Escopo é **reestilizar o que já existe** — mesma estrutura de seções, mesma ordem, mesmo copy. Não é um redesenho estrutural.

## Tipografia

| Papel | Antes | Depois |
|---|---|---|
| Display (`--font-display`) | Fraunces (serifa leve) | **Anton** (Google Font, peso único bem pesado, nativa em caixa alta) |
| Corpo (`--font-body`) | Inter | Inter (sem mudança) |
| Ênfase (`<em>`) | itálico + cor accent | **Permanent Marker** (brush script, mesma família visual do "Estrella") + cor accent, sem itálico |

`--font-display` é usado em: `h1`/`h2`/`h3` (regra global), wordmark "HANDLE" (nav + footer), número "5 anos de estúdio" (hero), labels e título do modal (services), citação (manifesto). A regra global `h1,h2,h3{font-weight:300}` e as classes `font-light` espalhadas nesses elementos somem — Anton só tem um peso, e é visualmente bold por design.

`<em>` só é usado uma vez hoje (hero: "a mesma mão"). Não expandir esse uso — script fica reservado, não vira padrão de ênfase geral.

**Fora do escopo:** o SVG do ticket de e-mail (`EmailBadge` em `cta.tsx`) usa `fontFamily="var(--font-display)"` num texto congelado — como é `<text>` de SVG com cor/fonte já pinada por decisão anterior, a troca de `--font-display` vai refletir lá também (só a família da fonte, não a cor, que já está congelada em hex). Aceitável — é só a tipografia acompanhando, o freeze era sobre cor.

## Cor em bloco — mecanismo

Duas classes novas em `globals.css`, cada uma redefinindo as custom properties de cor localmente (`--color-background`, `--color-foreground`, `--color-card`, `--color-muted`, `--color-muted-foreground`, `--color-secondary`, `--color-border`, `--color-accent`, `--color-ink-soft`). Como todo componente já lê cor via essas variáveis (`bg-background`, `text-foreground`, `text-accent` etc.), basta envolver a `<section>` com a classe — nenhum componente interno muda.

- `.section-invert` — fundo preto, texto branco
- `.section-accent` — fundo bordô, texto branco

Sem classe = tema padrão (fundo branco, texto preto), como já existe hoje em `:root`.

### Tokens — variante escura (`.section-invert`)

| Token | Valor OKLCH | Nota |
|---|---|---|
| background | `oklch(0% 0 0)` | preto puro |
| foreground | `oklch(100% 0 0)` | branco puro |
| card | `oklch(8% 0.0050 18.5)` | painel levemente mais claro que o fundo |
| card-foreground | `oklch(100% 0 0)` | |
| secondary | `oklch(12% 0.0050 18.5)` | |
| muted | `oklch(16% 0.0060 18.5)` | |
| muted-foreground | `oklch(62% 0.0110 18.5)` | 5.7:1 no bg, 5.6:1 no card |
| border | `oklch(24% 0.0080 18.5)` | |
| accent | `oklch(65% 0.1600 18.5)` | bordô clareado — o bordô original (33.88%) só dá 1.67:1 no preto, não serve como texto aqui |
| ink-soft | `oklch(85% 0.0080 18.5)` | 13:1 no bg — texto secundário mais próximo do branco que o muted-foreground |

### Tokens — variante bordô (`.section-accent`)

| Token | Valor OKLCH | Nota |
|---|---|---|
| background | `oklch(33.88% 0.1358 18.5)` | bordô `#6D001A` |
| foreground | `oklch(100% 0 0)` | branco, 12.61:1 |
| card | `oklch(38% 0.1300 18.5)` | |
| card-foreground | `oklch(100% 0 0)` | |
| secondary | `oklch(40% 0.1250 18.5)` | |
| muted | `oklch(42% 0.1200 18.5)` | |
| muted-foreground | `oklch(80% 0.0400 18.5)` | 6.6:1 no bg |
| border | `oklch(48% 0.1100 18.5)` | |
| accent | `oklch(100% 0 0)` | branco — bordô-sobre-bordô é ilegível, então o papel de "accent" vira branco aqui (hoje nenhum elemento usa `text-accent` dentro das seções bordô, então isso é preventivo) |
| ink-soft | `oklch(92% 0.0200 18.5)` | |

Todos os valores conferidos via conversão OKLCH→sRGB linear real (não aproximação), contraste calculado pela fórmula WCAG.

## Ritmo por seção

| # | Seção | Classe | Fundo/texto |
|---|---|---|---|
| — | Hero | (padrão) | branco / preto |
| 001 | Serviços | `.section-invert` | preto / branco |
| — | Manifesto (citação) | `.section-accent` | bordô / branco |
| 002 | Trabalho | (padrão) | branco / preto — cards do portfólio sem fundo competindo |
| 003 | Processo | `.section-invert` | preto / branco |
| 004 | Contato (CTA) | `.section-accent` | bordô / branco |
| — | Rodapé | `.section-invert` | preto / branco |

Bordô aparece só 2x (pontuação), preto e branco carregam a estrutura.

## Fora do escopo (mantido congelado)

Card-stack "Próximo trabalho" (`animate-card-animation.tsx`) e o ticket de e-mail (`EmailBadge` em `cta.tsx`) continuam com cor hex literal, fora do sistema de tokens — mesma decisão já documentada em `2026-08-05-ink-and-clay-palette-design.md`. A troca de seção em que o CTA (`cta.tsx`) está inserido (`.section-accent`) não afeta o badge, que já é hex fixo.

## Arquivos tocados

- `app/layout.tsx` — troca import de fonte (Fraunces → Anton, + Permanent Marker)
- `app/globals.css` — novo peso de heading, classes `.section-invert`/`.section-accent`, ajuste do `em`
- `components/site/hero.tsx`, `services.tsx`, `manifesto.tsx`, `work.tsx`, `process.tsx`, `cta.tsx`, `footer.tsx` — envolver com a classe de seção certa (ou remover `font-light` onde não faz mais sentido)
- `components/site/nav.tsx` — sem troca de cor (nav é overlay fixo, mantém neutro/blur), só remove `font-light` se houver

## Testes

Verificação manual no browser (preview local): cada seção renderiza com o par bg/texto certo, contraste visualmente ok, `em` no hero usa Permanent Marker, `<title>`/wordmark usam Anton, nenhuma seção herdando cor errada por especificidade CSS. Sem teste automatizado — é puramente visual/CSS, não tem lógica para cobrir com asserts.
