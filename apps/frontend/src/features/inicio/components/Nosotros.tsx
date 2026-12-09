import EnlaceFlecha from '@/components/ui/EnlaceFlecha'

export default function Nosotros() {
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
            <EnlaceFlecha href="#nosotros" claro size={14} className="self-start">
              Conócenos
            </EnlaceFlecha>
          </div>
        </div>
      </div>
    </section>
  )
}
