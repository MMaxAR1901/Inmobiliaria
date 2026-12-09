/** Marcadores de posición mientras llega la primera respuesta de la API. */
export default function EsqueletoTarjetas({ cantidad = 6 }: { cantidad?: number }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-8 gap-y-14">
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} className="flex animate-pulse flex-col gap-5">
          <div className="h-80 bg-linea" />
          <div className="h-3 w-1/3 bg-linea" />
          <div className="h-8 w-4/5 bg-linea" />
          <div className="h-12 bg-linea" />
        </div>
      ))}
    </div>
  )
}
