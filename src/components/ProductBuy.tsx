"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ImagemPeca } from "@/components/ImagemPeca";
import { CamadasFotos, useFotoAtiva } from "@/components/FotosPeca";
import { formatBRL } from "@/lib/money";
import { IconeCerto, IconePlay } from "@/components/Icones";
import { BotaoLoja } from "@/components/BotaoLoja";
import { lojasDaPeca, type LojasInput } from "@/lib/lojas";
import { SeloPrazo } from "@/components/Prazo";

type Variant = { id: string; name: string; material: string; colorHex: string; priceCents: number; imageUrl?: string | null };
type Img = { url: string; alt: string };

// foto da variação escolhida (clique) ou sob o mouse, mostrada por cima da galeria
type FotoVariante = { url: string; alt: string } | null;
const FotoVarianteCtx = createContext<{
  fixada: FotoVariante;
  hover: FotoVariante | undefined; // undefined = mouse fora das cores
  fixar: (f: FotoVariante) => void;
  pairar: (f: FotoVariante | undefined) => void;
} | null>(null);

export function FotoVarianteProvider({ children }: { children: ReactNode }) {
  const [fixada, fixar] = useState<FotoVariante>(null);
  const [hover, pairar] = useState<FotoVariante | undefined>(undefined);
  return <FotoVarianteCtx.Provider value={{ fixada, hover, fixar, pairar }}>{children}</FotoVarianteCtx.Provider>;
}

