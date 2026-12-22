import { categories, products } from "@/data/catalogo";

// Leitura do catálogo (src/data/catalogo.ts). Tudo síncrono: não há banco.

export type ProductImage = { url: string; alt: string };

export type Variant = {
  id: string;
  name: string;
  material: string;
  colorHex: string;
  priceCents: number;
  /** foto desta cor, mostrada por cima da galeria */
  imageUrl?: string;
};

export type Category = {
  slug: string;
  name: string;
  /** foto do cômodo na home (sem texto por cima) */
  image: string;
  /** cor de fundo do painel do cômodo; texto por cima só em grafite */
  cor: string;
};

export type Product = {
  slug: string;
  name: string;
  /** nome curto para o cartão */
  shortName?: string;
  /** até 3 benefícios, só o que a descrição confirma */
  highlights: string[];
  description: string;
  dimensions: string;
  /** slug da categoria */
  category: string;
  readyToShip: boolean;
  /** dias úteis para produzir, usado só sem pronta entrega */
  productionDays: number;
  videoUrl?: string;
  /** gravação real da peça: aparece logo depois da capa */
  videoReal?: boolean;
  shopeeUrl?: string;
  shopeePriceCents?: number;
  mercadoLivreUrl?: string;
  mercadoLivrePriceCents?: number;
  images: ProductImage[];
  variants: Variant[];
};

export type CategoryWithProducts = Category & { products: Product[] };

const comPecas = (c: Category): CategoryWithProducts => ({ ...c, products: products.filter((p) => p.category === c.slug) });

export function listProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function listCategories(): CategoryWithProducts[] {
  return categories.map(comPecas);
}

export function getCategoryBySlug(slug: string): CategoryWithProducts | undefined {
  const categoria = categories.find((c) => c.slug === slug);
  return categoria && comPecas(categoria);
}

/** Outras peças para a página do produto: primeiro as do mesmo cômodo. */
export function relatedProducts(product: Product, max = 4): Product[] {
  const outras = products.filter((p) => p.slug !== product.slug);
  return [...outras.filter((p) => p.category === product.category), ...outras.filter((p) => p.category !== product.category)].slice(0, max);
}

export function minPriceCents(variants: { priceCents: number }[]): number {
  return variants.reduce((min, v) => Math.min(min, v.priceCents), Infinity);
}

export function hasPriceRange(variants: { priceCents: number }[]): boolean {
  return new Set(variants.map((v) => v.priceCents)).size > 1;
}

/** O que o cartão da peça precisa saber. */
export function resumoDaPeca(p: Product) {
  return {
    slug: p.slug,
    name: p.shortName ?? p.name,
    images: p.images,
    fromPriceCents: minPriceCents(p.variants),
    priceRange: hasPriceRange(p.variants),
    readyToShip: p.readyToShip,
    productionDays: p.productionDays,
    colors: p.variants.map((v) => v.colorHex),
    shopeeUrl: p.shopeeUrl,
    mercadoLivreUrl: p.mercadoLivreUrl,
    shopeePriceCents: p.shopeePriceCents,
    mercadoLivrePriceCents: p.mercadoLivrePriceCents,
  };
}
