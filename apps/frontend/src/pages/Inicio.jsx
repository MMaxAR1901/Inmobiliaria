import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FondoCasa from '../components/FondoCasa.jsx'
import FotoMuestra from '../components/FotoMuestra.jsx'
import AgendaWhatsApp from '../components/AgendaWhatsApp.jsx'
import { CasaLinea, Flecha } from '../components/Iconos.jsx'
import { PROPIEDADES, formatoPrecio } from '../data/propiedades.js'

const CLAVE_INTRO = 'arca-intro-vista'

/** Pantalla de carga con contador; se muestra una vez por sesión. */
function usarCarga() {
  const yaVista = typeof window !== 'undefined' && sessionStorage.getItem(CLAVE_INTRO)
  const [pct, setPct] = useState(yaVista ? 100 : 0)

  useEffect(() => {
    if (pct >= 100) return
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducir) {
      setPct(100)
      return
    }
    const t = setInterval(() => {
      setPct((v) => {
        const sig = Math.min(100, v + 1 + Math.floor(Math.random() * 3))
        if (sig >= 100) {
          clearInterval(t)
          sessionStorage.setItem(CLAVE_INTRO, '1')
        }
        return sig
      })
    }, 35)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return pct
}

function Portada() {
  const pct = usarCarga()
  const cargando = pct < 100

  return (
    <section className="relative flex min-h-[900px] overflow-hidden bg-[#1B2633] text-crema">
      <FondoCasa />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgb(20_16_12/0.5)]" />

      {!cargando && (
        <div className="relative mx-auto flex w-full max-w-[1376px] flex-col justify-between gap-12 px-5 pt-40 pb-12 md:px-8">
          <span className="intro etiqueta text-xs text-hueso">Bienes raíces residenciales y comerciales</span>
          <h1 className="m-0 flex flex-col font-serif text-[clamp(64px,11vw,184px)] leading-[0.9] font-normal tracking-tight">
            <span className="intro">encuentra</span>
            <span className="intro intro-d2 self-end text-terracota-claro italic">tu lugar indicado</span>
            <span className="intro intro-d3 pl-[10vw]">para vivir.</span>
          </h1>
          <div className="intro intro-d3 flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-wrap gap-3">
              <Link
                to="/comprar"
                className="etiqueta inline-flex min-h-[52px] items-center rounded-full bg-crema px-7 text-xs font-semibold text-tinta no-underline"
              >
                Ver propiedades
              </Link>
              <a
                href="#agendar"
                className="etiqueta inline-flex min-h-[52px] items-center rounded-full border border-crema/70 px-7 text-xs font-semibold text-crema no-underline"
              >
                Agendar visita
              </a>
            </div>
            <span className="etiqueta flex items-center gap-3.5 text-hueso">
              Desliza <span aria-hidden="true" className="block h-12 w-px bg-hueso" />
            </span>
          </div>
        </div>
      )}

      {cargando && (
        <div role="status" aria-live="polite" className="absolute inset-0 z-30 bg-crema text-tinta">
          <div className="mx-auto flex h-full max-w-[1376px] flex-col justify-between px-5 py-10 md:px-8">
            <span className="font-serif text-[clamp(72px,13vw,220px)] leading-[0.85] tracking-tight">
              arca<span className="text-terracota italic">.</span>
            </span>
            <div className="flex items-end justify-between gap-6">
              <span className="font-serif text-[clamp(96px,16vw,260px)] leading-[0.8] tracking-tight tabular-nums">
                {pct}
                <span className="align-top text-[0.4em] text-terracota">%</span>
              </span>
              <CasaLinea className="text-terracota" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 bg-terracota transition-[width] duration-75" style={{ width: `${pct}%` }} />
        </div>
      )}
    </section>
  )
}

