'use client'

import { useState } from 'react'
import { enlaceWhatsApp } from '@/config'
import { PROPIEDADES } from '@/data/propiedades'
import { WhatsApp } from '@/components/Iconos'

const campo =
  'min-h-11 border-0 border-b border-tinta-campo bg-transparent p-0 text-[17px] tracking-normal normal-case text-crema outline-none focus:border-crema'

/** Sección oscura "Agenda y conoce tu nuevo hogar" que abre WhatsApp con un mensaje ya escrito. */
export default function AgendaWhatsApp() {
  const [propiedad, setPropiedad] = useState(PROPIEDADES[0].titulo)
  const [fecha, setFecha] = useState('')

  const mensaje = `Hola, me gustaría agendar una visita a "${propiedad}"${fecha ? ` el ${fecha}` : ''}.`

  return (
    <section id="agendar" className="scroll-mt-4 bg-tinta text-crema">
      <div className="mx-auto flex max-w-7xl flex-wrap items-start gap-[72px] px-5 py-24 md:px-8 md:py-40">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
          <span className="rv etiqueta text-xs text-arena">Agenda</span>
          <h2 className="rv m-0 font-serif text-[clamp(52px,7.5vw,112px)] leading-[0.92] font-normal tracking-tight">
            Agenda y conoce <span className="text-terracota-claro italic">tu nuevo hogar.</span>
          </h2>
          <p className="rv m-0 max-w-[420px] text-[17px] leading-[1.7] text-[#CFC6B8]">
            Elige la propiedad y el día que prefieras, y escríbenos directo por WhatsApp para confirmar tu visita.
          </p>
        </div>
        <form
          className="rv grid min-w-0 flex-[1_1_460px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-9"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="etiqueta flex flex-col gap-2.5 text-arena">
            Propiedad de interés
            <select className={campo} value={propiedad} onChange={(e) => setPropiedad(e.target.value)}>
              {PROPIEDADES.map((p) => (
                <option key={p.slug} className="text-tinta">
                  {p.titulo}
                </option>
              ))}
            </select>
          </label>
          <label className="etiqueta flex flex-col gap-2.5 text-arena">
            Fecha preferida
            <input type="date" className={`${campo} [color-scheme:dark]`} value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </label>
          <a
            href={enlaceWhatsApp(mensaje)}
            target="_blank"
            rel="noopener"
            className="etiqueta col-span-full inline-flex min-h-14 items-center gap-3 justify-self-start rounded-full bg-crema px-8 text-xs font-semibold text-tinta no-underline transition-colors hover:bg-hueso"
          >
            <WhatsApp /> Agendar por WhatsApp
          </a>
        </form>
      </div>
    </section>
  )
}
