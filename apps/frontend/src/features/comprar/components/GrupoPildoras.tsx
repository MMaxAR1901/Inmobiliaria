import Pildora from '@/components/ui/Pildora'

type Opcion<T> = [T, string]
type Props<T> = { legend: string; opciones: Opcion<T>[]; valor: T; onChange: (v: T) => void }

/** Grupo de píldoras de selección única dentro de un fieldset accesible. */
export default function GrupoPildoras<T extends string | number>({ legend, opciones, valor, onChange }: Props<T>) {
  return (
    <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
      <legend className="etiqueta mb-2.5 text-cafe-claro">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map(([v, label]) => (
          <Pildora key={v} activa={valor === v} onClick={() => onChange(v)}>
            {label}
          </Pildora>
        ))}
      </div>
    </fieldset>
  )
}