export function ProductGallery({
  images,
  name,
  video,
  videoReal = false,
  fotosVariantes = [],
}: {
  images: Img[];
  name: string;
  video?: string | null;
  videoReal?: boolean;
  fotosVariantes?: { url: string; alt: string }[];
}) {
  const { atual, anterior, ir } = useFotoAtiva();
  const ctx = useContext(FotoVarianteCtx);
  const fotoVariante = ctx ? (ctx.hover !== undefined ? ctx.hover : ctx.fixada) : null;
  const toque = useRef<number | null>(null);
  const [vendoVideo, setVendoVideo] = useState(false);
  const total = images.length;
  // gravação real entra logo depois da capa; os outros vídeos, no fim
  const posVideo = video ? (videoReal ? Math.min(1, total) : total) : -1;
  const itens = total + (video ? 1 : 0);
  const selecionado = vendoVideo ? posVideo : video && atual >= posVideo ? atual + 1 : atual;

  function escolher(i: number) {
    ctx?.fixar(null); // miniatura clicada volta para as fotos da galeria
    if (i === posVideo) return setVendoVideo(true);
    setVendoVideo(false);
    ir(video && i > posVideo ? i - 1 : i);
  }

  function passar(direcao: 1 | -1) {
    escolher((selecionado + direcao + itens) % itens);
  }

  const ordem = Array.from({ length: itens }, (_, i) => i);
  const botaoVideo = video && (
            <button
              key="video"
              type="button"
              onClick={() => escolher(posVideo)}
              aria-label="Ver vídeo da peça"
              aria-pressed={vendoVideo}
              className={`group relative rounded-[0.875rem] transition-[opacity,box-shadow] duration-300 ${vendoVideo ? "shadow-[0_0_0_2px_var(--color-tinta)]" : "opacity-80 hover:opacity-100"}`}
            >
              <span className="moldura block aspect-[4/3] rounded-[0.875rem] lg:aspect-square">
                {images[0] && <ImagemPeca src={images[0].url} alt="" sizes="(min-width: 1024px) 96px, 34vw" inteira={false} />}
                <span className="absolute inset-0 z-[2] grid place-items-center bg-tinta/35">
                  <span className="grid size-8 place-items-center rounded-full bg-branco text-tinta shadow-[0_4px_12px_-4px_rgb(0_0_0/0.4)]">
                    <IconePlay className="size-4 translate-x-px" />
                  </span>
                </span>
              </span>
            </button>
  );

  return (
    <div className="flex flex-col gap-2.5 lg:flex-row-reverse lg:gap-3">
      <div
        className="moldura aspect-square w-full touch-pan-y select-none rounded-[1.5rem] lg:flex-1"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") toque.current = e.clientX;
        }}
        onPointerUp={(e) => {
          // arrastar o dedo para os lados troca a foto
          if (toque.current === null || itens < 2) return;
          const dx = e.clientX - toque.current;
          toque.current = null;
          if (Math.abs(dx) > 40) passar(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => (toque.current = null)}
      >
        <CamadasFotos fotos={images} sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw" atual={atual} anterior={anterior} priority />
        {/* fotos das cores ficam montadas por cima e só ganham opacidade (sem piscar) */}
        {fotosVariantes.map((f) => (
          <span
            key={f.url}
            className={`absolute inset-0 z-[3] transition-opacity duration-300 ${fotoVariante?.url === f.url && !vendoVideo ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={fotoVariante?.url !== f.url}
          >
            <ImagemPeca src={f.url} alt={f.alt} sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 100vw" inteira={false} />
          </span>
        ))}
        {video && vendoVideo && (
          <video
            src={video}
            className="surgir absolute inset-0 z-[4] size-full bg-tinta object-contain"
            controls
            autoPlay
            muted
            loop
            playsInline
            aria-label={`Vídeo de ${name}`}
          />
        )}
        {video && videoReal && !vendoVideo && (
          <button
            type="button"
            onClick={() => escolher(posVideo)}
            className="absolute bottom-3 left-3 z-[5] inline-flex min-h-11 items-center gap-2 rounded-full bg-branco/95 py-1.5 pr-4 pl-2 text-sm font-semibold shadow-cartao transition-colors hover:bg-dourado-claro"
          >
            <span className="grid size-7 place-items-center rounded-full bg-tinta text-branco">
              <IconePlay className="size-3.5 translate-x-px" />
            </span>
            Veja de perto
          </button>
        )}
        {itens > 1 && (
          <span className="pointer-events-none absolute top-3 right-3 z-[5] rounded-full bg-branco/95 px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[0_2px_8px_-2px_rgb(23_24_28/0.18)] lg:hidden" aria-hidden>
            {selecionado + 1} / {itens}
          </span>
        )}
      </div>
      {itens > 1 && (
        <div
          className="grid gap-2 lg:flex lg:w-20 lg:shrink-0 lg:flex-col"
          style={{ gridTemplateColumns: `repeat(${itens}, minmax(0, 1fr))` }}
          role="group"
          aria-label={`Fotos e vídeo de ${name}`}
          onKeyDown={(e) => {
            const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (!passo) return;
            e.preventDefault();
            const prox = (selecionado + passo + itens) % itens;
            escolher(prox);
            (e.currentTarget.children[prox] as HTMLElement | undefined)?.focus();
          }}
        >
          {ordem.map((i) => i === posVideo ? botaoVideo : ((img) => (
            <button
              key={img.url}
              type="button"
              onClick={() => escolher(i)}
              aria-label={`Ver foto ${i + 1}: ${img.alt}`}
              aria-pressed={i === selecionado}
              className={`group relative rounded-[0.875rem] transition-[opacity,box-shadow] duration-300 ${i === selecionado ? "shadow-[0_0_0_2px_var(--color-tinta)]" : "opacity-60 hover:opacity-100"}`}
            >
              <span className="moldura block aspect-[4/3] rounded-[0.875rem] lg:aspect-square">
                <ImagemPeca src={img.url} alt="" sizes="(min-width: 1024px) 96px, 34vw" inteira={false} />
              </span>
            </button>
          ))(images[posVideo >= 0 && i > posVideo ? i - 1 : i]))}
        </div>
      )}
    </div>
  );
}

export function ProductBuy({
  variants,
  destaques,
  readyToShip,
  productionDays,
  lojas: lojasInput,
}: {
  variants: Variant[];
  destaques: string[];
  readyToShip: boolean;
  productionDays: number;
  lojas: LojasInput;
}) {
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const variant = variants.find((v) => v.id === variantId) ?? variants[0];
  const ctx = useContext(FotoVarianteCtx);
  const botoes = useRef<HTMLDivElement>(null);
  const [botoesVisiveis, setBotoesVisiveis] = useState(true);

  // celular: a barra de compra só aparece quando os botões saem da tela
  useEffect(() => {
    const el = botoes.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setBotoesVisiveis(e.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fotoDe = (v: Variant): FotoVariante => (v.imageUrl ? { url: v.imageUrl, alt: `Cor ${v.name}` } : null);

  if (!variant) return <p className="text-tinta-suave">Esta peça está sem variantes no momento.</p>;

  const lojas = lojasDaPeca(lojasInput);
  const melhor = lojas.find((l) => l.menorPreco) ?? lojas[0];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="titulo text-[2.25rem] leading-none sm:text-[2.5rem]" aria-live="polite">
          {formatBRL(variant.priceCents)}
          <span className="sr-only"> para a variante {variant.name}</span>
        </p>
        <SeloPrazo readyToShip={readyToShip} productionDays={productionDays} />
      </div>

      <ul className="mt-5 flex flex-col gap-2 text-[0.9375rem] font-medium" aria-label="Por que levar">
        {destaques.map((d) => (
          <li key={d} className="flex items-center gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-dourado-claro">
              <IconeCerto className="size-3.5" />
            </span>
            {d}
          </li>
        ))}
      </ul>

      {variants.length > 1 && (
        <fieldset className="mt-6 min-w-0">
          <legend className="rotulo">
            Cor e material:{" "}
            <span className="font-normal text-tinta-suave">
              {variant.name}, {variant.material}
            </span>
          </legend>
          <div role="radiogroup" aria-label="Variante" className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {variants.map((v) => {
              const checked = v.id === variant.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => {
                    setVariantId(v.id);
                    ctx?.fixar(fotoDe(v));
                  }}
                  onMouseEnter={() => ctx?.pairar(fotoDe(v))}
                  onMouseLeave={() => ctx?.pairar(undefined)}
                  className={`chip-variante flex items-center gap-3 px-3.5 py-3 text-left text-sm ${checked ? "font-semibold" : ""}`}
                >
                  <span
                    className="size-7 shrink-0 rounded-full ring-1 ring-tinta/15 ring-inset"
                    style={{ backgroundColor: v.colorHex }}
                    aria-hidden
                  />
                  <span className="leading-tight">
                    {v.name}
                    <span className="block text-xs font-normal text-tinta-suave">
                      {v.material} · {formatBRL(v.priceCents)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div ref={botoes} className="mt-7 mb-7">
        {lojas.length > 0 ? (
          <>
            <p className="rotulo mb-3">Onde comprar</p>
            <div className={`grid grid-cols-1 gap-3 ${lojas.length > 1 ? "sm:grid-cols-2 lg:grid-cols-1" : ""}`}>
              {lojas.map((l) => (
                <BotaoLoja key={l.chave} loja={l} />
              ))}
            </div>
            <p className="mt-3 text-sm text-tinta-suave">
              Você finaliza a compra, o pagamento e o frete na loja escolhida, com a proteção dela.
            </p>
          </>
        ) : (
          <p className="rounded-2xl bg-dourado-claro px-4 py-3 text-sm">
            Em breve na Shopee e no Mercado Livre.
          </p>
        )}
      </div>

      {melhor && !botoesVisiveis && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 rounded-t-[1.5rem] bg-branco/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-alto backdrop-blur lg:hidden">
          {melhor.precoCents == null && <p className="titulo text-xl leading-none">{formatBRL(variant.priceCents)}</p>}
          <div className="grid min-w-0 flex-1">
            <BotaoLoja loja={melhor} />
          </div>
        </div>
      )}
    </div>
  );
}
