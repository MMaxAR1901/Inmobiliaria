import FondoCasa from '@/components/ui/FondoCasa'
import Migas from '@/components/ui/Migas'
import { PrecioPropiedad, type Propiedad } from '@/features/propiedades'

export default function PortadaPropiedad({ propiedad: p }: { propiedad: Propiedad }) {
  const esRenta = p.operacion === 'Renta'

  return (
    <section className="relative flex min-h-[760px] overflow-hidden bg-[#1B2633] text-crema">
      <FondoCasa />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgb(20_16_12/0.55)]" />
      <div className="relative mx-auto flex w-full max-w-[1376px] flex-col justify-between gap-10 px-5 pt-[130px] pb-12 md:px-8 md:pt-[150px]">
        <Migas
          colorClase="text-hueso"
          items={[{ label: 'Inicio', href: '/' }, { label: esRenta ? 'En renta' : 'En venta', href: '/comprar' }, { label: p.ubicacion }]}
        />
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
          <PrecioPropiedad propiedad={p} claro className="text-5xl md:text-[56px]" />
        </div>
      </div>
    </section>
  )
}
