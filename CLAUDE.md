@AGENTS.md

# Yumi Mix — catálogo de decoração e organização

Site **só catálogo**: vitrine → página da peça com botões para o anúncio na **Shopee** e no **Mercado Livre** (compra, pagamento e frete acontecem lá). Sem banco, sem admin e sem login: os produtos ficam em `src/data/catalogo.ts` e o site inteiro é gerado no build.
Stack: Next.js 16.4 (App Router, Turbopack) · React 19.3 · TypeScript 5 · Tailwind 4.3 · vitest 5. Node 20.19+ (testado no 24).

## Comandos
- Instalar: `npm install` · Rodar: `npm run dev` → http://localhost:3000
- Validar: `npm test` · `npm run lint` · `npm run build`
- Só com pedido explícito: qualquer comando que acesse rede além de `npm install`.

## Invariantes
- Sem banco de dados, carrinho, checkout, pagamento ou admin. Editar peça = editar `src/data/catalogo.ts` e publicar.
- Cada peça tem `shopeeUrl`/`mercadoLivreUrl` (domínios conferidos em `tests/catalogo.test.ts`). Não automatizar compra nos marketplaces (sem API de comprador; robô viola os termos).
- Dinheiro em centavos (Int).
- Fora de escopo (não adicionar sem pedido): login de cliente, cupons, avaliações, dark mode, i18n.
- Dependências travadas: next, react, typescript, tailwindcss, eslint, vitest, sharp (preview de link em JPEG). Qualquer outra: perguntar antes.
- Nunca commitar `.env*` (só `.env.example`).
- Visual: seguir `DESIGN.md` (loja clara e arredondada: cartões brancos com sombra macia, botões em pílula, sem linhas divisórias, dourado só em detalhes). Produto/público em `PRODUCT.md`.

## Estilo
- Interface e mensagens de erro em pt-BR, tratando por "você"; código e identificadores em inglês, comentários em pt-BR curtos.
- Valores BRL via `formatBRL` (`src/lib/money.ts`).
- Componentes de servidor por padrão; `"use client"` só onde há estado/efeito. Páginas com `[slug]` usam `generateStaticParams` + `dynamicParams = false`.

## Protocolo de consulta (antes de qualquer tarefa)
1. Leia `docs/context/ROUTES.md` e vá direto aos caminhos do tipo de tarefa.
2. Leia `docs/context/STATE.md` e `docs/context/DECISIONS.md` só se a tarefa depender de estado, prioridades ou escolhas de produto.
3. Explore além disso só se a rota não cobrir o caso. Em arquivo grande, use busca e leia trechos.

## Protocolo de manutenção (ao terminar trabalho relevante, sem precisar pedir)
- Atualize só os documentos afetados, antes de declarar a tarefa concluída.
- Substitua em vez de acrescentar: remova o obsoleto, pendências concluídas e redundâncias.
- Descobriu caminho novo ou rota errada? Corrija o `ROUTES.md`.
- Nunca registre diário, log de sessão, raciocínio, SHAs, resultados de teste datados ou tamanhos de build.
- Respeite os limites de tamanho (~1.500–2.000 tokens por arquivo); perto disso, compacte.
- Instruções novas do usuário prevalecem; atualize os documentos quando mudarem uma regra.
