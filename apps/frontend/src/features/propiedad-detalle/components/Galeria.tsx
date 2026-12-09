import FotoMuestra from '@/components/ui/FotoMuestra'

export default function Galeria({ tono }: { tono: string }) {
  return (
    <section aria-label="Galería" className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-[120px]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <FotoMuestra tono={tono} etiqueta="Fachada" className="rv-img h-[300px] md:col-span-7 md:h-[520px]" />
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
  )
}
