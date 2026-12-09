export default function UbicacionMapa({ ubicacion }: { ubicacion: string }) {
  return (
    <div className="rv flex flex-col gap-6">
      <h2 className="m-0 font-serif text-[44px] leading-none font-normal">Ubicación</h2>
      <div
        className="flex h-[340px] items-center justify-center bg-[#E4DDD1] bg-[size:48px_48px]"
        style={{ backgroundImage: 'linear-gradient(#D9D0C3 1px, transparent 1px), linear-gradient(90deg, #D9D0C3 1px, transparent 1px)' }}
      >
        <div className="flex flex-col items-center gap-2.5">
          <span aria-hidden="true" className="size-[18px] rounded-full bg-terracota shadow-[0_0_0_10px_rgb(158_68_38/0.18)]" />
          <span className="etiqueta mt-2 font-semibold">{ubicacion}</span>
        </div>
      </div>
    </div>
  )
}
