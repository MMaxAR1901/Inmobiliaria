import { ESTACIONAMIENTOS, OPERACIONES, PRECIOS, RECAMARAS } from '../constants'
import type { Filtros } from '../types'
import GrupoPildoras from './GrupoPildoras'
import SelectFiltro from './SelectFiltro'

type Props = {
  filtros: Filtros
  onCambiar: <K extends keyof Filtros>(clave: K, valor: Filtros[K]) => void
  onLimpiar: () => void
  /** Opciones que vienen de la API. */
  tipos: string[]
  zonas: string[]
}

const texto = (v: string): [string, string] => [v, v]

export default function BarraFiltros({ filtros: f, onCambiar, onLimpiar, tipos, zonas }: Props) {
  const tiposOpc = ['Todas', ...tipos].map(texto)
  const zonasOpc: [string, string][] = [['Todas', 'Todas las zonas'], ...zonas.map(texto)]
  return (
    <section aria-label="Filtros" className="bg-cafe text-crema">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-end gap-x-10 gap-y-6 px-5 py-7 md:px-8">
        <GrupoPildoras legend="Operación" opciones={OPERACIONES.map(texto)} valor={f.operacion} onChange={(v) => onCambiar('operacion', v)} />
        <GrupoPildoras legend="Tipo" opciones={tiposOpc} valor={f.tipo} onChange={(v) => onCambiar('tipo', v)} />
        <GrupoPildoras legend="Recámaras" opciones={RECAMARAS} valor={f.recamaras} onChange={(v) => onCambiar('recamaras', v)} />
        <SelectFiltro label="Zona" opciones={zonasOpc} valor={f.zona} onChange={(v) => onCambiar('zona', v)} />
        <SelectFiltro label="Precio máximo" opciones={PRECIOS} valor={f.max} onChange={(v) => onCambiar('max', v)} />
        <SelectFiltro label="Estacionamiento" opciones={ESTACIONAMIENTOS} valor={f.estacionamiento} onChange={(v) => onCambiar('estacionamiento', v)} />
        <button
          type="button"
          onClick={onLimpiar}
          className="etiqueta ml-auto inline-flex min-h-11 cursor-pointer items-center border-0 border-b border-crema bg-transparent p-0 font-semibold text-crema"
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  )
}
