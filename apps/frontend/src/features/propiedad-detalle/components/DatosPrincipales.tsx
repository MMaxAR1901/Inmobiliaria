import type { Propiedad } from '@/features/propiedades'

function Dato({ valor, etiqueta }: { valor: string | number | null; etiqueta: string }) {
  if (valor == null) return null
  return (
    <div className="flex flex-col gap-2 border-l border-crema/25 pl-5">
      <span className="font-serif text-5xl leading-none">{valor}</span>
      <span className="etiqueta text-cafe-claro">{etiqueta}</span>
    </div>
  )
}

export default function DatosPrincipales({ propiedad: p }: { propiedad: Propiedad }) {
  return (
    <section aria-label="Datos principales" className="bg-cafe text-crema">
      <div className="rv mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6 px-5 py-11 md:px-8">
        <Dato valor={p.recamaras} etiqueta="Recámaras" />
        <Dato valor={p.banos} etiqueta="Baños" />
        <Dato valor={p.construccion && `${p.construccion} m²`} etiqueta="Construcción" />
        <Dato valor={p.terreno && `${p.terreno.toLocaleString('en-US')} m²`} etiqueta="Terreno" />
        <Dato valor={p.estacionamiento} etiqueta="Estacionamiento" />
      </div>
    </section>
  )
}
