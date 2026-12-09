import Link from 'next/link'
import FotoMuestra from '@/components/ui/FotoMuestra'
import { Flecha } from '@/components/ui/Iconos'
import ResumenPropiedad from './ResumenPropiedad'
import PrecioPropiedad from './PrecioPropiedad'
import type { Propiedad } from '../types'

export default function TarjetaPropiedad({ propiedad: p }: { propiedad: Propiedad }) {
  const url = `/propiedades/${p.slug}`
  return (
    <article className="rv flex flex-col gap-5">
      <Link href={url} aria-label={`Ver ${p.titulo}`} className="rv-img block">
        <FotoMuestra tono={p.tono} className="h-80">
          {p.etiqueta && (
            <span className="etiqueta absolute top-4 left-4 inline-flex min-h-7 items-center rounded-full bg-terracota px-3 text-[10px] font-semibold text-crema">
              {p.etiqueta}
            </span>
          )}
        </FotoMuestra>
      </Link>
      <div className="flex flex-col gap-2.5">
        <span className="etiqueta text-gris">
          {p.tipo} · {p.ubicacion}
        </span>
        <h2 className="m-0 font-serif text-[32px] leading-[1.05] font-normal">{p.titulo}</h2>
      </div>
      <ResumenPropiedad propiedad={p} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PrecioPropiedad propiedad={p} className="text-[34px]" />
        <Link
          href={url}
          className="etiqueta inline-flex min-h-11 items-center gap-2.5 rounded-full border border-tinta px-[22px] font-semibold text-tinta no-underline transition-colors hover:bg-tinta hover:text-crema"
        >
          Ver más <Flecha size={14} />
        </Link>
      </div>
    </article>
  )
}
