import Migas from '@/components/ui/Migas'

export default function PortadaComprar() {
  return (
    <section className="bg-tinta text-crema">
      <div className="mx-auto flex max-w-[1376px] flex-col gap-9 px-5 pt-[150px] pb-14 md:px-8 md:pt-[170px]">
        <Migas items={[{ label: 'Inicio', href: '/' }, { label: 'Comprar' }]} />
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
  )
}
