# Estado atual

## Entregue
- Site só catálogo, gerado no build: 10 peças em 4 cômodos (Banheiro, Cozinha e café, Garagem e oficina, Natal), todas com link da Shopee e/ou do Mercado Livre. Home com banner, atalhos dos cômodos, um painel colorido por cômodo com as peças e a faixa de vídeos "Veja de perto"; página da peça com benefícios, galeria, vídeo, cores, botões das lojas, peças relacionadas e barra de compra no celular. 404 própria.
- Logo (`LogoYumiMix`), favicon (`src/app/icon.svg`) e preview de link (Open Graph) do site e de cada peça.
- Selo "Menor preço" na loja mais barata quando a peça tem preço nas duas (`src/lib/lojas.ts`).

## Pendências (prioridade)
1. Limpeza da hospedagem antiga: o projeto do Railway já foi excluído; falta remover o TXT `_railway-verify` do DNS (Cloudflare) e apagar o banco antigo no Neon, que não é mais usado. Os dois só com ok do dono.
2. Conferir preço, medidas e material de cada peça com os anúncios. Shopee e Mercado Livre bloqueiam acesso automático: os dados precisam vir do dono da loja. Medidas que não batem com as fotos: saboneteira com dreno (foto: 11,5 × 9 × 2 cm), suporte saboneteira (10 × 7 × 2 cm) e suporte da lavadora (10 × 9 × 9,5 cm). O Kit 3 Ganchos só tem branco no site, mas fotos e vídeo mostram outras cores.
3. As fotos do Kit 3 Ganchos têm etiqueta do fornecedor embutida (hoje escondida por recorte).
4. Banner de Natal no topo e no preview de link: manter até o dono pedir a troca.

## Limitações conhecidas
- Mudar preço ou peça exige editar `src/data/catalogo.ts` e publicar de novo.
- No Windows, o `npm run dev` às vezes serve CSS antigo após editar `globals.css`: reiniciar o servidor resolve.
