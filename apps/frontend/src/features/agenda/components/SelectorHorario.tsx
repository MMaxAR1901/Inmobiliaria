import { HORARIOS, OCUPADOS } from '../utils/horarios'

type Props = { seleccionado: string; onChange: (hora: string) => void }

export default function SelectorHorario({ seleccionado, onChange }: Props) {
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="etiqueta mb-3 text-arena">Horario</legend>
      <div className="grid grid-cols-3 gap-2">
        {HORARIOS.map((h) => {
          const ocupado = OCUPADOS.includes(h)
          const activo = seleccionado === h && !ocupado
          return (
            <button
              key={h}
              type="button"
              disabled={ocupado}
              aria-pressed={activo}
              onClick={() => onChange(h)}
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
  )
}
