import type { Propiedad } from '@/features/propiedades'

export default function DescripcionPropiedad({ propiedad: p }: { propiedad: Propiedad }) {
  return (
    <div className="rv flex flex-col gap-6">
      <span className="etiqueta text-xs text-gris">La propiedad</span>
      <h2 className="m-0 font-serif text-[clamp(40px,5vw,72px)] leading-[0.98] font-normal tracking-tight">{p.titulo}</h2>
      {p.descripcion.map((parrafo) => (
        <p key={parrafo.slice(0, 24)} className="m-0 text-[17px] leading-[1.8] text-texto">
          {parrafo}
        </p>
      ))}
    </div>
  )
}
