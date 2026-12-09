export default function SinResultados({ onLimpiar }: { onLimpiar: () => void }) {
  return (
    <div className="flex flex-col items-center gap-5 py-24 text-center">
      <p className="m-0 font-serif text-5xl leading-none">
        Nada por aquí <span className="text-terracota italic">todavía.</span>
      </p>
      <p className="m-0 max-w-[420px] leading-[1.7] text-gris">
        No hay propiedades con esos filtros. Prueba con otra zona o un precio más alto.
      </p>
      <button
        type="button"
        onClick={onLimpiar}
        className="etiqueta min-h-[52px] cursor-pointer rounded-full border-0 bg-tinta px-7 font-semibold text-crema"
      >
        Limpiar filtros
      </button>
    </div>
  )
}
