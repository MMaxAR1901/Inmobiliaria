import Link from 'next/link'
import FotoMuestra from '@/components/ui/FotoMuestra'
import EnlaceFlecha from '@/components/ui/EnlaceFlecha'
import { PrecioPropiedad, type Propiedad } from '@/features/propiedades'

type Props = { propiedad: Propiedad; invertida: boolean }

/** Fila editorial: foto grande + texto, alternando de lado. */
export default function PropiedadDestacada({ propiedad: p, invertida }: Props) {
  const url = `/propiedades/${p.slug}`
  return (
    <article className={`flex flex-wrap items-center gap-7 md:gap-[72px] ${invertida ? 'md:flex-row-reverse' : ''}`}>
      <Link href={url} className={`${invertida ? 'rv-r' : 'rv-l'} block min-w-0 flex-[1.3_1_520px] max-md:basis-full`}>
        <FotoMuestra tono={p.tono} className="h-[300px] md:h-[560px]" />
      </Link>
      <div className={`${invertida ? 'rv-l md:items-end md:text-right' : 'rv-r'} flex min-w-0 flex-[1_1_360px] flex-col items-start gap-[22px]`}>
        <h3 className="m-0 font-serif text-5xl leading-[1.02] font-normal">{p.titulo}</h3>
        <p className="m-0 max-w-[440px] text-base leading-[1.75] text-texto">{p.resumen}</p>
        <span className="text-[13px] tracking-wide text-gris">
          {p.recamaras} recámaras · {p.banos} baños · {p.construccion} m²
        </span>
        <div className={`flex flex-wrap items-baseline justify-between gap-5 self-stretch border-t border-linea pt-[22px] ${invertida ? 'md:flex-row-reverse' : ''}`}>
          <PrecioPropiedad propiedad={p} className="text-[40px]" />
          <EnlaceFlecha href={url}>Ver detalles</EnlaceFlecha>
        </div>
      </div>
    </article>
  )
}
