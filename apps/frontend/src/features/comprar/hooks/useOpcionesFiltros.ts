'use client'

import { useQuery } from '@tanstack/react-query'
import { listarTipos, listarZonas } from '@/services/propiedades'

const UNA_HORA = 60 * 60 * 1000

/** Tipos y zonas disponibles para los selectores, desde la API. */
export function useOpcionesFiltros() {
  const zonas = useQuery({ queryKey: ['zonas'], queryFn: ({ signal }) => listarZonas({ signal }), staleTime: UNA_HORA })
  const tipos = useQuery({ queryKey: ['tipos'], queryFn: ({ signal }) => listarTipos({ signal }), staleTime: UNA_HORA })
  return { zonas: zonas.data ?? [], tipos: tipos.data ?? [] }
}
