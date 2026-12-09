import Link from 'next/link'
import { ENLACES_PRINCIPALES } from '@/config/navegacion'

export default function NavegacionPrincipal({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Principal" className="hidden flex-1 flex-wrap justify-center gap-x-7 gap-y-2 md:flex">
      {ENLACES_PRINCIPALES.map((e) => (
        <Link
          key={e.label}
          href={e.href}
          className={`etiqueta inline-flex min-h-11 items-center text-xs text-crema no-underline ${
            e.href === '/comprar' && pathname.startsWith('/comprar') ? 'border-b border-terracota-claro font-semibold' : ''
          }`}
        >
          {e.label}
        </Link>
      ))}
    </nav>
  )
}
