type Props = { dias: Date[]; seleccionado: number; onChange: (i: number) => void }

export default function SelectorDia({ dias, seleccionado, onChange }: Props) {
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="etiqueta mb-3 text-arena">Día</legend>
      <div className="grid grid-cols-5 gap-2">
        {dias.map((d, i) => (
          <button
            key={d.toISOString()}
            type="button"
            aria-pressed={seleccionado === i}
            onClick={() => onChange(i)}
            className={`flex min-h-[68px] cursor-pointer flex-col items-center justify-center gap-1 rounded-full border text-crema transition-colors ${
              seleccionado === i ? 'border-terracota-claro bg-terracota' : 'border-tinta-campo bg-transparent hover:border-crema'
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
  )
}
