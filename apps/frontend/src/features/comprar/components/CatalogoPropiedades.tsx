'use client'

import { TarjetaPropiedad } from '@/features/propiedades'
import { useFiltros } from '../hooks/useFiltros'
import { useOpcionesFiltros } from '../hooks/useOpcionesFiltros'
import BarraFiltros from './BarraFiltros'
import EncabezadoResultados from './EncabezadoResultados'
import ErrorResultados from './ErrorResultados'
import EsqueletoTarjetas from './EsqueletoTarjetas'
import SinResultados from './SinResultados'

export default function CatalogoPropiedades() {
  const { filtros, cambiar, limpiar, resultados, total, cargando, actualizando, error, reintentar } = useFiltros()
  const { tipos, zonas } = useOpcionesFiltros()

  return (
    <>
      <BarraFiltros filtros={filtros} onCambiar={cambiar} onLimpiar={limpiar} tipos={tipos} zonas={zonas} />

      <section className="mx-auto max-w-[1376px] px-5 pt-[72px] pb-[140px] md:px-8">
        <EncabezadoResultados total={total} orden={filtros.orden} onOrden={(o) => cambiar('orden', o)} />

        {cargando ? (
          <EsqueletoTarjetas />
        ) : error ? (
          <ErrorResultados onReintentar={() => reintentar()} />
        ) : resultados.length > 0 ? (
          <div
            aria-busy={actualizando}
            className={`grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-8 gap-y-14 transition-opacity ${actualizando ? 'opacity-60' : ''}`}
          >
            {resultados.map((p) => (
              <TarjetaPropiedad key={p.slug} propiedad={p} />
            ))}
          </div>
        ) : (
          <SinResultados onLimpiar={limpiar} />
        )}
      </section>
    </>
  )
}
