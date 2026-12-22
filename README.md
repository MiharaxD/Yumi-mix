# Yumi Mix

Catálogo de decoração e organização para casa, em Next.js. A compra acontece nos anúncios da Shopee e do Mercado Livre. Não há banco de dados, painel nem pagamento.

## Como rodar

Requer Node 20.19+.

```bash
npm install
npm run dev     # http://localhost:3000
```

Antes de publicar: `npm test`, `npm run lint`, `npm run build`.

## Editar o catálogo

Tudo fica em [`src/data/catalogo.ts`](src/data/catalogo.ts):

- **Preço:** em centavos (`1862` = R$ 18,62). `priceCents` é o preço mostrado; `shopeePriceCents` e `mercadoLivrePriceCents` são os de cada anúncio, e a loja mais barata ganha o selo "Menor preço".
- **Foto:** ponha o arquivo em `public/produtos/<pasta>/` e aponte em `images`. A primeira é a capa.
- **Peça nova:** copie um bloco inteiro e troque o `slug` (é o endereço da página). O `category` diz em qual cômodo ela aparece, e a ordem da lista é a ordem dentro dele.

O `npm test` avisa se faltar foto, preço ou se um link for do site errado.
