import type { Filtros, Orden } from './types'

export const FILTROS_INICIALES: Filtros = {
  operacion: 'Todas',
  tipo: 'Todas',
  recamaras: 0,
  zona: 'Todas',
  max: 0,
  estacionamiento: 0,
  orden: 'reciente',
}

export const OPERACIONES = ['Todas', 'Venta', 'Renta']

export const RECAMARAS: [number, string][] = [
  [0, 'Todas'],
  [1, '1+'],
  [2, '2+'],
  [3, '3+'],
  [4, '4+'],
]

export const PRECIOS: [number, string][] = [
  [0, 'Sin límite'],
  [5000000, '$5,000,000'],
  [10000000, '$10,000,000'],
  [20000000, '$20,000,000'],
]

export const ESTACIONAMIENTOS: [number, string][] = [
  [0, 'Cualquiera'],
  [1, '1 o más'],
  [2, '2 o más'],
  [3, '3 o más'],
]

export const ORDENES: [Orden, string][] = [
  ['reciente', 'Más recientes'],
  ['precio-asc', 'Precio: menor a mayor'],
  ['precio-desc', 'Precio: mayor a menor'],
  ['m2', 'Más metros'],
]
