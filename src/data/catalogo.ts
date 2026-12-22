import type { Category, Product } from "@/lib/catalog";

// Catálogo da loja: é aqui que se edita peça, preço, foto e link. Preços em centavos (1862 = R$ 18,62).
// A ordem da lista é a ordem da vitrine. Fotos e vídeos ficam em public/produtos/<pasta>/.
// shortName: nome do cartão. highlights: até 3 benefícios que a descrição confirma. videoReal: gravação da peça de verdade (ganha destaque).
// shopeeUrl/mercadoLivreUrl: vários links do mesmo anúncio separados por espaço (o botão alterna).

export const categories: Category[] = [
  { slug: "banheiro", name: "Banheiro", cor: "#d5e3df", image: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/main_images/2.jpg" },
  { slug: "cozinha", name: "Cozinha e café", cor: "#f6dfa6", image: "/produtos/suporte_gancho_bananas_multiuso_preto/main_images/1.jpg" },
  { slug: "garagem", name: "Garagem e oficina", cor: "#d3d9e3", image: "/produtos/suporte_organizador_bancada_parafusadeira/main_images/2.jpg" },
  { slug: "natal", name: "Natal", cor: "#efcfc6", image: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/main_images/6.jpg" },
];

export const products: Product[] = [
  {
    slug: "suporte-lavadora-alta-pressao",
    name: "Suporte de Parede para Lavadora de Alta Pressão",
    shortName: "Suporte para lavadora",
    description:
      "Suporte de parede para guardar a lavadora de alta pressão (compatível com Electrolux, WAP e Vonder) fora do chão da área de serviço.",
    highlights: ["Tira a lavadora do chão", "Serve em Electrolux, WAP e Vonder"],
    dimensions: "22 × 16 × 11 cm",
    category: "garagem",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/suporte_parede_lavadora_alta_pressao_organizador_c/product_videos/1.mp4",
    videoReal: true,
    shopeeUrl: "https://shopee.com.br/Suporte-Parede-Lavadora-Alta-Press%C3%A3o-Compat%C3%ADvel-WAP-Vonder-Electrolux-Organizador-Oficina-Garagem-i.1795481518.58265786516",
    shopeePriceCents: 4090,
    mercadoLivreUrl: "https://www.mercadolivre.com.br/suporte-parede-lavadora-alta-pressao-gancho-instalacao-facil/up/MLBU4614599109",
    mercadoLivrePriceCents: 4460,
    images: [
      { url: "/produtos/suporte_parede_lavadora_alta_pressao_organizador_c/main_images/anuncio-1.webp", alt: "Suporte de parede segurando a lavadora de alta pressão" },
      { url: "/produtos/suporte_parede_lavadora_alta_pressao_organizador_c/main_images/anuncio-2.webp", alt: "Suporte de parede para lavadora instalado na garagem" },
      { url: "/produtos/suporte_parede_lavadora_alta_pressao_organizador_c/main_images/anuncio-3.webp", alt: "Como medir a abertura da alça da lavadora: a partir de 11 cm" },
      { url: "/produtos/suporte_parede_lavadora_alta_pressao_organizador_c/main_images/anuncio-4.webp", alt: "Duas formas de pendurar a lavadora no suporte" },
    ],
    variants: [
      { id: "suporte-lavadora-alta-pressao--unico", name: "Padrão", material: "Aço e plástico", colorHex: "#4a4a48", priceCents: 4090 },
    ],
  },
  {
    slug: "kit-ganchos-adesivos-parede",
    name: "Kit 3 Ganchos Adesivos para Parede",
    description:
      "Três ganchos adesivos para toalhas, roupões ou utensílios. Cola na parede sem furar e já aguenta o uso do dia a dia.",
    highlights: ["Cola sem furar a parede", "Vêm três ganchos"],
    dimensions: "6 × 6 × 4 cm (cada gancho)",
    category: "banheiro",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/kit_3_ganchos_adesivos_para_parede_tolhas_cabide_m/product_videos/1.mp4",
    videoReal: true,
    shopeeUrl: "https://shopee.com.br/Kit-3-Ganchos-de-Paredes-Adesivo-Para-Toalhas-Banheiro-e-Cozinha-Fixa%C3%A7%C3%A3o-Sem-Furo-i.1795481518.58269909639",
    shopeePriceCents: 1862,
    mercadoLivreUrl: "https://produto.mercadolivre.com.br/MLB-5343533095-kit-3-gancho-adesivo-parede-banheiro-pendurar-toalha-3m-_JM https://produto.mercadolivre.com.br/MLB-7759840558-kit-3-gancho-adesivo-parede-banheiro-pendurar-toalha-3m-_JM",
    mercadoLivrePriceCents: 2190,
    images: [
      { url: "/produtos/kit_3_ganchos_adesivos_para_parede_tolhas_cabide_m/main_images/capa.jpg", alt: "Gancho adesivo na parede da entrada, com boné e bolsa pendurados" },
      { url: "/produtos/kit_3_ganchos_adesivos_para_parede_tolhas_cabide_m/main_images/5.jpg", alt: "Ganchos adesivos no quarto, com jaqueta e bolsa pendurada" },
      { url: "/produtos/kit_3_ganchos_adesivos_para_parede_tolhas_cabide_m/main_images/6.jpg", alt: "Ganchos adesivos no banheiro e na cozinha, com toalhas" },
    ],
    variants: [
      { id: "kit-ganchos-adesivos-parede--unico", name: "Padrão", material: "Plástico ABS", colorHex: "#f2f1ec", priceCents: 1862 },
    ],
  },
  {
    slug: "kit-saboneteira-parede-2-ganchos",
    name: "Kit Saboneteira de Parede com 2 Ganchos",
    description:
      "Saboneteira com dreno para a água não empoçar, mais dois ganchos de apoio ao lado. Fixação adesiva, sem parafuso.",
    highlights: ["A água escoa, não empoça", "Cola sem parafuso", "Vem com dois ganchos"],
    dimensions: "16 × 9 × 6 cm",
    category: "banheiro",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/product_videos/1.mp4",
    videoReal: true,
    shopeeUrl: "https://shopee.com.br/Kit-Banheiro-Preto-com-Saboneteira-e-2-Suportes-de-Parede-Autoadesivos-i.1795481518.58220733112",
    images: [
      { url: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/main_images/2.jpg", alt: "Ganchos e saboneteira de parede instalados no banheiro" },
      { url: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/main_images/8.jpg", alt: "Detalhe do gancho do kit" },
      { url: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/main_images/5.jpg", alt: "Detalhe da saboneteira de parede com água escoando" },
    ],
    variants: [
      { id: "kit-saboneteira-parede-2-ganchos--unico", name: "Preto", material: "Plástico ABS", colorHex: "#2a2a2a", priceCents: 2790 },
      { id: "kit-saboneteira-parede-2-ganchos--branco", name: "Branco", material: "Plástico ABS", colorHex: "#f2f1ec", priceCents: 2790, imageUrl: "/produtos/kit_saboneteira_de_parede_2_ganchos_adesivo_sem_fu/main_images/branco.png" },
    ],
  },
  {
    slug: "kit-porta-copos-cafe",
    name: "Kit Suporte Porta-copos Descartáveis",
    description:
      "Organizador de copos descartáveis para o cantinho do café ou da água. Mantém a bancada livre e os copos sempre à mão.",
    highlights: ["Libera a bancada", "Copos sempre à mão"],
    dimensions: "9 × 9 × 23 cm",
    category: "cozinha",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/kit_suporte_porta_copos_descartaveis_para_cantinho/product_videos/1.mp4",
    shopeeUrl: "https://shopee.com.br/Kit-Suporte-Porta-Copos-Descart%C3%A1veis-Para-Cantinho-do-Caf%C3%A9-Organizador-de-Copos-Pl%C3%A1stico-Para-Escrit%C3%B3rio-i.1795481518.58220419173",
    shopeePriceCents: 2972,
    images: [
      { url: "/produtos/kit_suporte_porta_copos_descartaveis_para_cantinho/main_images/cinza.jpg", alt: "Suporte porta-copos descartáveis no cantinho do café" },
    ],
    variants: [
      { id: "kit-porta-copos-cafe--branco", name: "Branco", material: "Plástico", colorHex: "#f2f1ec", priceCents: 2972, imageUrl: "/produtos/kit_suporte_porta_copos_descartaveis_para_cantinho/variant_images/branco.jpg" },
      { id: "kit-porta-copos-cafe--cinza", name: "Cinza", material: "Plástico", colorHex: "#8c8c87", priceCents: 2972, imageUrl: "/produtos/kit_suporte_porta_copos_descartaveis_para_cantinho/variant_images/cinza.jpg" },
      { id: "kit-porta-copos-cafe--preto", name: "Preto", material: "Plástico", colorHex: "#2a2a2a", priceCents: 2972, imageUrl: "/produtos/kit_suporte_porta_copos_descartaveis_para_cantinho/variant_images/preto.jpg" },
    ],
  },
  {
    slug: "letreiro-feliz-natal",
    name: "Letreiro Feliz Natal Decorativo",
    description:
      "Letreiro \"Feliz Natal\" com floco de neve, pronto para a mesa, a estante ou o centro da sala nessa época do ano.",
    highlights: ["Pronto para a mesa ou a estante", "Quatro cores"],
    dimensions: "32 × 9 × 2 cm",
    category: "natal",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/product_videos/1.mp4",
    shopeeUrl: "https://shopee.com.br/Enfeite-Natalino-Feliz-Natal-Letreiro-Decora%C3%A7%C3%A3o-de-Natal-Vermelho-Verde-Branco-Dourado-i.1795481518.58271517093",
    shopeePriceCents: 1989,
    images: [
      { url: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/main_images/dourado.jpg", alt: "Letreiro Feliz Natal nas 4 cores disponíveis" },
      { url: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/main_images/6.jpg", alt: "Letreiro Feliz Natal branco sobre a mesa" },
      { url: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/main_images/vermelho.jpg", alt: "Letreiro Feliz Natal vermelho junto à árvore" },
    ],
    variants: [
      { id: "letreiro-feliz-natal--branco", name: "Branco", material: "MDF", colorHex: "#f2f1ec", priceCents: 1989, imageUrl: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/variant_images/branco.jpg" },
      { id: "letreiro-feliz-natal--dourado", name: "Dourado", material: "MDF", colorHex: "#c6a469", priceCents: 1989, imageUrl: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/variant_images/dourado.jpg" },
      { id: "letreiro-feliz-natal--verde", name: "Verde", material: "MDF", colorHex: "#3f6b4a", priceCents: 1989, imageUrl: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/variant_images/verde.jpg" },
      { id: "letreiro-feliz-natal--vermelho", name: "Vermelho", material: "MDF", colorHex: "#b3261e", priceCents: 1989, imageUrl: "/produtos/letreiro_feliz_natal_vermelho_decorativo_para_mesa/variant_images/vermelho.jpg" },
    ],
  },
  {
    slug: "saboneteira-autodrenagem",
    name: "Saboneteira Minimalista com Autodrenagem",
    description:
      "Saboneteira com autodrenagem: a água escoa sozinha e o sabonete fica seco por mais tempo. Pia sempre organizada.",
    highlights: ["A água escoa sozinha", "Sabonete seco por mais tempo"],
    dimensions: "13 × 9 × 3 cm",
    category: "banheiro",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/product_videos/1.mp4",
    videoReal: true,
    shopeeUrl: "https://shopee.com.br/Saboneteira-Minimalista-com-Autodrenagem-para-Pia-Organizada-e-Banheiro-Moderno-i.1795481518.58220724931",
    shopeePriceCents: 1515,
    images: [
      { url: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/main_images/7.jpg", alt: "Saboneteira minimalista na pia do banheiro" },
      { url: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/main_images/branco.jpg", alt: "Saboneteira minimalista ao lado da torneira" },
      { url: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/main_images/8.jpg", alt: "Mão segurando o sabonete sobre a saboneteira" },
    ],
    variants: [
      { id: "saboneteira-autodrenagem--branco", name: "Branco", material: "Silicone", colorHex: "#f2f1ec", priceCents: 1515, imageUrl: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/variant_images/branco.jpg" },
      { id: "saboneteira-autodrenagem--preto", name: "Preto", material: "Silicone", colorHex: "#2a2a2a", priceCents: 1515, imageUrl: "/produtos/saboneteira_minimalista_com_autodrenagem_para_pia_/variant_images/preto.jpg" },
    ],
  },
  {
    slug: "suporte-saboneteira-autoadesiva",
    name: "Suporte Saboneteira de Parede Autoadesiva",
    shortName: "Saboneteira de parede",
    description:
      "Suporte com dreno para porta-sabão, direto na parede do banheiro, cozinha ou lavanderia. Fixação adesiva, sem parafuso.",
    highlights: ["Tem dreno para a água", "Cola sem parafuso"],
    dimensions: "11 × 8 × 5 cm",
    category: "banheiro",
    readyToShip: true,
    productionDays: 2,
    videoUrl: "/produtos/suporte_saboneteira_parede_autoadesiva_porta_sabao/product_videos/1.mp4",
    videoReal: true,
    shopeeUrl: "https://shopee.com.br/Suporte-Saboneteira-Parede-Autoadesiva-Porta-Sab%C3%A3o-Drenagem-Organizador-Banheiro-Cozinha-Lavanderia-i.1795481518.22899885220",
    shopeePriceCents: 1630,
    images: [
      { url: "/produtos/suporte_saboneteira_parede_autoadesiva_porta_sabao/main_images/5.jpg", alt: "Suporte saboneteira instalado no box do chuveiro" },
      { url: "/produtos/suporte_saboneteira_parede_autoadesiva_porta_sabao/main_images/6.jpg", alt: "Suporte saboneteira na parede do banheiro" },
      { url: "/produtos/suporte_saboneteira_parede_autoadesiva_porta_sabao/main_images/preto.jpg", alt: "Suporte saboneteira preto ao lado da pia" },
    ],
    variants: [
      { id: "suporte-saboneteira-autoadesiva--branco", name: "Branco", material: "Plástico", colorHex: "#f2f1ec", priceCents: 1630 },
      { id: "suporte-saboneteira-autoadesiva--preto", name: "Preto", material: "Plástico", colorHex: "#2a2a2a", priceCents: 1630 },
    ],
  },
  {
    slug: "suporte-gancho-bananas-preto",
    name: "Suporte Gancho para Pendurar Bananas Multiuso Preto",
    shortName: "Gancho para bananas",
    description:
      "Deixa o cacho de bananas pendurado, longe da bancada: as frutas não amassam, não ficam marcadas e duram mais tempo bonitas. Base redonda e estável, haste curva com acabamento preto fosco que combina com qualquer cozinha. Multiuso: também segura uvas, chaveiros, fones de ouvido ou bijuterias.",
    highlights: ["As frutas não amassam", "Base estável", "Serve para uvas e fones"],
    dimensions: "15 cm de base × 23 cm de altura",
    category: "cozinha",
    readyToShip: true,
    productionDays: 2,
    mercadoLivreUrl: "https://produto.mercadolivre.com.br/MLB-5034767031-suporte-gancho-para-pendurar-bananas-multiuso-preto-_JM",
    mercadoLivrePriceCents: 2970,
    images: [
      { url: "/produtos/suporte_gancho_bananas_multiuso_preto/main_images/1.jpg", alt: "Suporte preto com cacho de bananas pendurado na bancada da cozinha" },
      { url: "/produtos/suporte_gancho_bananas_multiuso_preto/main_images/2.jpg", alt: "Suporte para bananas sobre a mesa de madeira" },
      { url: "/produtos/suporte_gancho_bananas_multiuso_preto/main_images/3.jpg", alt: "Suporte para bananas junto à janela da cozinha" },
      { url: "/produtos/suporte_gancho_bananas_multiuso_preto/main_images/medidas.jpg", alt: "Medidas do suporte: 23 cm de altura e base de 15 cm" },
    ],
    variants: [
      { id: "suporte-gancho-bananas-preto--preto", name: "Preto", material: "PLA", colorHex: "#2a2a2a", priceCents: 2970 },
    ],
  },
  {
    slug: "suporte-bancada-parafusadeira",
    name: "Suporte Organizador Fixo Bancada Para Parafusadeira",
    shortName: "Suporte para parafusadeira",
    description:
      "Guarda a parafusadeira encaixada embaixo da prateleira ou da bancada, sempre no lugar e pronta para pegar. Libera a superfície de trabalho e evita quedas. Instalação com parafusos, rápida e firme; as aberturas laterais deixam a peça leve. Compatível com modelos comuns (Makita, Bosch, DeWalt, Black+Decker, Vonder): confira as medidas antes de comprar.",
    highlights: ["Libera a bancada", "Firme, preso com parafusos"],
    dimensions: "14 × 8 × 8 cm",
    category: "garagem",
    readyToShip: true,
    productionDays: 2,
    mercadoLivreUrl: "https://www.mercadolivre.com.br/suporte-organizador-fixo-bancada-para-parafusadeira/up/MLBU4682529222",
    mercadoLivrePriceCents: 2490,
    images: [
      { url: "/produtos/suporte_organizador_bancada_parafusadeira/main_images/2.jpg", alt: "Pessoa guardando a parafusadeira no suporte da bancada" },
      { url: "/produtos/suporte_organizador_bancada_parafusadeira/main_images/1.jpg", alt: "Suportes pretos fixados embaixo da bancada segurando uma parafusadeira" },
      { url: "/produtos/suporte_organizador_bancada_parafusadeira/main_images/medidas.jpg", alt: "Medidas do suporte: 14 × 8 × 8 cm" },
    ],
    variants: [
      { id: "suporte-bancada-parafusadeira--preto", name: "Preto", material: "PLA", colorHex: "#2a2a2a", priceCents: 2490 },
    ],
  },
  {
    slug: "suporte-escova-dente-pasta-adesivo",
    name: "Suporte para Escova de Dente e Pasta Adesivo Sem Furar",
    shortName: "Porta-escovas adesivo",
    description:
      "Organiza a pasta e até quatro escovas de dente na parede, longe da bancada molhada da pia. As escovas ficam em pé, separadas umas das outras, e secam mais rápido. Instalação sem furos com fita dupla face: é só limpar o azulejo, colar e usar. Funciona no banheiro ou dentro do box. Peça compacta e discreta, disponível em preto ou branco.",
    highlights: ["Cola sem furar", "Até quatro escovas e a pasta"],
    dimensions: "14 × 2,5 × 2,5 cm",
    category: "banheiro",
    readyToShip: true,
    productionDays: 2,
    shopeeUrl: "https://shopee.com.br/Suporte-para-Escova-de-Dente-e-Pasta-Adesivo-Sem-Furar-i.1795481518.58223654093",
    shopeePriceCents: 1496,
    images: [
      { url: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/preto.jpg", alt: "Suporte preto na parede com pasta de dente e quatro escovas" },
      { url: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/1.jpg", alt: "Suporte branco com pasta e escovas na parede do box" },
      { url: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/2.jpg", alt: "Suporte branco com escovas no azulejo do banheiro" },
      { url: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/branco.jpg", alt: "Suporte branco com pasta de dente e quatro escovas" },
      { url: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/medidas.jpg", alt: "Medidas do suporte: 14 cm de largura, 2,5 cm de altura e profundidade" },
    ],
    variants: [
      { id: "suporte-escova-dente-pasta-adesivo--preto", name: "Preto", material: "PLA", colorHex: "#2a2a2a", priceCents: 1496, imageUrl: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/preto.jpg" },
      { id: "suporte-escova-dente-pasta-adesivo--branco", name: "Branco", material: "PLA", colorHex: "#f2f1ec", priceCents: 1496, imageUrl: "/produtos/suporte_escova_dente_pasta_adesivo_sem_furar/main_images/branco.jpg" },
    ],
  },
];
