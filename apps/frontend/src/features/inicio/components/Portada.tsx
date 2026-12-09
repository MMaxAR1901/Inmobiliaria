'use client'

import Link from 'next/link'
import FondoCasa from '@/components/ui/FondoCasa'
import { useCargaIntro } from '../hooks/useCargaIntro'
import PantallaCarga from './PantallaCarga'

export default function Portada() {
  const pct = useCargaIntro()
  const cargando = pct < 100

  return (
    <section className="relative flex min-h-[900px] overflow-hidden bg-[#1B2633] text-crema">
      <FondoCasa />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgb(20_16_12/0.5)]" />

      {cargando ? (
        <PantallaCarga pct={pct} />
      ) : (
        <div className="relative mx-auto flex w-full max-w-[1376px] flex-col justify-between gap-12 px-5 pt-40 pb-12 md:px-8">
          <span className="intro etiqueta text-xs text-hueso">Bienes raíces residenciales y comerciales</span>
          <h1 className="m-0 flex flex-col font-serif text-[clamp(64px,11vw,184px)] leading-[0.9] font-normal tracking-tight">
            <span className="intro">encuentra</span>
            <span className="intro intro-d2 self-end text-terracota-claro italic">tu lugar indicado</span>
            <span className="intro intro-d3 pl-[10vw]">para vivir.</span>
          </h1>
          <div className="intro intro-d3 flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/comprar"
                className="etiqueta inline-flex min-h-[52px] items-center rounded-full bg-crema px-7 text-xs font-semibold text-tinta no-underline"
              >
                Ver propiedades
              </Link>
              <a
                href="#agendar"
                className="etiqueta inline-flex min-h-[52px] items-center rounded-full border border-crema/70 px-7 text-xs font-semibold text-crema no-underline"
              >
                Agendar visita
              </a>
            </div>
            <span className="etiqueta flex items-center gap-3.5 text-hueso">
              Desliza <span aria-hidden="true" className="block h-12 w-px bg-hueso" />
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
