/** Espacio para una foto mientras no hay imágenes reales. */
export default function FotoMuestra({ tono = '#D8D2C6', etiqueta = 'Foto de la propiedad', className = '', children }) {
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
