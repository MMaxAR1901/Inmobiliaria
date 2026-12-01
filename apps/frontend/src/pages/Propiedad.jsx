import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import FondoCasa from '../components/FondoCasa.jsx'
import FotoMuestra from '../components/FotoMuestra.jsx'
import { Flecha, WhatsApp } from '../components/Iconos.jsx'
import { ASESORES, buscarPropiedad, formatoPrecio } from '../data/propiedades.js'
import { enlaceWhatsApp } from '../config.js'
import NoEncontrada from './NoEncontrada.jsx'

/** Próximos 5 días hábiles a partir de mañana. */
function proximosDias() {
  const dias = []
  const d = new Date()
  while (dias.length < 5) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0) continue
    dias.push(new Date(d))
  }
  return dias
}

const HORARIOS = ['10:00', '11:00', '12:30', '14:00', '16:00', '17:30']
const OCUPADOS = ['12:30', '16:00'] // Vendrá del calendario del backend

function Dato({ valor, etiqueta }) {
  if (valor == null) return null
  return (
    <div className="flex flex-col gap-2 border-l border-crema/25 pl-5">
      <span className="font-serif text-5xl leading-none">{valor}</span>
      <span className="etiqueta text-cafe-claro">{etiqueta}</span>
    </div>
  )
}

