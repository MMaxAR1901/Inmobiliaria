// Datos de ejemplo. Se reemplazarán por la API del backend.
const AMENIDADES_CASA = ['Jardín privado', 'Seguridad 24 h', 'Cocina equipada', 'Cuarto de servicio', 'Estudio', 'Bodega']
const AMENIDADES_DEPTO = ['Gimnasio', 'Roof garden', 'Seguridad 24 h', 'Elevador', 'Terraza', 'Cocina equipada']

export const ASESORES: Record<string, Asesor> = {
  am: { nombre: 'Andrea Montes', iniciales: 'AM' },
  jp: { nombre: 'Jorge Peña', iniciales: 'JP' },
  vg: { nombre: 'Valeria Gómez', iniciales: 'VG' },
}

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

export const PROPIEDADES: Propiedad[] = [
  {
    slug: 'residencia-lomas-de-chapultepec',
    titulo: 'Residencia con jardín en Lomas de Chapultepec',
    tituloCorto: ['Residencia con jardín', 'en Lomas de Chapultepec'],
    operacion: 'Venta', tipo: 'Casa', zona: 'CDMX', ubicacion: 'Miguel Hidalgo, CDMX',
    precio: 24500000, recamaras: 4, banos: 4.5, estacionamiento: 4, construccion: 520, terreno: 780,
    etiqueta: 'Exclusiva', destacada: true, tono: '#D8D2C6', asesor: 'am',
    resumen: 'Dos niveles en calle cerrada con vigilancia. Sala, comedor y cocina abiertos hacia un jardín con árboles maduros, y cuatro recámaras con baño propio.',
    descripcion: [
      'Residencia de dos niveles en calle cerrada con vigilancia, sobre un terreno de 780 m². La planta baja integra sala, comedor y cocina abierta hacia un jardín con árboles maduros. En planta alta, cuatro recámaras con baño propio y una terraza con vista a la barranca.',
      'Remodelación completa con acabados en mármol y madera, cuarto de servicio independiente y estacionamiento techado para cuatro autos.',
    ],
    amenidades: [...AMENIDADES_CASA, 'Terraza', 'Calentador solar'],
  },
  {
    slug: 'departamento-terraza-polanco',
    titulo: 'Departamento luminoso con terraza en Polanco',
    tituloCorto: ['Departamento luminoso', 'con terraza en Polanco'],
    operacion: 'Venta', tipo: 'Departamento', zona: 'CDMX', ubicacion: 'Polanco, CDMX',
    precio: 9850000, recamaras: 2, banos: 2, estacionamiento: 2, construccion: 128, terreno: null,
    etiqueta: 'Nuevo', destacada: true, tono: '#CDC3B4', asesor: 'jp',
    resumen: 'Piso alto con terraza privada, ventanales de piso a techo y amenidades de edificio: gimnasio, roof garden y seguridad las 24 horas.',
    descripcion: [
      'Departamento en piso alto con terraza privada y ventanales de piso a techo que llenan de luz la sala y el comedor.',
      'El edificio cuenta con gimnasio, roof garden, elevador y seguridad las 24 horas, a unos pasos de parques y restaurantes.',
    ],
    amenidades: AMENIDADES_DEPTO,
  },
  {
    slug: 'casa-privada-juriquilla',
    titulo: 'Casa en privada con vista al lago',
    tituloCorto: ['Casa en privada', 'con vista al lago'],
    operacion: 'Venta', tipo: 'Casa', zona: 'Querétaro', ubicacion: 'Juriquilla, Querétaro',
    precio: 6200000, recamaras: 3, banos: 3.5, estacionamiento: 2, construccion: 310, terreno: 360,
    etiqueta: '', destacada: true, tono: '#D3CDC0', asesor: 'vg',
    resumen: 'Casa nueva en privada residencial, con estudio, jardín trasero y vista al lago desde la recámara principal. Lista para entrega inmediata.',
    descripcion: [
      'Casa nueva en privada residencial con acceso controlado. Planta baja con estudio, sala de doble altura y jardín trasero.',
      'Tres recámaras en planta alta; la principal tiene vista al lago, vestidor y baño completo. Lista para entrega inmediata.',
    ],
    amenidades: AMENIDADES_CASA,
  },
  {
    slug: 'penthouse-santa-fe',
    titulo: 'Penthouse con vista panorámica',
    tituloCorto: ['Penthouse', 'con vista panorámica'],
    operacion: 'Venta', tipo: 'Departamento', zona: 'CDMX', ubicacion: 'Santa Fe, CDMX',
    precio: 14900000, recamaras: 3, banos: 3, estacionamiento: 3, construccion: 245, terreno: null,
    etiqueta: 'Precio negociable', destacada: false, tono: '#C9C0B2', asesor: 'am',
    resumen: 'Último piso con terraza de 60 m² y vista abierta a la ciudad.',
    descripcion: ['Penthouse en último piso con terraza de 60 m², doble altura en la sala y vista abierta a la ciudad.'],
    amenidades: AMENIDADES_DEPTO,
  },
  {
    slug: 'departamento-condesa',
    titulo: 'Departamento remodelado frente al parque',
    tituloCorto: ['Departamento remodelado', 'frente al parque'],
    operacion: 'Venta', tipo: 'Departamento', zona: 'CDMX', ubicacion: 'Condesa, CDMX',
    precio: 5750000, recamaras: 2, banos: 1, estacionamiento: 1, construccion: 86, terreno: null,
    etiqueta: '', destacada: false, tono: '#DDD5C8', asesor: 'vg',
    resumen: 'Edificio clásico remodelado, con balcón hacia el parque.',
    descripcion: ['Departamento en edificio clásico, remodelado por completo, con balcón hacia el parque y pisos de madera.'],
    amenidades: ['Balcón', 'Cocina equipada', 'Bodega'],
  },
  {
    slug: 'casa-colonial-coyoacan',
    titulo: 'Casa estilo colonial con patio central',
    tituloCorto: ['Casa estilo colonial', 'con patio central'],
    operacion: 'Venta', tipo: 'Casa', zona: 'CDMX', ubicacion: 'Coyoacán, CDMX',
    precio: 8900000, recamaras: 4, banos: 3, estacionamiento: 2, construccion: 340, terreno: 420,
    etiqueta: '', destacada: false, tono: '#D6CCBD', asesor: 'jp',
    resumen: 'Patio central con fuente, techos altos y vigas de madera.',
    descripcion: ['Casa estilo colonial con patio central, techos altos con vigas de madera y cuatro recámaras.'],
    amenidades: AMENIDADES_CASA,
  },
  {
    slug: 'terreno-valle-de-bravo',
    titulo: 'Terreno arbolado en zona residencial',
    tituloCorto: ['Terreno arbolado', 'en zona residencial'],
    operacion: 'Venta', tipo: 'Terreno', zona: 'Edo. Méx.', ubicacion: 'Valle de Bravo, Edo. Méx.',
    precio: 4300000, recamaras: null, banos: null, estacionamiento: null, construccion: null, terreno: 1200,
    etiqueta: '', destacada: false, tono: '#CFCBB8', asesor: 'vg',
    resumen: 'Uso habitacional, con servicios a pie de lote.',
    descripcion: ['Terreno arbolado de uso habitacional, con agua, luz y drenaje a pie de lote.'],
    amenidades: ['Servicios a pie de lote', 'Acceso pavimentado', 'Vista al bosque'],
  },
  {
    slug: 'casa-el-refugio-queretaro',
    titulo: 'Casa moderna en fraccionamiento con club',
    tituloCorto: ['Casa moderna', 'en fraccionamiento con club'],
    operacion: 'Venta', tipo: 'Casa', zona: 'Querétaro', ubicacion: 'El Refugio, Querétaro',
    precio: 4850000, recamaras: 3, banos: 2.5, estacionamiento: 2, construccion: 220, terreno: 200,
    etiqueta: 'Nuevo', destacada: false, tono: '#D9D1C2', asesor: 'vg',
    resumen: 'Acceso a casa club con alberca y áreas verdes.',
    descripcion: ['Casa moderna dentro de fraccionamiento con casa club, alberca, gimnasio y áreas verdes.'],
    amenidades: ['Casa club', 'Alberca', 'Gimnasio', 'Seguridad 24 h'],
  },
  {
    slug: 'departamento-renta-roma',
    titulo: 'Departamento amueblado en la Roma',
    tituloCorto: ['Departamento amueblado', 'en la Roma'],
    operacion: 'Renta', tipo: 'Departamento', zona: 'CDMX', ubicacion: 'Roma Norte, CDMX',
    precio: 28000, recamaras: 1, banos: 1, estacionamiento: 1, construccion: 65, terreno: null,
    etiqueta: 'Renta', destacada: false, tono: '#D0C7B9', asesor: 'jp',
    resumen: 'Amueblado y listo para habitar, con servicios incluidos.',
    descripcion: ['Departamento amueblado en edificio con elevador, listo para habitar. Renta mensual con mantenimiento incluido.'],
    amenidades: ['Amueblado', 'Elevador', 'Mantenimiento incluido'],
  },
]

export const ZONAS: string[] = ['CDMX', 'Querétaro', 'Edo. Méx.']
export const TIPOS: TipoPropiedad[] = ['Casa', 'Departamento', 'Terreno']

export function formatoPrecio(n: number) {
  return '$' + n.toLocaleString('en-US')
}

export function buscarPropiedad(slug: string) {
  return PROPIEDADES.find((p) => p.slug === slug)
}
