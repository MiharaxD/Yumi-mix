import Image from "next/image";
import Link from "next/link";
import { listCategories, resumoDaPeca } from "@/lib/catalog";
import { ProductTile } from "@/components/ProductTile";
import { IconeCaminhao, IconeRelogio, IconeSeta } from "@/components/Icones";
import { diasUteis } from "@/components/Prazo";
import { READY_TO_SHIP_DAYS } from "@/config";

// arte da campanha do topo (texto já embutido na imagem, no canto superior direito)
const BANNER_TOPO = "/banners/natal-organizada.webp";

const botaoClaro =
  "inline-flex items-center justify-center gap-2 rounded-full bg-branco px-6 py-3.5 text-[0.9375rem] font-semibold text-tinta shadow-[0_8px_24px_-10px_rgb(0_0_0/0.5)] transition-colors hover:bg-dourado-claro";

const garantias = [
  { icone: IconeRelogio, titulo: "Pronta entrega", texto: `Sai em até ${diasUteis(READY_TO_SHIP_DAYS)} depois do pagamento.` },
  { icone: IconeCaminhao, titulo: "Entrega para todo o Brasil", texto: "Pagamento, frete e rastreio pela Shopee ou pelo Mercado Livre." },
];

// computador: 5 colunas, e cada cômodo ocupa só o que tem de peças (sem buraco na linha)
const LARGURA = ["", "xl:col-span-1", "xl:col-span-2", "xl:col-span-3", "xl:col-span-4", "xl:col-span-5"];
const COLUNAS = ["", "xl:grid-cols-1", "xl:grid-cols-2", "xl:grid-cols-3", "xl:grid-cols-4", "xl:grid-cols-5"];

export default function HomePage() {
  const comodos = listCategories().filter((c) => c.products.length > 0);

  return (
    <>
      {/* banner de campanha: a arte já traz o título, só o botão vai por cima */}
      <section className="mx-auto max-w-7xl px-4 pt-2 sm:px-6 sm:pt-4" aria-label="Campanha de Natal">
        <div className="relative isolate aspect-[16/9] overflow-hidden rounded-[2rem] bg-tinta">
          <Image
            src={BANNER_TOPO}
            alt="Sua casa mais organizada para o Natal"
            fill
            priority
            sizes="(min-width: 1280px) 1232px, 100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-tinta/70 via-tinta/10 to-transparent" aria-hidden />
          <div className="absolute bottom-0 left-0 p-4 sm:p-10">
            <Link href="#pecas" className={`surgir ${botaoClaro} max-sm:px-4 max-sm:py-2.5 max-sm:text-sm`}>
              Ver produtos <IconeSeta className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* cômodos: a pessoa vai direto ao que procura */}
      <section id="comodos" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-8 sm:px-6 sm:pt-12" aria-labelledby="titulo-vitrine">
        <h1 id="titulo-vitrine" className="titulo mb-5 text-[2rem] leading-[1.02] sm:mb-7 sm:text-[3.25rem]">
          Peças para a sua casa. <span className="italico">Escolha o cômodo.</span>
        </h1>
        <ul className="grade grid-cols-2 lg:grid-cols-4" aria-label="Cômodos">
          {comodos.map((c) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} className="cartao group relative isolate block aspect-[4/3] overflow-hidden bg-tinta text-branco lg:aspect-square">
                <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 300px, 47vw" className="foto-viva -z-10 object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-tinta/85 via-tinta/15 to-transparent" aria-hidden />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="titulo block text-[1.125rem] leading-tight sm:text-[1.5rem]">{c.name}</span>
                  <span className="mt-0.5 block text-xs text-branco/80 sm:text-sm">
                    {c.products.length} {c.products.length === 1 ? "peça" : "peças"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div id="pecas" className="mx-auto grid max-w-7xl scroll-mt-28 grid-cols-1 gap-x-5 gap-y-12 px-4 pt-12 pb-6 sm:gap-y-16 sm:px-6 sm:pt-16 xl:grid-cols-5">
        {comodos.map((c, secao) => (
          <section key={c.slug} id={c.slug} className={`min-w-0 scroll-mt-24 ${LARGURA[Math.min(5, c.products.length)]}`} aria-labelledby={`titulo-${c.slug}`}>
            <h2 id={`titulo-${c.slug}`} className="titulo mb-5 text-[1.75rem] leading-tight sm:mb-7 sm:text-[2.25rem]">
              {c.name}
            </h2>
            <ul className={`grade grid-cols-2 lg:grid-cols-4 ${COLUNAS[Math.min(5, c.products.length)]}`} aria-label={c.name}>
              {c.products.map((p, i) => (
                <li key={p.slug}>
                  <ProductTile {...resumoDaPeca(p)} priority={secao === 0 && i < 2} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        <ul className="painel grid gap-5 xl:col-span-5 px-5 py-6 md:grid-cols-2 md:gap-6 sm:px-8 sm:py-7" aria-label="Como funciona a compra">
          {garantias.map(({ icone: Icone, titulo, texto }) => (
            <li key={titulo} className="flex items-start gap-4 md:justify-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-dourado-claro text-tinta">
                <Icone className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">{titulo}</span>
                <span className="mt-0.5 block text-sm leading-snug text-tinta-suave">{texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
