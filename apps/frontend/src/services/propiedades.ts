import { z } from 'zod'
import { api, type Paginado } from '@/lib/api'

// DRF serializa los DecimalField como string: z.coerce los convierte a número.
const numero = z.coerce.number()

export const PropiedadApiSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  slug: z.string(),
  direccion: z.string(),
  zona: z.string(),
  descripcion: z.string(),
  operacion: z.enum(['venta', 'renta']),
  estado: z.string(),
  tipo_propiedad: z.union([z.string(), z.number()]),
  tipo_propiedad_nombre: z.string(),
  precio: numero,
  recamaras: z.number().nullable(),
  banos: numero.nullable(),
  estacionamiento: z.number().nullable(),
  construccion_m2: z.number().nullable(),
  terreno_m2: z.number().nullable(),
  destacada: z.boolean(),
})

export type PropiedadApi = z.infer<typeof PropiedadApiSchema>

export type FiltrosPropiedades = {
  page?: number
  page_size?: number
  search?: string
  ordering?: string
  operacion?: 'venta' | 'renta'
  zona?: string
  destacada?: boolean
  tipo_propiedad__nombre?: string
  precio__lte?: number
  recamaras__gte?: number
  estacionamiento__gte?: number
}

const PaginaSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(PropiedadApiSchema),
})

export function listarPropiedades(filtros: FiltrosPropiedades = {}, init?: RequestInit) {
  return api<Paginado<PropiedadApi>>('propiedades/', { params: filtros, esquema: PaginaSchema, ...init })
}

export function obtenerPropiedad(slug: string, init?: RequestInit) {
  return api<PropiedadApi>(`propiedades/${slug}/`, { esquema: PropiedadApiSchema, ...init })
}

export function listarZonas(init?: RequestInit) {
  return api<string[]>('propiedades/zonas/', { esquema: z.array(z.string()), ...init })
}

const TipoSchema = z.object({ id: z.string(), nombre: z.string() })
const PaginaTiposSchema = z.object({ results: z.array(TipoSchema) })

export async function listarTipos(init?: RequestInit) {
  const pagina = await api<{ results: { id: string; nombre: string }[] }>('tipos-propiedad/', {
    params: { page_size: 100 },
    esquema: PaginaTiposSchema,
    ...init,
  })
  return pagina.results.map((t) => t.nombre)
}
