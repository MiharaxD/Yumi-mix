"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export type VideoCurto = { slug: string; nome: string; video: string; capa: string };

/** Vídeo mudo de 5 s: só carrega e toca quando aparece na tela; com movimento reduzido fica a imagem parada. */
function Clipe({ video, capa }: { video: string; capa: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <video ref={ref} src={video} poster={capa} muted playsInline preload="none" aria-hidden tabIndex={-1} className="foto-viva absolute inset-0 size-full object-cover" />
  );
}

/** Faixa da home com gravações reais das peças na mão. */
export function VejaDePerto({ videos }: { videos: VideoCurto[] }) {
  return (
    <section aria-labelledby="titulo-veja" className="min-w-0 pt-4 xl:col-span-5">
      <h2 id="titulo-veja" className="titulo mb-4 px-2 text-[1.75rem] leading-tight sm:mb-6 sm:px-0 sm:text-[2.25rem]">
        Veja de perto. <span className="italico">Peças de verdade, na mão.</span>
      </h2>
      <ul className="grid grid-cols-3 gap-2 sm:gap-5">
        {videos.map((v) => (
          <li key={v.slug}>
            <Link href={`/produto/${v.slug}`} className="cartao group relative isolate block aspect-[4/5] sm:aspect-square overflow-hidden bg-tinta text-branco max-sm:rounded-foto">
              <Clipe video={v.video} capa={v.capa} />
              <span className="absolute inset-0 bg-gradient-to-t from-tinta/80 via-transparent to-transparent" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 p-2.5 text-[0.8125rem] leading-tight font-semibold sm:p-5 sm:text-lg">{v.nome}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
