---
name: Yumi Mix
description: Loja clara de decoração e organização para a casa; cartões brancos bem arredondados flutuando sobre um chão névoa, no capricho de Apple Store e Allbirds.
colors:
  papel: "#f5f5f3"
  branco: "#ffffff"
  nevoa: "#ececea"
  cinza: "#d9d9d5"
  tinta: "#17181c"
  tinta-hover: "#2b2d33"
  tinta-suave: "#5c606a"
  linha: "rgb(23 24 28 / 0.09)"
  dourado: "#b8955a"
  dourado-claro: "#f3ead9"
  comodo-banheiro: "#d5e3df"
  comodo-cozinha: "#f6dfa6"
  comodo-garagem: "#d3d9e3"
  comodo-natal: "#efcfc6"
  erro: "#b3261e"
  erro-fundo: "#fdecea"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 750
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum'"
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
  button:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 650
rounded:
  campo: "14px"
  chip: "16px"
  foto: "20px"
  cartao: "28px"
  palco: "32px"
  pilula: "999px"
spacing:
  grade: "12px"
  grade-sm: "20px"
  gutter: "16px"
  gutter-sm: "24px"
  secao: "64px"
  secao-sm: "96px"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.pilula}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.tinta-hover}"
  button-outline:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    typography: "{typography.button}"
    rounded: "{rounded.pilula}"
    padding: "14px 24px"
  button-outline-hover:
    backgroundColor: "{colors.nevoa}"
  button-round:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pilula}"
    size: "44px"
  pill-nav:
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.pilula}"
    padding: "8px 15px"
  pill-nav-active:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.branco}"
  painel:
    backgroundColor: "{colors.branco}"
    rounded: "{rounded.cartao}"
  cartao-peca:
    backgroundColor: "{colors.branco}"
    rounded: "{rounded.cartao}"
    padding: "8px"
  chip-variante:
    backgroundColor: "{colors.branco}"
    rounded: "{rounded.chip}"
  input:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.campo}"
    padding: "14px 16px"
  input-focus:
    backgroundColor: "{colors.branco}"
---

# Design System: Yumi Mix

## Overview

**Creative North Star: "A Loja Clara"** (régua de capricho: Apple Store e Allbirds).

Uma loja de casa clara e confiável: fotos grandes em cartões brancos bem arredondados que flutuam sobre um chão névoa, muito respiro e sombra macia no lugar de linhas. Grafite no texto e na ação principal; o dourado da marca aparece só no logo e em pequenos detalhes. A vitrine persuade (banner da campanha, fotos dos cômodos e as peças logo em seguida).

**Key Characteristics:**
- Chão névoa, superfícies brancas com sombra em duas camadas, nenhuma linha divisória.
- Cantos generosos: 28px em cartões e painéis, 32px no banner e no topo do rodapé, pílula em botões e navegação.
- Uma família, Figtree; títulos 750 com tracking fechado e segunda parte em tom suave.
- Cabeçalho branco translúcido (papel/80 + blur) com navegação em pílula.
- Movimento só em CSS: cartão que sobe, fotos em dissolve.

## Colors

Neutros quentes quase brancos, grafite profundo e um dourado discreto.

### Primary
- **Grafite** (tinta): texto, botão principal, pílula ativa, rodapé, foco. Hover do botão em **Grafite Aceso** (tinta-hover).

### Secondary
- **Dourado da Marca** (dourado): logo, pontos da faixa de garantias, cursor de texto.
- **Champanhe** (dourado-claro): fundo de ícones de garantia, seleção de texto, hover do botão claro.

### Neutral
- **Névoa Clara** (papel): chão da página, fundo dos campos e da caixa de total. **Branco** (branco): cartões, painéis, chips.
- **Névoa** (nevoa): faixa de garantias, fundo das molduras, hover de pílula e contorno. **Cinza** (cinza): barra de rolagem.
- **Grafite Suave** (tinta-suave): texto secundário, dicas, placeholders. **Contorno** (linha): contorno interno de chip em repouso.

### Cômodos
Cada cômodo tem uma cor de fundo (campo `cor` em `src/data/catalogo.ts`): Banheiro verde-água, Cozinha amarelo-manteiga, Garagem azul-acinzentado, Natal rosa-tijolo. Ela aparece no painel da home, no chip do menu e na página da categoria, sempre com cartões brancos por cima.

**The Cor é Lugar Rule.** A cor do cômodo só pinta superfície grande e chip, nunca botão ou texto. Texto direto sobre ela só em grafite (o grafite suave não tem contraste em Garagem e Natal).

**The Dourado de Detalhe Rule.** Dourado é ponto, preenchimento de selo ou fundo de ícone, sempre com texto grafite por cima; nunca cor de texto, de link ou de botão principal.

## Typography

**Fonte única:** Figtree (`next/font`), com ui-sans-serif e system-ui de reserva. Números tabulares no corpo inteiro.

### Hierarchy
- **Headline** (750, 2rem → 3.25rem, 1.02): título da home e da categoria.
- **Title** (750, 1.75rem → 2.25rem, 1.05): nome do cômodo e "Combina com esta". Sobre a foto do cômodo: 1.125rem → 1.5rem.
- **Body** (400, 1rem, 1.6): texto corrido, `max-w-prose`; nome de peça no cartão 0.9375rem → 1rem, 600.
- **Label** (600, 0.875rem, 1.25): rótulo de campo, pílulas, termos de ficha. Botões 0.9375rem, 650. Selos 0.6875rem → 0.75rem, 600.

**The Título em Dois Tons Rule.** Todo título usa 750, tracking -0.035em e quebra balanceada; a segunda parte vem no mesmo peso em tom suave (`.italico`, currentColor a 52%), que funciona em fundo claro e escuro. Não há itálico de verdade nem segunda família.

