import { CasaLinea } from '@/components/ui/Iconos'

export default function PantallaCarga({ pct }: { pct: number }) {
  return (
    <div role="status" aria-live="polite" className="absolute inset-0 z-30 bg-crema text-tinta">
      <div className="mx-auto flex h-full max-w-[1376px] flex-col justify-between px-5 py-10 md:px-8">
        <span className="font-serif text-[clamp(72px,13vw,220px)] leading-[0.85] tracking-tight">
          arca<span className="text-terracota italic">.</span>
        </span>
        <div className="flex items-end justify-between gap-6">
          <span className="font-serif text-[clamp(96px,16vw,260px)] leading-[0.8] tracking-tight tabular-nums">
            {pct}
            <span className="align-top text-[0.4em] text-terracota">%</span>
          </span>
          <CasaLinea className="text-terracota" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 bg-terracota transition-[width] duration-75" style={{ width: `${pct}%` }} />
    </div>
  )
}
