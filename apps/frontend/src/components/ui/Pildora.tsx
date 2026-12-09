import type { ReactNode } from 'react'

type Props = { activa: boolean; onClick: () => void; children: ReactNode }

/** Botón tipo píldora con estado activo (filtros sobre fondo oscuro). */
export default function Pildora({ activa, onClick, children }: Props) {
  return (
    <button
      type="button"
      aria-pressed={activa}
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-[18px] text-xs font-semibold tracking-[0.12em] transition-colors ${
        activa ? 'border-crema bg-crema text-tinta' : 'border-crema/45 bg-transparent text-crema hover:border-crema'
      }`}
    >
      {children}
    </button>
  )
}