## Layout

Contêiner de 80rem, margem 16px → 24px. Painéis de cômodo com raio 32px, separados por 16px → 20px, com margem de 8px no celular. Com número ímpar de peças, a última ocupa as duas colunas abaixo de `lg`, com foto 3:2 (`largo` no `ProductTile`; ponto de foco em `FOCO`, `FotosPeca.tsx`). Grade de cartões com respiro de 12px → 20px; 2 colunas no celular, 4 a partir de `lg`; em `xl` a home tem 5 colunas e cada cômodo ocupa só as que tem de peças.

**The Espaço e Superfície Rule.** Separação é feita por espaço, mudança de superfície (papel ↔ branco ↔ grafite) e sombra; nunca por linhas divisórias, bordas ou `divide-*`.

## Elevation & Depth

Camadas com sombra macia: o chão é plano, as superfícies brancas flutuam e sobem ao responder ao cursor. Sombras sempre em grafite translúcido, desfocadas e projetadas para baixo; os valores exatos estão no sidecar.

- **Cartão** (repouso de painel, cartão, pílula de categoria, botão redondo).
- **Alto** (cartão sob o cursor).
- **Botão** (sombra própria da pílula grafite, que se abre no hover).

**The Sobe ao Toque Rule.** Só o que é clicável sobe: cartão de peça e de cômodo sobem 4px e trocam para a sombra alta; o botão principal sobe 1px e afunda (scale 0.98) ao pressionar.

## Shapes

Tudo arredondado e sem contorno. Raio 28px em cartões e painéis, 20px em molduras de foto e itens internos, 16px em chips e caixas de aviso, 14px em campos, 32px nos palcos grandes, pílula em botões, navegação, selos e contadores. Contornos, quando existem, são sombras internas de 1.5–2px (chip).

## Components

### Buttons
- **Principal** (`.botao-principal`): pílula grafite, texto branco, seta que avança 3px no hover; um por tarefa. Desabilitado a 45%.
- **Claro** (só sobre foto e faixa escura): pílula branca com hover champanhe; par translúcido (branco/15 + blur).
- **Loja** (`BotaoLoja`): pílula na cor da marca, com o preço daquela loja quando a peça está nas duas; a mais barata vem primeiro, com selo grafite "Menor preço" de 12px (nunca "Promoção": não é desconto).
- **Barra de compra** (celular): botão da loja mais barata fixo embaixo, só enquanto os botões da página estão fora da tela.

### Chips
- **Variante e entrega** (`.chip-variante`): branco, raio 16px, contorno interno de 1.5px; escolhido ganha contorno grafite de 2px + sombra.
- **Selo de prazo**: na página da peça, sempre. No cartão, só quando a peça não é pronta entrega (nada cobre a foto à toa).

### Cards / Containers
- **Painel** (`.painel`): branco, 28px, sombra cartão; formulários, resumos, garantias.
- **Cartão de peça** (`ProductTile`): moldura quadrada de 20px dentro de cartão de 28px com 8–10px de respiro; nome, "a partir de", preço e bolinhas de cor embaixo.
- **Cômodo**: miniatura quadrada com nome embaixo no celular; no computador, foto 8:5 com véu grafite, nome e número de peças. Leva à seção na própria home.
- **Veja de perto** (`VejaDePerto`): três cortes de 5s sem som, de gravações reais; tocam ao entrar na tela, param sozinhos e viram imagem parada com movimento reduzido.
- **Benefícios** (`highlights`): até três linhas com selo champanhe sob o preço, só o que a descrição confirma.

### Navigation
- Cabeçalho sticky translúcido; links em pílula dentro de uma cápsula branca; ativa em grafite. Chips de categoria brancos em trilho rolável logo abaixo. Rodapé grafite com topo arredondado (32px) e links com sublinhado que corre (`.link-linha`).

### Fotos (`FotosPeca`)
Fotos empilhadas com dissolve de 900ms (a nova cobre a anterior, nunca passa pelo branco); no cartão, só com mouse, após 250ms e a cada 2,2s. A foto cresce 4% em 900ms no hover. Fotos de fornecedor com etiqueta impressa recebem `recorte`: aproximação de 1.3× pelo canto oposto para tirar o texto do quadro. As fotos dos cômodos (`image` em `categories`) são de ambiente, sem texto.

### Movimento
Só CSS, curva `--ease-galeria`. Entradas (`.surgir`) e rolagem suave ficam dentro de `prefers-reduced-motion: no-preference`; o dissolve também desliga em reduced-motion.

## Do's and Don'ts

### Do:
- **Do** separar blocos com espaço e troca de superfície; painel branco sobre papel é a unidade.
- **Do** usar 28px em cartões e painéis, pílula em toda ação e navegação.
- **Do** escrever títulos em dois tons (`.titulo` + `.italico`) nas seções da vitrine.
- **Do** manter o preço ("a partir de") visível em todo cartão de peça.
- **Do** usar como capa uma foto que mostre a peça inteira, sem texto (exceção pedida pelo dono: suporte da lavadora).
- **Do** manter 44px de altura mínima em botões e chips.
- **Do** aplicar `recorte` a toda foto de fornecedor que traga etiqueta de texto.

### Don't:
- **Don't** usar linhas divisórias, bordas de 1px ou cantos retos.
- **Don't** usar dourado como cor de texto ou na ação principal.
- **Don't** introduzir outra família tipográfica, rótulos em caixa alta acima de títulos ou biblioteca de animação.
- **Don't** criar modo escuro; os palcos grafite são superfícies, não um tema.
