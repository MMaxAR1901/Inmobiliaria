type Props<T> = { label: string; opciones: [T, string][]; valor: T; onChange: (v: T) => void }

const estilo =
  'min-h-11 min-w-[150px] border-0 border-b border-crema/50 bg-transparent p-0 text-[15px] tracking-normal normal-case text-crema'

/** Select con etiqueta para la barra de filtros (fondo oscuro). */
export default function SelectFiltro<T extends string | number>({ label, opciones, valor, onChange }: Props<T>) {
  return (
    <label className="etiqueta flex flex-col gap-2.5 text-cafe-claro">
      {label}
      <select
        className={estilo}
        value={valor}
        onChange={(e) => {
          const crudo = e.target.value
          onChange((typeof valor === 'number' ? Number(crudo) : crudo) as T)
        }}
      >
        {opciones.map(([v, l]) => (
          <option key={v} value={v} className="text-tinta">
            {l}
          </option>
        ))}
      </select>
    </label>
  )
}
