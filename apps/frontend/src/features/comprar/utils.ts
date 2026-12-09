import type { FiltrosPropiedades } from '@/services/propiedades'
import type { Filtros, Orden } from './types'

const ORDEN_API: Record<Orden, string> = {
  reciente: '-created_at',
  'precio-asc': 'precio',
  'precio-desc': '-precio',
  m2: '-construccion_m2',
}

/** Traduce el estado de la UI a los query params de la API (omite los "Todas"/0). */
export function filtrosAParams(f: Filtros): FiltrosPropiedades {
  return {
    operacion: f.operacion === 'Todas' ? undefined : (f.operacion.toLowerCase() as 'venta' | 'renta'),
    tipo_propiedad__nombre: f.tipo === 'Todas' ? undefined : f.tipo,
    zona: f.zona === 'Todas' ? undefined : f.zona,
    precio__lte: f.max || undefined,
    recamaras__gte: f.recamaras || undefined,
    estacionamiento__gte: f.estacionamiento || undefined,
    ordering: ORDEN_API[f.orden],
  }
}
