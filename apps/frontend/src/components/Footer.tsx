import Link from 'next/link'
import Logo from '@/components/Logo'
import { CONTACTO } from '@/config'

const ENLACES = [
  { href: '/comprar', label: 'Propiedades' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/admin', label: 'Agentes' },
  { href: '/aviso-de-privacidad', label: 'Aviso de privacidad' },
]

export default function Footer() {
  const redes = Object.entries(CONTACTO.redes).filter(([, url]) => url)
  return (
    <footer className="border-t border-linea bg-crema">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pt-12 pb-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <Logo claro={false} className="text-[44px]" />
            <span className="text-sm text-gris">
              {CONTACTO.direccion} · {CONTACTO.telefono} · {CONTACTO.correo}
            </span>
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-7 gap-y-1">
            {ENLACES.map((e) => (
              <Link key={e.label} href={e.href} className="etiqueta inline-flex min-h-11 items-center text-xs text-tinta no-underline">
                {e.label}
              </Link>
            ))}
            {redes.map(([red, url]) => (
              <a key={red} href={url} target="_blank" rel="noopener" className="etiqueta inline-flex min-h-11 items-center text-xs capitalize text-tinta no-underline">
                {red}
              </a>
            ))}
          </nav>
        </div>
        <div className="etiqueta flex flex-wrap justify-between gap-4 border-t border-linea pt-[18px] text-gris">
          <span>© {new Date().getFullYear()} Arca Inmobiliaria</span>
          <span>{CONTACTO.ciudad}</span>
        </div>
      </div>
    </footer>
  )
}
