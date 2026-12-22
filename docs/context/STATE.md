# Estado atual

## Entregue
- Site só catálogo, gerado no build: 10 peças em 4 cômodos (Banheiro, Cozinha e café, Garagem e oficina, Natal), todas com link da Shopee e/ou do Mercado Livre. Home com banner, fotos dos cômodos e as peças de cada um; página da peça com galeria, vídeo, cores, botões das lojas, peças relacionadas e barra de compra no celular. 404 própria.
- Logo (`LogoYumiMix`), favicon (`src/app/icon.svg`) e preview de link (Open Graph) do site e de cada peça.
- Selo "Menor preço" na loja mais barata quando a peça tem preço nas duas (`src/lib/lojas.ts`).

## Pendências (prioridade)
1. Apagar o projeto do Railway: o domínio `yumimix.com.br` já aponta para o Vercel (DNS no Cloudflare, projeto `yumi-mix`), falta o ok do dono. Depois, remover o TXT `_railway-verify` do DNS. O banco antigo no Neon não é mais usado; apagar só com ok do dono.
2. Conferir preço, medidas e material de cada peça com os anúncios. Shopee e Mercado Livre bloqueiam acesso automático: os dados precisam vir do dono da loja.
3. As fotos do Kit 3 Ganchos têm etiqueta do fornecedor embutida (hoje escondida por recorte).
4. Banner de Natal no topo e no preview de link: manter até o dono pedir a troca.

## Limitações conhecidas
- Mudar preço ou peça exige editar `src/data/catalogo.ts` e publicar de novo.
- No Windows, o `npm run dev` às vezes serve CSS antigo após editar `globals.css`: reiniciar o servidor resolve.
