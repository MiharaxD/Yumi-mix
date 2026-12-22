import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { categories, products } from "@/data/catalogo";
import { getCategoryBySlug, getProductBySlug, hasPriceRange, listCategories, minPriceCents } from "@/lib/catalog";
import { formatBRL } from "@/lib/money";
import { lojasDaPeca } from "@/lib/lojas";

// Domínios aceitos por loja (inclui os links curtos de compartilhar).
const HOSTS = {
  shopeeUrl: ["shopee.com.br", "shope.ee"],
  mercadoLivreUrl: ["mercadolivre.com.br", "mercadolivre.com", "meli.la"],
} as const;

const emReais = (cents: number | undefined) => cents === undefined || (Number.isInteger(cents) && cents > 0);

describe("catálogo", () => {
  it("slugs de peças, categorias e variações não se repetem", () => {
    for (const ids of [products.map((p) => p.slug), categories.map((c) => c.slug), products.flatMap((p) => p.variants.map((v) => v.id))]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("toda peça aparece em uma categoria", () => {
    expect(listCategories().flatMap((c) => c.products)).toHaveLength(products.length);
  });

  it.each(products.map((p) => [p.slug, p] as const))("%s está completa", (_slug, p) => {
    expect(p.name && p.description && p.dimensions).toBeTruthy();
    expect(p.images.length).toBeGreaterThan(0);
    expect(p.variants.length).toBeGreaterThan(0);
    for (const v of p.variants) {
      expect(v.priceCents > 0 && Number.isInteger(v.priceCents)).toBe(true);
      expect(v.colorHex).toMatch(/^#[0-9a-f]{6}$/);
    }
    expect(emReais(p.shopeePriceCents) && emReais(p.mercadoLivrePriceCents)).toBe(true);

    const arquivos = [...p.images.map((i) => i.url), ...p.variants.map((v) => v.imageUrl), p.videoUrl].filter((u) => u !== undefined);
    for (const url of arquivos) expect(existsSync(`public${url}`), url).toBe(true);
  });

  it.each(products.map((p) => [p.slug, p] as const))("%s só tem links https das lojas certas", (_slug, p) => {
    expect(lojasDaPeca(p).length).toBeGreaterThan(0);
    for (const campo of ["shopeeUrl", "mercadoLivreUrl"] as const) {
      for (const link of (p[campo] ?? "").split(/\s+/).filter(Boolean)) {
        const url = new URL(link);
        expect(url.protocol).toBe("https:");
        expect(HOSTS[campo].some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)), link).toBe(true);
      }
    }
  });

  it("busca por slug", () => {
    expect(getProductBySlug("letreiro-feliz-natal")?.category).toBe("decoracao-sazonal");
    expect(getProductBySlug("nao-existe")).toBeUndefined();
    expect(getCategoryBySlug("nao-existe")).toBeUndefined();
  });
});

describe("preço", () => {
  it("menor preço e faixa entre variações", () => {
    expect(minPriceCents([{ priceCents: 2000 }, { priceCents: 1500 }])).toBe(1500);
    expect(hasPriceRange([{ priceCents: 2000 }, { priceCents: 1500 }])).toBe(true);
    expect(hasPriceRange([{ priceCents: 2000 }, { priceCents: 2000 }])).toBe(false);
  });

  it("formata em BRL", () => {
    expect(formatBRL(8990).replace(/\s/g, " ")).toBe("R$ 89,90");
  });

  it("marca promoção só na loja mais barata, com as duas lojas e preços diferentes", () => {
    const duas = { shopeeUrl: "https://shopee.com.br/a", mercadoLivreUrl: "https://mercadolivre.com.br/b" };
    const promo = (l: ReturnType<typeof lojasDaPeca>) => l.filter((x) => x.promocao).map((x) => x.chave);
    expect(promo(lojasDaPeca({ ...duas, shopeePriceCents: 1862, mercadoLivrePriceCents: 2190 }))).toEqual(["shopee"]);
    expect(promo(lojasDaPeca({ ...duas, shopeePriceCents: 2500, mercadoLivrePriceCents: 2190 }))).toEqual(["ml"]);
    expect(promo(lojasDaPeca({ ...duas, shopeePriceCents: 2000, mercadoLivrePriceCents: 2000 }))).toEqual([]);
    expect(promo(lojasDaPeca({ ...duas, shopeePriceCents: 1862 }))).toEqual([]);
    expect(promo(lojasDaPeca({ shopeeUrl: duas.shopeeUrl, shopeePriceCents: 100, mercadoLivrePriceCents: 900 }))).toEqual([]);
  });
});