function Nosotros() {
  return (
    <section id="nosotros" aria-label="Nosotros" className="bg-cafe text-crema">
      <div className="rv mx-auto flex max-w-7xl flex-wrap items-center gap-x-[72px] gap-y-12 px-5 py-14 md:px-8">
        <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-[18px]">
          <span className="etiqueta text-xs text-cafe-claro">Nosotros</span>
          <h2 className="m-0 font-serif text-[clamp(36px,4vw,56px)] leading-[1.05] font-normal tracking-tight">
            Más de una década abriendo puertas.{' '}
            <span className="text-[#E8956C] italic">Aquí no tienes clientes: tienes familia.</span>
          </h2>
        </div>
        <div className="flex min-w-0 flex-[1_1_260px] items-center gap-6 border-l border-crema/25 pl-8">
          <span className="font-serif text-8xl leading-[0.85] tracking-tight">
            10<span className="text-[#E8956C]">+</span>
          </span>
          <div className="flex flex-col gap-3">
            <span className="etiqueta text-xs text-cafe-claro">Años en el ramo</span>
            <a href="#nosotros" className="etiqueta inline-flex min-h-11 items-center gap-2 self-start border-b border-crema text-xs font-semibold text-crema no-underline">
              Conócenos <Flecha size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Destacadas() {
  const destacadas = PROPIEDADES.filter((p) => p.destacada).slice(0, 3)

  return (
    <section className="mx-auto max-w-7xl px-5 pt-[120px] pb-[140px] md:px-8">
      <div className="mb-[120px] flex flex-wrap items-end justify-between gap-6 border-b border-linea pb-7">
        <h2 className="m-0 flex flex-[1_1_100%] flex-col font-serif text-[clamp(56px,9vw,144px)] leading-[0.88] font-normal tracking-tight">
          <span className="rv-l self-start">Propiedades</span>
          <span className="rv-r flex items-baseline gap-[0.25em] self-end pr-[4vw]">
            <span aria-hidden="true" className="inline-block h-px w-[1.4em] -translate-y-[0.28em] bg-terracota" />
            <span className="text-terracota italic">en venta</span>
          </span>
        </h2>
        <p className="rv etiqueta m-0 text-xs text-gris">Seleccionadas y verificadas</p>
      </div>

      <div className="flex flex-col gap-[88px] md:gap-40">
        {destacadas.map((p, i) => {
          const invertida = i % 2 === 1
          return (
            <article key={p.slug} className={`flex flex-wrap items-center gap-7 md:gap-[72px] ${invertida ? 'md:flex-row-reverse' : ''}`}>
              <Link to={`/propiedades/${p.slug}`} className={`${invertida ? 'rv-r' : 'rv-l'} block min-w-0 flex-[1.3_1_520px] max-md:basis-full`}>
                <FotoMuestra tono={p.tono} className="h-[300px] md:h-[560px]" />
              </Link>
              <div
                className={`${invertida ? 'rv-l md:items-end md:text-right' : 'rv-r'} flex min-w-0 flex-[1_1_360px] flex-col items-start gap-[22px]`}
              >
                <h3 className="m-0 font-serif text-5xl leading-[1.02] font-normal">{p.titulo}</h3>
                <p className="m-0 max-w-[440px] text-base leading-[1.75] text-texto">{p.resumen}</p>
                <span className="text-[13px] tracking-wide text-gris">
                  {p.recamaras} recámaras · {p.banos} baños · {p.construccion} m²
                </span>
                <div className={`flex flex-wrap items-baseline justify-between gap-5 self-stretch border-t border-linea pt-[22px] ${invertida ? 'md:flex-row-reverse' : ''}`}>
                  <span className="font-serif text-[40px] leading-none">
                    {formatoPrecio(p.precio)} <span className="etiqueta font-sans text-gris">MXN</span>
                  </span>
                  <Link
                    to={`/propiedades/${p.slug}`}
                    className="etiqueta inline-flex min-h-11 items-center gap-2.5 border-b border-tinta text-xs font-semibold text-tinta no-underline"
                  >
                    Ver detalles <Flecha />
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="rv mt-40 flex justify-center">
        <Link
          to="/comprar"
          className="etiqueta inline-flex h-16 min-w-[300px] items-center justify-center gap-3.5 rounded-full border border-tinta px-14 text-xs font-semibold text-tinta no-underline transition-colors hover:bg-tinta hover:text-crema"
        >
          Ver más <Flecha size={18} />
        </Link>
      </div>
    </section>
  )
}

export default function Inicio() {
  return (
    <>
      <Portada />
      <Nosotros />
      <Destacadas />
      <AgendaWhatsApp />
    </>
  )
}
