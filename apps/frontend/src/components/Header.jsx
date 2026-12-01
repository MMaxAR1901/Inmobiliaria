import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { Cerrar, Menu } from './Iconos.jsx'

const ENLACES = [
  { to: '/comprar', label: 'Comprar' },
  { to: '/#vender', label: 'Vender' },
  { to: '/#desarrollos', label: 'Desarrollos' },
  { to: '/#nosotros', label: 'Nosotros' },
  { to: '/#agendar', label: 'Contacto' },
]

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useLocation()

  // Cierra el menú móvil al cambiar de página
  useEffect(() => setAbierto(false), [pathname])

  return (
    <header className="absolute inset-x-0 top-0 z-20 text-crema">
      <div className="mx-auto flex max-w-[1376px] items-center justify-between gap-3 px-5 py-[18px] md:gap-8 md:px-8 md:py-7">
        <Logo />

        <nav aria-label="Principal" className="hidden flex-1 flex-wrap justify-center gap-x-7 gap-y-2 md:flex">
          {ENLACES.map((e) => (
            <NavLink
              key={e.label}
              to={e.to}
              className={({ isActive }) =>
                `etiqueta inline-flex min-h-11 items-center text-xs text-crema no-underline ${
                  isActive && e.to === '/comprar' ? 'border-b border-terracota-claro font-semibold' : ''
                }`
              }
            >
              {e.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <Link to="/admin" className="etiqueta hidden min-h-11 items-center text-xs text-crema no-underline md:inline-flex">
            Agentes
          </Link>
          <Link
            to="/#agendar"
            className="etiqueta inline-flex min-h-11 items-center rounded-full bg-terracota px-4 font-semibold text-crema no-underline transition-colors hover:bg-terracota-oscuro md:px-[22px] md:text-xs"
          >
            Agendar visita
          </Link>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-crema/60 bg-transparent text-crema md:hidden"
          >
            {abierto ? <Cerrar /> : <Menu />}
          </button>
        </div>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Menú móvil" className="flex flex-col bg-tinta px-5 pt-2 pb-8 md:hidden">
          {ENLACES.map((e) => (
            <Link
              key={e.label}
              to={e.to}
              onClick={() => setAbierto(false)}
              className="flex min-h-16 items-center border-b border-tinta-borde font-serif text-4xl text-crema no-underline"
            >
              {e.label}
            </Link>
          ))}
          <Link to="/admin" className="etiqueta mt-3 flex min-h-14 items-center font-semibold text-arena no-underline">
            Acceso agentes
          </Link>
        </nav>
      )}
    </header>
  )
}
