import Link from 'next/link'
import { ENLACES_PRINCIPALES } from '@/config/navegacion'

export default function MenuMovil({ onNavegar }: { onNavegar: () => void }) {
  return (
    <nav id="menu-movil" aria-label="Menú móvil" className="flex flex-col bg-tinta px-5 pt-2 pb-8 md:hidden">
      {ENLACES_PRINCIPALES.map((e) => (
        <Link
          key={e.label}
          href={e.href}
          onClick={onNavegar}
          className="flex min-h-16 items-center border-b border-tinta-borde font-serif text-4xl text-crema no-underline"
        >
          {e.label}
        </Link>
      ))}
      <Link href="/admin" className="etiqueta mt-3 flex min-h-14 items-center font-semibold text-arena no-underline">
        Acceso agentes
      </Link>
    </nav>
  )
}
