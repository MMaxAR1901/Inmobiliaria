export default function Amenidades({ amenidades }: { amenidades: string[] }) {
  return (
    <div className="rv flex flex-col gap-6">
      <h2 className="m-0 font-serif text-[44px] leading-none font-normal">Amenidades</h2>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-x-10 p-0">
        {amenidades.map((a) => (
          <li key={a} className="flex items-center justify-between gap-3 border-t border-linea py-[18px] text-[15px]">
            {a}
            <span aria-hidden="true" className="size-1.5 rounded-full bg-terracota" />
          </li>
        ))}
      </ul>
    </div>
  )
}
