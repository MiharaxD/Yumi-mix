import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, listProducts, relatedProducts, resumoDaPeca } from "@/lib/catalog";
import { FotoVarianteProvider, ProductBuy, ProductGallery } from "@/components/ProductBuy";
import { ProductTile } from "@/components/ProductTile";
import { diasUteis } from "@/components/Prazo";
import { READY_TO_SHIP_DAYS } from "@/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return listProducts().map((x) => ({ slug: x.slug }));
}

export async function generateMetadata(props: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Peça não encontrada" };
  const description = product.description.length > 160 ? `${product.description.slice(0, 157).trimEnd()}…` : product.description;
  return {
    title: product.name,
    description,
    openGraph: { type: "website", locale: "pt_BR", siteName: "Yumi Mix", title: product.name, description },
  };
}

export default async function ProductPage(props: PageProps<"/produto/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const materials = [...new Set(product.variants.map((v) => v.material))].join(", ");

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12">
      <nav aria-label="Trilha" className="py-3 sm:py-4">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-tinta-suave">
          <li>
            <Link href="/" className="link-linha hover:text-tinta">
              Início
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li>
            <Link href="/#pecas" className="link-linha hover:text-tinta">
              Peças
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-tinta" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <FotoVarianteProvider>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        {/* no desktop a foto acompanha a rolagem enquanto você lê a ficha */}
        <div className="painel p-2.5 lg:sticky lg:top-24 lg:self-start">
          <ProductGallery
            name={product.name}
            images={product.images}
            video={product.videoUrl}
            videoReal={product.videoReal}
            fotosVariantes={product.variants.flatMap((v) => (v.imageUrl ? [{ url: v.imageUrl, alt: `${product.name}, cor ${v.name}` }] : []))}
          />
        </div>

        <div className="painel px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-11">
          <h1 className="surgir titulo text-[2rem] leading-[1.05] sm:text-[2.75rem]">{product.name}</h1>

          <div className="mt-7">
            <ProductBuy
              lojas={product}
              destaques={product.highlights}
              readyToShip={product.readyToShip}
              productionDays={product.productionDays}
              variants={product.variants.map((v) => ({
                id: v.id,
                name: v.name,
                material: v.material,
                colorHex: v.colorHex,
                priceCents: v.priceCents,
                imageUrl: v.imageUrl,
              }))}
            />
          </div>

          <p className="mb-6 max-w-prose text-base leading-relaxed text-tinta-suave sm:text-[1.0625rem]">{product.description}</p>

          <dl className="mt-2 flex flex-col gap-1.5 text-sm">
            {[
              ["Medidas", product.dimensions],
              ["Material", materials],
              [
                "Prazo",
                product.readyToShip
                  ? `Pronta entrega: sai em até ${diasUteis(READY_TO_SHIP_DAYS)}.`
                  : `Produzida depois do pedido: fica pronta em até ${diasUteis(product.productionDays)}.`,
              ],
            ].map(([termo, valor]) => (
              <div key={termo} className="grid grid-cols-[6rem_1fr] gap-4 rounded-2xl bg-papel px-4 py-3.5">
                <dt className="rotulo">{termo}</dt>
                <dd className="text-tinta-suave">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      </FotoVarianteProvider>

      <section className="pt-14 sm:pt-20" aria-labelledby="titulo-relacionadas">
        <h2 id="titulo-relacionadas" className="titulo mb-6 text-[1.75rem] leading-tight sm:mb-8 sm:text-[2.25rem]">
          Combina com esta. <span className="italico">Mais peças para a casa.</span>
        </h2>
        <ul className="grade grid-cols-2 lg:grid-cols-4">
          {relatedProducts(product).map((p) => (
            <li key={p.slug}>
              <ProductTile {...resumoDaPeca(p)} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
