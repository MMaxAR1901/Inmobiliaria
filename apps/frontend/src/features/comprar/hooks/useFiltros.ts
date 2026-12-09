'use client'

import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { mapearPropiedad } from '@/features/propiedades/mappers'
import { listarPropiedades } from '@/services/propiedades'
import { FILTROS_INICIALES } from '../constants'
import type { Filtros } from '../types'
import { filtrosAParams } from '../utils'

/** Estado de filtros del catálogo; cada cambio vuelve a consultar la API. */
export function useFiltros() {
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES)

  const cambiar = <K extends keyof Filtros>(clave: K, valor: Filtros[K]) => setFiltros((prev) => ({ ...prev, [clave]: valor }))
  const limpiar = () => setFiltros(FILTROS_INICIALES)

  const consulta = useQuery({
    queryKey: ['propiedades', filtros],
    queryFn: ({ signal }) => listarPropiedades({ ...filtrosAParams(filtros), page_size: 60 }, { signal }),
    select: (pagina) => ({ total: pagina.count, propiedades: pagina.results.map(mapearPropiedad) }),
    placeholderData: keepPreviousData,
  })

  return {
    filtros,
    cambiar,
    limpiar,
    resultados: consulta.data?.propiedades ?? [],
    total: consulta.data?.total ?? 0,
    cargando: consulta.isPending,
    actualizando: consulta.isPlaceholderData,
    error: consulta.isError,
    reintentar: consulta.refetch,
  }
}
