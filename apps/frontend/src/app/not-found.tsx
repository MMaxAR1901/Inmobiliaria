'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NotFound() {
  const pathname = usePathname()
  const esAdmin = pathname.startsWith('/admin')

  return (
    <section className="bg-tinta text-crema">
      <div className="mx-auto flex min-h-[70vh] max-w-[1376px] flex-col justify-center gap-8 px-5 pt-[150px] pb-24 md:px-8">
        <span className="etiqueta text-xs text-arena">{esAdmin ? 'Panel de administración' : 'Error 404'}</span>
        <h1 className="m-0 font-serif text-[clamp(56px,9vw,144px)] leading-[0.9] font-normal tracking-tight">
          {esAdmin ? 'Muy pronto' : 'Esta página'}{' '}
          <span className="text-terracota-claro italic">{esAdmin ? 'disponible.' : 'no existe.'}</span>
        </h1>
        <p className="m-0 max-w-[460px] text-[17px] leading-[1.7] text-[#CFC6B8]">
          {esAdmin
            ? 'El panel para agentes y administradores se construye junto con el backend.'
            : 'Puede que la propiedad ya no esté publicada o que el enlace tenga un error.'}
        </p>
        <Link
          href="/comprar"
          className="etiqueta inline-flex min-h-[52px] items-center self-start rounded-full bg-crema px-7 text-xs font-semibold text-tinta no-underline"
        >
          Ver propiedades
        </Link>
      </div>
    </section>
  )
}
