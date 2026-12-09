export type Orden = 'reciente' | 'precio-asc' | 'precio-desc' | 'm2'

export type Filtros = {
  operacion: string
  tipo: string
  recamaras: number
  zona: string
  max: number
  estacionamiento: number
  orden: Orden
}
