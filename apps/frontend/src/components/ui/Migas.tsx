import Link from 'next/link'

export type Miga = { label: string; href?: string }

/** Ruta de navegación (breadcrumb). La última miga no lleva enlace. */
export default function Migas({ items, colorClase = 'text-arena' }: { items: Miga[]; colorClase?: string }) {
  return (
    <nav aria-label="Ruta" className={`intro etiqueta flex flex-wrap gap-2.5 text-xs ${colorClase}`}>
      {items.map((m, i) => (
        <span key={m.label} className="contents">
          {i > 0 && <span aria-hidden="true">/</span>}
          {m.href ? (
            <Link href={m.href} className={`${colorClase} no-underline`}>
              {m.label}
            </Link>
          ) : (
            <span>{m.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
