/** Espacio para una foto mientras no hay imágenes reales. */
import type { ReactNode } from 'react'

type Props = { tono?: string; etiqueta?: string; className?: string; children?: ReactNode }

export default function FotoMuestra({ tono = '#D8D2C6', etiqueta = 'Foto de la propiedad', className = '', children }: Props) {
  return (
    <div
      className={`foto-muestra relative flex items-end p-5 ${className}`}
      style={{ backgroundColor: tono }}
      role="img"
      aria-label={etiqueta}
    >
      <span className="etiqueta text-[#4D453C]">{etiqueta}</span>
      {children}
    </div>
  )
}
