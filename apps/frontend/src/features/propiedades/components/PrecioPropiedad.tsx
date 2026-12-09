import { formatoPrecio, sufijoPrecio } from '../utils'
import type { Propiedad } from '../types'

type Props = { propiedad: Propiedad; className?: string; /** Sobre fondo oscuro. */ claro?: boolean }

/** Precio en serif con la moneda a un lado. */
export default function PrecioPropiedad({ propiedad, className = '', claro = false }: Props) {
  return (
    <span className={`font-serif leading-none ${className}`}>
      {formatoPrecio(propiedad.precio)}{' '}
      <span className={`etiqueta font-sans ${claro ? 'text-hueso' : 'text-gris'}`}>{sufijoPrecio(propiedad)}</span>
    </span>
  )
}
