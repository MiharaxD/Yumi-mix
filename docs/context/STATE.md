# Estado atual

## Entregue
- Site só catálogo, gerado no build: 10 peças em 2 categorias (Organização e Decoração sazonal), todas com link da Shopee e/ou do Mercado Livre. Home com banner, hero, destaques, seções por categoria e coleções; página da peça com galeria, vídeo, cores e botões das lojas. 404 própria.
- Logo (`LogoYumiMix`), favicon (`src/app/icon.svg`) e preview de link (Open Graph) do site e de cada peça.
- Selo "Promoção" na loja mais barata quando a peça tem preço nas duas (`src/lib/lojas.ts`).

## Pendências (prioridade)
1. Domínio `yumimix.com.br`: apontar do Railway para o Vercel e só então apagar o projeto do Railway. O banco antigo no Neon não é mais usado; apagar só com ok do dono.
2. Conferir preço, medidas e material de cada peça com os anúncios. Shopee e Mercado Livre bloqueiam acesso automático: os dados precisam vir do dono da loja.
3. As fotos do Kit 3 Ganchos têm etiqueta do fornecedor embutida (hoje escondida por recorte).
4. Banner de Natal no topo e no preview de link: manter até o dono pedir a troca.

## Limitações conhecidas
- Mudar preço ou peça exige editar `src/data/catalogo.ts` e publicar de novo.
- No Windows, o `npm run dev` às vezes serve CSS antigo após editar `globals.css`: reiniciar o servidor resolve.
