import { PROPIEDADES } from './data/propiedades.mock'
import type { Propiedad } from './types'

export function formatoPrecio(n: number) {
  return '$' + n.toLocaleString('en-US')
}

/** Sufijo de la moneda según la operación: "MXN" o "MXN / mes". */
export function sufijoPrecio(p: Pick<Propiedad, 'operacion'>) {
  return p.operacion === 'Renta' ? 'MXN / mes' : 'MXN'
}

// Fuente de datos única: hoy mock, mañana services/propiedades.ts.
export function listarPropiedades() {
  return PROPIEDADES
}

export function buscarPropiedad(slug: string) {
  return PROPIEDADES.find((p) => p.slug === slug)
}

export function destacadas(max = 3) {
  return PROPIEDADES.filter((p) => p.destacada).slice(0, max)
}
