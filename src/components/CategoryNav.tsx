import Link from "next/link";

/** Chips de categoria abaixo do cabeçalho, na cor de cada cômodo, roláveis no celular. */
export function CategoryNav({ categorias }: { categorias: { slug: string; name: string; cor: string }[] }) {
  const chip = "pilula min-h-11 bg-(--cor) hover:bg-tinta hover:text-branco";
  return (
    <nav aria-label="Categorias">
      <ul className="trilho mx-auto flex max-w-7xl scroll-px-4 gap-2 overflow-x-auto px-4 pt-1 pb-3 sm:scroll-px-6 sm:px-6">
        {/* no computador "Todas as peças" já está no menu do cabeçalho */}
        <li className="shrink-0 md:hidden">
          <Link href="/#pecas" className={chip} style={{ "--cor": "var(--color-branco)" } as React.CSSProperties}>
            Todas as peças
          </Link>
        </li>
        {categorias.map((c) => (
          <li key={c.slug} className="shrink-0">
            <Link href={`/categoria/${c.slug}`} className={chip} style={{ "--cor": c.cor } as React.CSSProperties}>
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
