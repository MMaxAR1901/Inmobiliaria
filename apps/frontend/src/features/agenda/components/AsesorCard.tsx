import type { Asesor } from '@/features/propiedades'

export default function AsesorCard({ asesor }: { asesor: Asesor }) {
  return (
    <div className="flex items-center gap-3.5 border-y border-tinta-borde py-4">
      <div aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-cafe font-serif text-xl">
        {asesor.iniciales}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[15px] font-semibold">{asesor.nombre}</span>
        <span className="text-[13px] text-arena">Asesor certificado · responde en 1 h</span>
      </div>
    </div>
  )
}
