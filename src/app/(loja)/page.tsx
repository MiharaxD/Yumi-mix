import Image from "next/image";
import Link from "next/link";
import { listCategories, resumoDaPeca } from "@/lib/catalog";
import { VejaDePerto } from "@/components/VejaDePerto";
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

// gravações reais das peças, em cortes de 5 s sem som (product_videos/destaque.*)
const VIDEOS = [
  { slug: "kit-ganchos-adesivos-parede", nome: "Ganchos adesivos", pasta: "kit_3_ganchos_adesivos_para_parede_tolhas_cabide_m" },
  { slug: "saboneteira-autodrenagem", nome: "Saboneteira com dreno", pasta: "saboneteira_minimalista_com_autodrenagem_para_pia_" },
  { slug: "suporte-lavadora-alta-pressao", nome: "Suporte para lavadora", pasta: "suporte_parede_lavadora_alta_pressao_organizador_c" },
].map(({ slug, nome, pasta }) => ({
  slug,
  nome,
  video: `/produtos/${pasta}/product_videos/destaque.mp4`,
  capa: `/produtos/${pasta}/product_videos/destaque.jpg`,
}));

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
            <Link href="#pecas" className={`surgir ${botaoClaro} min-h-11 max-sm:px-4 max-sm:py-2.5 max-sm:text-sm`}>
              Ver produtos <IconeSeta className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* cômodos: a pessoa vai direto ao que procura */}
      <section id="comodos" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-6 sm:px-6 sm:pt-10" aria-labelledby="titulo-vitrine">
        <h1 id="titulo-vitrine" className="titulo mb-4 text-[1.75rem] leading-[1.02] sm:mb-6 sm:text-[2.75rem]">
          Peças para a sua casa. <span className="italico">Escolha o cômodo.</span>
        </h1>
        <ul className="grid grid-cols-4 gap-2 sm:gap-5" aria-label="Cômodos">
          {comodos.map((c) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} className="group relative isolate block sm:overflow-hidden sm:rounded-cartao sm:text-branco">
                {/* celular: miniatura com o nome embaixo, para as peças aparecerem logo */}
                <span className="moldura block aspect-square sm:aspect-[8/5] sm:rounded-none">
                  <Image src={c.image} alt="" fill sizes="(min-width: 640px) 300px, 24vw" className="foto-viva object-cover" />
                  <span className="absolute inset-0 hidden bg-gradient-to-t from-tinta/85 via-tinta/15 to-transparent sm:block" aria-hidden />
                </span>
                <span className="block pt-2 text-center sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-4 sm:text-left">
                  <span className="block text-[0.8125rem] leading-tight font-semibold sm:text-lg lg:text-xl">{c.name}</span>
                  <span className="mt-0.5 hidden text-sm text-branco/85 sm:block">
                    {c.products.length} {c.products.length === 1 ? "peça" : "peças"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div id="pecas" className="mx-auto grid max-w-7xl scroll-mt-28 grid-cols-1 gap-4 px-2 pt-6 pb-6 sm:gap-5 sm:px-6 sm:pt-10 xl:grid-cols-5">
        {comodos.map((c, secao) => (
          <section key={c.slug} id={c.slug} style={{ backgroundColor: c.cor }} className={`min-w-0 scroll-mt-24 rounded-[2rem] px-2.5 pt-6 pb-2.5 sm:p-5 sm:pt-7 ${LARGURA[Math.min(5, c.products.length)]}`} aria-labelledby={`titulo-${c.slug}`}>
            <h2 id={`titulo-${c.slug}`} className="titulo mb-4 px-1.5 text-[1.75rem] leading-tight sm:mb-6 sm:text-[2.125rem]">
              {c.name}
            </h2>
            <ul className={`grade grid-cols-2 lg:grid-cols-4 ${COLUNAS[Math.min(5, c.products.length)]}`} aria-label={c.name}>
              {c.products.map((p, i) => {
                // número ímpar de peças: a última ocupa as duas colunas do celular
                const largo = c.products.length % 2 === 1 && i === c.products.length - 1;
                return (
                  <li key={p.slug} className={largo ? "max-lg:col-span-2" : ""}>
                    <ProductTile {...resumoDaPeca(p)} largo={largo} priority={secao === 0 && i < 2} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <VejaDePerto videos={VIDEOS} />

        <ul className="painel mt-4 grid gap-5 xl:col-span-5 px-5 py-6 md:grid-cols-2 md:gap-6 sm:px-8 sm:py-7" aria-label="Como funciona a compra">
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
