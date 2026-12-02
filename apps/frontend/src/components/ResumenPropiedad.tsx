import type { Propiedad } from '@/data/propiedades'
import { Auto, Bano, Cama, Superficie } from '@/components/Iconos'

const valor = (v: number | null) => (v == null ? '—' : v)

/** Fila de iconos con recámaras, baños, estacionamiento y m². */
export default function ResumenPropiedad({ propiedad, className = '' }: { propiedad: Propiedad; className?: string }) {
  const m2 = propiedad.construccion ?? propiedad.terreno
  const items = [
    { Icono: Cama, n: valor(propiedad.recamaras), texto: 'Rec.', largo: 'recámaras' },
    { Icono: Bano, n: valor(propiedad.banos), texto: 'Baños', largo: 'baños' },
    { Icono: Auto, n: valor(propiedad.estacionamiento), texto: 'Estac.', largo: 'lugares de estacionamiento' },
    { Icono: Superficie, n: m2 != null ? m2.toLocaleString('en-US') : '—', texto: 'm²', largo: 'metros cuadrados' },
  ]
  return (
    <ul aria-label="Resumen" className={`m-0 flex list-none flex-wrap gap-x-6 gap-y-2.5 border-y border-linea p-0 py-3.5 text-sm text-texto ${className}`}>
      {items.map(({ Icono, n, texto, largo }) => (
        <li key={texto} className="flex items-center gap-2" aria-label={`${n} ${largo}`}>
          <Icono className="text-terracota" />
          <strong className="font-semibold text-tinta">{n}</strong> {texto}
        </li>
      ))}
    </ul>
  )
}
