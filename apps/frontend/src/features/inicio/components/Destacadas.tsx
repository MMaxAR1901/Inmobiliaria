import Link from 'next/link'
import { Flecha } from '@/components/ui/Iconos'
import { destacadas } from '@/features/propiedades'
import PropiedadDestacada from './PropiedadDestacada'

export default function Destacadas() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-[120px] pb-[140px] md:px-8">
      <div className="mb-[120px] flex flex-wrap items-end justify-between gap-6 border-b border-linea pb-7">
        <h2 className="m-0 flex flex-[1_1_100%] flex-col font-serif text-[clamp(56px,9vw,144px)] leading-[0.88] font-normal tracking-tight">
          <span className="rv-l self-start">Propiedades</span>
          <span className="rv-r flex items-baseline gap-[0.25em] self-end pr-[4vw]">
            <span aria-hidden="true" className="inline-block h-px w-[1.4em] -translate-y-[0.28em] bg-terracota" />
            <span className="text-terracota italic">en venta</span>
          </span>
        </h2>
        <p className="rv etiqueta m-0 text-xs text-gris">Seleccionadas y verificadas</p>
      </div>

      <div className="flex flex-col gap-[88px] md:gap-40">
        {destacadas().map((p, i) => (
          <PropiedadDestacada key={p.slug} propiedad={p} invertida={i % 2 === 1} />
        ))}
      </div>

      <div className="rv mt-40 flex justify-center">
        <Link
          href="/comprar"
          className="etiqueta inline-flex h-16 min-w-[300px] items-center justify-center gap-3.5 rounded-full border border-tinta px-14 text-xs font-semibold text-tinta no-underline transition-colors hover:bg-tinta hover:text-crema"
        >
          Ver más <Flecha size={18} />
        </Link>
      </div>
    </section>
  )
}
