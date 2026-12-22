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

export type Category = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  description: string;
  dimensions: string;
  /** slug da categoria */
  category: string;
  readyToShip: boolean;
  /** dias úteis para produzir, usado só sem pronta entrega */
  productionDays: number;
  videoUrl?: string;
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

export function minPriceCents(variants: { priceCents: number }[]): number {
  return variants.reduce((min, v) => Math.min(min, v.priceCents), Infinity);
}

export function hasPriceRange(variants: { priceCents: number }[]): boolean {
  return new Set(variants.map((v) => v.priceCents)).size > 1;
}