function Reserva({ propiedad }) {
  const dias = proximosDias()
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState('11:00')
  const asesor = ASESORES[propiedad.asesor]

  const fechaLarga = dias[dia].toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })
  const mensaje = `Hola, me gustaría visitar "${propiedad.titulo}" el ${fechaLarga} a las ${hora} h.`

  return (
    <aside id="reservar" aria-label="Agendar visita" className="rv flex min-w-0 flex-[1_1_380px] scroll-mt-4 flex-col gap-7 bg-tinta px-5 py-7 text-crema md:px-9 md:py-10">
      <div className="flex flex-col gap-3.5">
        <span className="etiqueta text-xs text-arena">Agenda</span>
        <h2 className="m-0 font-serif text-[52px] leading-[0.95] font-normal">
          Ven a <span className="text-terracota-claro italic">conocerla.</span>
        </h2>
      </div>

      <div className="flex items-center gap-3.5 border-y border-tinta-borde py-4">
        <div aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-cafe font-serif text-xl">
          {asesor.iniciales}
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[15px] font-semibold">{asesor.nombre}</span>
          <span className="text-[13px] text-arena">Asesor certificado · responde en 1 h</span>
        </div>
      </div>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="etiqueta mb-3 text-arena">Día</legend>
        <div className="grid grid-cols-5 gap-2">
          {dias.map((d, i) => (
            <button
              key={d.toISOString()}
              type="button"
              aria-pressed={dia === i}
              onClick={() => setDia(i)}
              className={`flex min-h-[68px] cursor-pointer flex-col items-center justify-center gap-1 rounded-full border text-crema transition-colors ${
                dia === i ? 'border-terracota-claro bg-terracota' : 'border-tinta-campo bg-transparent hover:border-crema'
              }`}
            >
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase">
                {d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '')}
              </span>
              <span className="font-serif text-[26px] leading-none">{d.getDate()}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="etiqueta mb-3 text-arena">Horario</legend>
        <div className="grid grid-cols-3 gap-2">
          {HORARIOS.map((h) => {
            const ocupado = OCUPADOS.includes(h)
            const activo = hora === h && !ocupado
            return (
              <button
                key={h}
                type="button"
                disabled={ocupado}
                aria-pressed={activo}
                onClick={() => setHora(h)}
                className={`min-h-11 rounded-full border text-[13px] font-semibold tracking-wide transition-colors ${
                  ocupado
                    ? 'cursor-not-allowed border-dashed border-tinta-borde text-[#8C8278] line-through'
                    : activo
                      ? 'cursor-pointer border-crema bg-crema text-tinta'
                      : 'cursor-pointer border-tinta-campo bg-transparent text-crema hover:border-crema'
                }`}
              >
                {h}
              </button>
            )
          })}
        </div>
      </fieldset>

      <p className="m-0 text-sm text-arena">
        Tu visita: <span className="font-semibold text-crema">{fechaLarga}, {hora} h</span>
      </p>
      <a
        href={enlaceWhatsApp(mensaje)}
        target="_blank"
        rel="noopener"
        className="etiqueta inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-crema text-xs font-semibold text-tinta no-underline transition-colors hover:bg-hueso"
      >
        <WhatsApp /> Confirmar por WhatsApp
      </a>
    </aside>
  )
}

export default function Propiedad() {
  const { slug } = useParams()
  const p = buscarPropiedad(slug)
  if (!p) return <NoEncontrada />

  const esRenta = p.operacion === 'Renta'

  return (
    <>
      {/* Portada */}
      <section className="relative flex min-h-[760px] overflow-hidden bg-[#1B2633] text-crema">
        <FondoCasa />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgb(20_16_12/0.55)]" />
        <div className="relative mx-auto flex w-full max-w-[1376px] flex-col justify-between gap-10 px-5 pt-[130px] pb-12 md:px-8 md:pt-[150px]">
          <nav aria-label="Ruta" className="intro etiqueta flex flex-wrap gap-2.5 text-xs text-hueso">
            <Link to="/" className="text-hueso no-underline">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link to="/comprar" className="text-hueso no-underline">{esRenta ? 'En renta' : 'En venta'}</Link>
            <span aria-hidden="true">/</span>
            <span>{p.ubicacion}</span>
          </nav>
          <h1 className="m-0 flex flex-col font-serif text-[clamp(52px,8.5vw,136px)] leading-[0.9] font-normal tracking-tight">
            <span className="intro">{p.tituloCorto[0]}</span>
            <span className="intro intro-d2 self-end text-terracota-claro italic">{p.tituloCorto[1]}</span>
          </h1>
          <div className="intro intro-d3 flex flex-wrap items-end justify-between gap-6 border-t border-crema/30 pt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="etiqueta inline-flex min-h-8 items-center rounded-full border border-crema/60 px-3.5 font-semibold">
                En {p.operacion.toLowerCase()}
              </span>
              {p.etiqueta && p.etiqueta !== 'Renta' && (
                <span className="etiqueta inline-flex min-h-8 items-center rounded-full bg-terracota px-3.5 font-semibold">{p.etiqueta}</span>
              )}
              <span className="etiqueta pl-2 text-hueso">{p.ubicacion}</span>
            </div>
            <span className="font-serif text-5xl leading-none md:text-[56px]">
              {formatoPrecio(p.precio)} <span className="etiqueta font-sans text-hueso">MXN{esRenta ? ' / mes' : ''}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Datos principales */}
      <section aria-label="Datos principales" className="bg-cafe text-crema">
        <div className="rv mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6 px-5 py-11 md:px-8">
          <Dato valor={p.recamaras} etiqueta="Recámaras" />
          <Dato valor={p.banos} etiqueta="Baños" />
          <Dato valor={p.construccion && `${p.construccion} m²`} etiqueta="Construcción" />
          <Dato valor={p.terreno && `${p.terreno.toLocaleString('en-US')} m²`} etiqueta="Terreno" />
          <Dato valor={p.estacionamiento} etiqueta="Estacionamiento" />
        </div>
      </section>

      {/* Galería */}
      <section aria-label="Galería" className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-[120px]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <FotoMuestra tono={p.tono} etiqueta="Fachada" className="rv-img h-[300px] md:col-span-7 md:h-[520px]" />
          <div className="grid grid-rows-[220px_220px] gap-4 md:col-span-5 md:grid-rows-2">
            <FotoMuestra tono="#CDC3B4" etiqueta="Interior" className="rv-img" />
            <FotoMuestra tono="#D3CDC0" etiqueta="Exterior" className="rv-img justify-between">
              <button
                type="button"
                className="etiqueta min-h-11 cursor-pointer rounded-full border border-tinta bg-transparent px-5 font-semibold text-tinta"
              >
                Ver fotos
              </button>
            </FotoMuestra>
          </div>
        </div>
      </section>

      {/* Contenido y reserva */}
      <section className="mx-auto flex max-w-7xl flex-wrap items-start gap-[72px] px-5 py-[88px] md:px-8 md:pt-[120px] md:pb-[140px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-24">
          <div className="rv flex flex-col gap-6">
            <span className="etiqueta text-xs text-gris">La propiedad</span>
            <h2 className="m-0 font-serif text-[clamp(40px,5vw,72px)] leading-[0.98] font-normal tracking-tight">{p.titulo}</h2>
            {p.descripcion.map((parrafo) => (
              <p key={parrafo.slice(0, 24)} className="m-0 text-[17px] leading-[1.8] text-texto">{parrafo}</p>
            ))}
          </div>

          <div className="rv flex flex-col gap-6">
            <h2 className="m-0 font-serif text-[44px] leading-none font-normal">Amenidades</h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-x-10 p-0">
              {p.amenidades.map((a) => (
                <li key={a} className="flex items-center justify-between gap-3 border-t border-linea py-[18px] text-[15px]">
                  {a}
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-terracota" />
                </li>
              ))}
            </ul>
          </div>

          <div className="rv flex flex-col gap-6">
            <h2 className="m-0 font-serif text-[44px] leading-none font-normal">Ubicación</h2>
            <div
              className="flex h-[340px] items-center justify-center bg-[#E4DDD1] bg-[size:48px_48px]"
              style={{ backgroundImage: 'linear-gradient(#D9D0C3 1px, transparent 1px), linear-gradient(90deg, #D9D0C3 1px, transparent 1px)' }}
            >
              <div className="flex flex-col items-center gap-2.5">
                <span aria-hidden="true" className="size-[18px] rounded-full bg-terracota shadow-[0_0_0_10px_rgb(158_68_38/0.18)]" />
                <span className="etiqueta mt-2 font-semibold">{p.ubicacion}</span>
              </div>
            </div>
          </div>

          <Link to="/comprar" className="etiqueta inline-flex min-h-11 items-center gap-2.5 self-start border-b border-tinta font-semibold text-tinta no-underline">
            <Flecha className="rotate-180" /> Ver todas las propiedades
          </Link>
        </div>

        <Reserva propiedad={p} />
      </section>
    </>
  )
}
