'use client'

import { useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import TarjetaPropiedad from '@/components/TarjetaPropiedad'
import { PROPIEDADES, TIPOS, ZONAS, type Propiedad } from '@/data/propiedades'

const INICIAL: Filtros = { operacion: 'Todas', tipo: 'Todas', recamaras: 0, zona: 'Todas', max: 0, estacionamiento: 0, orden: 'reciente' }

type Filtros = {
  operacion: string
  tipo: string
  recamaras: number
  zona: string
  max: number
  estacionamiento: number
  orden: string
}

const PRECIOS: [number, string][] = [
  [0, 'Sin límite'],
  [5000000, '$5,000,000'],
  [10000000, '$10,000,000'],
  [20000000, '$20,000,000'],
]

function Pildora({ activa, onClick, children }: { activa: boolean; onClick: () => void; children: ReactNode }) {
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

const selectFiltro =
  'min-h-11 min-w-[150px] border-0 border-b border-crema/50 bg-transparent p-0 text-[15px] tracking-normal normal-case text-crema'

export default function Comprar() {
  const [f, setF] = useState(INICIAL)
  const cambiar = <K extends keyof Filtros>(clave: K, valor: Filtros[K]) => setF((prev) => ({ ...prev, [clave]: valor }))

  const resultados = useMemo(() => {
    let lista = PROPIEDADES.filter(
      (p) =>
        (f.operacion === 'Todas' || p.operacion === f.operacion) &&
        (f.tipo === 'Todas' || p.tipo === f.tipo) &&
        (f.zona === 'Todas' || p.zona === f.zona) &&
        (!f.max || p.precio <= f.max) &&
        (p.recamaras ?? 0) >= f.recamaras &&
        (p.estacionamiento ?? 0) >= f.estacionamiento,
    )
    const m2 = (p: Propiedad) => p.construccion ?? p.terreno ?? 0
    if (f.orden === 'precio-asc') lista = [...lista].sort((a, b) => a.precio - b.precio)
    if (f.orden === 'precio-desc') lista = [...lista].sort((a, b) => b.precio - a.precio)
    if (f.orden === 'm2') lista = [...lista].sort((a, b) => m2(b) - m2(a))
    return lista
  }, [f])

  return (
    <>
      {/* Portada */}
      <section className="bg-tinta text-crema">
        <div className="mx-auto flex max-w-[1376px] flex-col gap-9 px-5 pt-[150px] pb-14 md:px-8 md:pt-[170px]">
          <nav aria-label="Ruta" className="intro etiqueta flex gap-2.5 text-xs text-arena">
            <Link href="/" className="text-arena no-underline">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span>Comprar</span>
          </nav>
          <h1 className="m-0 flex flex-col font-serif text-[clamp(64px,10vw,168px)] leading-[0.88] font-normal tracking-tight">
            <span className="intro">Encuentra</span>
            <span className="intro intro-d2 flex items-baseline gap-[0.25em] self-end pr-[4vw]">
              <span aria-hidden="true" className="inline-block h-px w-[1.4em] -translate-y-[0.28em] bg-terracota-claro" />
              <span className="text-terracota-claro italic">tu casa</span>
            </span>
          </h1>
          <p className="intro intro-d3 m-0 max-w-[460px] text-[17px] leading-[1.7] text-[#CFC6B8]">
            Casas, departamentos y terrenos verificados por nuestro equipo. Filtra por lo que buscas y agenda tu visita en línea.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section aria-label="Filtros" className="bg-cafe text-crema">
        <div className="mx-auto flex max-w-[1376px] flex-wrap items-end gap-x-10 gap-y-6 px-5 py-7 md:px-8">
          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="etiqueta mb-2.5 text-cafe-claro">Operación</legend>
            <div className="flex flex-wrap gap-2">
              {['Todas', 'Venta', 'Renta'].map((o) => (
                <Pildora key={o} activa={f.operacion === o} onClick={() => cambiar('operacion', o)}>{o}</Pildora>
              ))}
            </div>
          </fieldset>
          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="etiqueta mb-2.5 text-cafe-claro">Tipo</legend>
            <div className="flex flex-wrap gap-2">
              {['Todas', ...TIPOS].map((t) => (
                <Pildora key={t} activa={f.tipo === t} onClick={() => cambiar('tipo', t)}>{t}</Pildora>
              ))}
            </div>
          </fieldset>
          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="etiqueta mb-2.5 text-cafe-claro">Recámaras</legend>
            <div className="flex flex-wrap gap-2">
              {([[0, 'Todas'], [1, '1+'], [2, '2+'], [3, '3+'], [4, '4+']] as [number, string][]).map(([n, l]) => (
                <Pildora key={n} activa={f.recamaras === n} onClick={() => cambiar('recamaras', n)}>{l}</Pildora>
              ))}
            </div>
          </fieldset>
          <label className="etiqueta flex flex-col gap-2.5 text-cafe-claro">
            Zona
            <select className={selectFiltro} value={f.zona} onChange={(e) => cambiar('zona', e.target.value)}>
              <option value="Todas" className="text-tinta">Todas las zonas</option>
              {ZONAS.map((z) => <option key={z} value={z} className="text-tinta">{z}</option>)}
            </select>
          </label>
          <label className="etiqueta flex flex-col gap-2.5 text-cafe-claro">
            Precio máximo
            <select className={selectFiltro} value={f.max} onChange={(e) => cambiar('max', Number(e.target.value))}>
              {PRECIOS.map(([v, l]) => <option key={v} value={v} className="text-tinta">{l}</option>)}
            </select>
          </label>
          <label className="etiqueta flex flex-col gap-2.5 text-cafe-claro">
            Estacionamiento
            <select className={selectFiltro} value={f.estacionamiento} onChange={(e) => cambiar('estacionamiento', Number(e.target.value))}>
              <option value={0} className="text-tinta">Cualquiera</option>
              {[1, 2, 3].map((n) => <option key={n} value={n} className="text-tinta">{n} o más</option>)}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setF(INICIAL)}
            className="etiqueta ml-auto inline-flex min-h-11 cursor-pointer items-center border-0 border-b border-crema bg-transparent p-0 font-semibold text-crema"
          >
            Limpiar filtros
          </button>
        </div>
      </section>

      {/* Resultados */}
      <section className="mx-auto max-w-[1376px] px-5 pt-[72px] pb-[140px] md:px-8">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-5 border-b border-linea pb-6">
          <p role="status" className="m-0 font-serif text-[40px] leading-none">
            {resultados.length}{' '}
            <span className="text-terracota italic">{resultados.length === 1 ? 'propiedad' : 'propiedades'}</span>
          </p>
          <label className="etiqueta flex items-center gap-3 text-gris">
            Ordenar
            <select
              className="min-h-11 border-0 border-b border-tinta bg-transparent p-0 text-[15px] tracking-normal normal-case text-tinta"
              value={f.orden}
              onChange={(e) => cambiar('orden', e.target.value)}
            >
              <option value="reciente">Más recientes</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="m2">Más metros</option>
            </select>
          </label>
        </div>

        {resultados.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-8 gap-y-14">
            {resultados.map((p) => <TarjetaPropiedad key={p.slug} propiedad={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-5 py-24 text-center">
            <p className="m-0 font-serif text-5xl leading-none">
              Nada por aquí <span className="text-terracota italic">todavía.</span>
            </p>
            <p className="m-0 max-w-[420px] leading-[1.7] text-gris">
              No hay propiedades con esos filtros. Prueba con otra zona o un precio más alto.
            </p>
            <button
              type="button"
              onClick={() => setF(INICIAL)}
              className="etiqueta min-h-[52px] cursor-pointer rounded-full border-0 bg-tinta px-7 font-semibold text-crema"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </>
  )
}
