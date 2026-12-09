export default function ErrorResultados({ onReintentar }: { onReintentar: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-5 py-24 text-center">
      <p className="m-0 font-serif text-5xl leading-none">
        No pudimos cargar <span className="text-terracota italic">las propiedades.</span>
      </p>
      <p className="m-0 max-w-[420px] leading-[1.7] text-gris">Revisa tu conexión e inténtalo de nuevo.</p>
      <button
        type="button"
        onClick={onReintentar}
        className="etiqueta min-h-[52px] cursor-pointer rounded-full border-0 bg-tinta px-7 font-semibold text-crema"
      >
        Reintentar
      </button>
    </div>
  )
}
