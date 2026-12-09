import { ORDENES } from '../constants'
import type { Orden } from '../types'

type Props = { total: number; orden: Orden; onOrden: (o: Orden) => void }

export default function EncabezadoResultados({ total, orden, onOrden }: Props) {
  return (
    <div className="mb-12 flex flex-wrap items-baseline justify-between gap-5 border-b border-linea pb-6">
      <p role="status" className="m-0 font-serif text-[40px] leading-none">
        {total} <span className="text-terracota italic">{total === 1 ? 'propiedad' : 'propiedades'}</span>
      </p>
      <label className="etiqueta flex items-center gap-3 text-gris">
        Ordenar
        <select
          className="min-h-11 border-0 border-b border-tinta bg-transparent p-0 text-[15px] tracking-normal normal-case text-tinta"
          value={orden}
          onChange={(e) => onOrden(e.target.value as Orden)}
        >
          {ORDENES.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
