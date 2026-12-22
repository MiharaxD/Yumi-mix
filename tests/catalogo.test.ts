import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { categories, products } from "@/data/catalogo";
import { getCategoryBySlug, getProductBySlug, hasPriceRange, listCategories, minPriceCents, relatedProducts } from "@/lib/catalog";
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
    for (const c of categories) {
      expect(existsSync(`public${c.image}`), c.image).toBe(true);
      expect(c.cor).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it.each(products.map((p) => [p.slug, p] as const))("%s está completa", (_slug, p) => {
    expect(p.name && p.description && p.dimensions).toBeTruthy();
    expect(p.images.length).toBeGreaterThan(0);
    expect(p.variants.length).toBeGreaterThan(0);
    expect(p.highlights.length).toBeGreaterThan(0);
    expect(p.highlights.length).toBeLessThanOrEqual(3);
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

  it("peças relacionadas: nunca a própria, começando pelo mesmo cômodo", () => {
    const peca = getProductBySlug("kit-porta-copos-cafe")!;
    const outras = relatedProducts(peca);
    expect(outras).toHaveLength(4);
    expect(outras.map((p) => p.slug)).not.toContain(peca.slug);
    expect(outras[0].slug).toBe("suporte-gancho-bananas-preto");
  });

  it("busca por slug", () => {
    expect(getProductBySlug("letreiro-feliz-natal")?.category).toBe("natal");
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

  it("marca menor preço só na loja mais barata, com as duas lojas e preços diferentes", () => {
    const duas = { shopeeUrl: "https://shopee.com.br/a", mercadoLivreUrl: "https://mercadolivre.com.br/b" };
    const maisBarata = (l: ReturnType<typeof lojasDaPeca>) => l.filter((x) => x.menorPreco).map((x) => x.chave);
    expect(maisBarata(lojasDaPeca({ ...duas, shopeePriceCents: 1862, mercadoLivrePriceCents: 2190 }))).toEqual(["shopee"]);
    expect(lojasDaPeca({ ...duas, shopeePriceCents: 1862, mercadoLivrePriceCents: 2190 }).map((l) => l.chave)).toEqual(["shopee", "ml"]);
    expect(maisBarata(lojasDaPeca({ ...duas, shopeePriceCents: 2500, mercadoLivrePriceCents: 2190 }))).toEqual(["ml"]);
    expect(maisBarata(lojasDaPeca({ ...duas, shopeePriceCents: 2000, mercadoLivrePriceCents: 2000 }))).toEqual([]);
    expect(maisBarata(lojasDaPeca({ ...duas, shopeePriceCents: 1862 }))).toEqual([]);
    expect(maisBarata(lojasDaPeca({ shopeeUrl: duas.shopeeUrl, shopeePriceCents: 100, mercadoLivrePriceCents: 900 }))).toEqual([]);
  });
});
