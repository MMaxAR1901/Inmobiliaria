export type Asesor = { nombre: string; iniciales: string }
export type Operacion = 'Venta' | 'Renta'
export type TipoPropiedad = 'Casa' | 'Departamento' | 'Terreno'

export type Propiedad = {
  slug: string
  titulo: string
  tituloCorto: [string, string]
  operacion: Operacion
  tipo: TipoPropiedad
  zona: string
  ubicacion: string
  precio: number
  recamaras: number | null
  banos: number | null
  estacionamiento: number | null
  construccion: number | null
  terreno: number | null
  etiqueta: string | null
  destacada: boolean
  tono: string
  asesor: string
  resumen: string
  descripcion: string[]
  amenidades: string[]
}
