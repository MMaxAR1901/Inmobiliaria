import { Link } from 'react-router-dom'

/** Logotipo "arca." en serif. `claro` = texto crema sobre fondo oscuro. */
export default function Logo({ claro = true, className = '' }) {
  return (
    <Link
      to="/"
      aria-label="Arca Inmobiliaria, inicio"
      className={`font-serif text-[40px] leading-none tracking-tight no-underline ${claro ? 'text-crema' : 'text-tinta'} ${className}`}
    >
      arca<span className={`italic ${claro ? 'text-terracota-claro' : 'text-terracota'}`}>.</span>
    </Link>
  )
}
