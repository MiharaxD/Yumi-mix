import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug, listCategories, resumoDaPeca } from "@/lib/catalog";
import { ProductTile } from "@/components/ProductTile";

export const dynamicParams = false;

export function generateStaticParams() {
  return listCategories().map((x) => ({ slug: x.slug }));
}

export async function generateMetadata(props: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const categoria = getCategoryBySlug(slug);
  return { title: categoria?.name ?? "Categoria não encontrada" };
}

export default async function CategoryPage(props: PageProps<"/categoria/[slug]">) {
  const { slug } = await props.params;
  const categoria = getCategoryBySlug(slug);
  if (!categoria) notFound();

  // número ímpar de peças: a última ocupa as duas colunas do celular
  const total = categoria.products.length;
  const ehLargo = (i: number) => total % 2 === 1 && i === total - 1;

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
          <li className="font-medium text-tinta" aria-current="page">
            {categoria.name}
          </li>
        </ol>
      </nav>

      <div className="-mx-2 rounded-[2rem] px-2.5 pt-7 pb-2.5 sm:mx-0 sm:p-6 sm:pt-9" style={{ backgroundColor: categoria.cor }}>
      <h1 className="titulo px-1.5 pb-6 text-[2.25rem] leading-[1.02] sm:pb-8 sm:text-[3.25rem]">
        {categoria.name}.{" "}
        <span className="italico">
          {categoria.products.length} {categoria.products.length === 1 ? "peça" : "peças"}.
        </span>
      </h1>

      {categoria.products.length > 0 ? (
        <ul className="grade grid-cols-2 lg:grid-cols-3" aria-label={categoria.name}>
          {categoria.products.map((p, i) => (
            <li key={p.slug} className={ehLargo(i) ? "max-lg:col-span-2" : ""}>
              <ProductTile {...resumoDaPeca(p)} largo={ehLargo(i)} priority={i < 2} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="painel p-6 text-tinta-suave">
          Nenhuma peça nesta categoria ainda.
        </p>
      )}
      </div>
    </div>
  );
}
