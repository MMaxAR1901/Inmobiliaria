import type { PropiedadApi } from '@/services/propiedades'
import type { Operacion, Propiedad, TipoPropiedad } from './types'

const TONO_POR_DEFECTO = '#D8D2C6'

/** Parte un título en dos mitades para la portada editorial ("Casa moderna" / "en Querétaro"). */
function dividirTitulo(titulo: string): [string, string] {
  const palabras = titulo.split(' ')
  const mitad = Math.ceil(palabras.length / 2)
  return [palabras.slice(0, mitad).join(' '), palabras.slice(mitad).join(' ')]
}

const recortar = (texto: string, max = 160) => (texto.length > max ? `${texto.slice(0, max).trimEnd()}…` : texto)

/** Convierte la respuesta de la API al modelo que usan los componentes. */
export function mapearPropiedad(a: PropiedadApi): Propiedad {
  const operacion: Operacion = a.operacion === 'renta' ? 'Renta' : 'Venta'
  return {
    slug: a.slug,
    titulo: a.nombre,
    tituloCorto: dividirTitulo(a.nombre),
    operacion,
    tipo: a.tipo_propiedad_nombre as TipoPropiedad,
    zona: a.zona,
    ubicacion: a.zona,
    precio: a.precio,
    recamaras: a.recamaras,
    banos: a.banos,
    estacionamiento: a.estacionamiento,
    construccion: a.construccion_m2,
    terreno: a.terreno_m2,
    etiqueta: a.destacada ? 'Destacada' : operacion === 'Renta' ? 'Renta' : null,
    destacada: a.destacada,
    tono: TONO_POR_DEFECTO,
    asesor: '',
    resumen: recortar(a.descripcion),
    descripcion: a.descripcion ? [a.descripcion] : [],
    amenidades: [],
  }
}
