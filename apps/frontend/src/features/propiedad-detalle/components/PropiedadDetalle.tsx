import { Flecha } from '@/components/ui/Iconos'
import Link from 'next/link'
import { ReservaVisita } from '@/features/agenda'
import type { Propiedad } from '@/features/propiedades'
import Amenidades from './Amenidades'
import DatosPrincipales from './DatosPrincipales'
import DescripcionPropiedad from './DescripcionPropiedad'
import Galeria from './Galeria'
import PortadaPropiedad from './PortadaPropiedad'
import UbicacionMapa from './UbicacionMapa'

/** Ficha completa de una propiedad: compone las secciones. */
export default function PropiedadDetalle({ propiedad: p }: { propiedad: Propiedad }) {
  return (
    <>
      <PortadaPropiedad propiedad={p} />
      <DatosPrincipales propiedad={p} />
      <Galeria tono={p.tono} />

      <section className="mx-auto flex max-w-7xl flex-wrap items-start gap-[72px] px-5 py-[88px] md:px-8 md:pt-[120px] md:pb-[140px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-24">
          <DescripcionPropiedad propiedad={p} />
          <Amenidades amenidades={p.amenidades} />
          <UbicacionMapa ubicacion={p.ubicacion} />
          <Link href="/comprar" className="etiqueta inline-flex min-h-11 items-center gap-2.5 self-start border-b border-tinta font-semibold text-tinta no-underline">
            <Flecha className="rotate-180" /> Ver todas las propiedades
          </Link>
        </div>
        <ReservaVisita propiedad={p} />
      </section>
    </>
  )
}
