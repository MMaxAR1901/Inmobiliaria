'use client'

import { useMemo, useState } from 'react'
import BotonWhatsApp from '@/components/ui/BotonWhatsApp'
import { ASESORES, type Propiedad } from '@/features/propiedades'
import { fechaLarga, proximosDias } from '../utils/horarios'
import AsesorCard from './AsesorCard'
import SelectorDia from './SelectorDia'
import SelectorHorario from './SelectorHorario'

/** Panel lateral de la ficha: elegir día y hora y confirmar por WhatsApp. */
export default function ReservaVisita({ propiedad }: { propiedad: Propiedad }) {
  const dias = useMemo(() => proximosDias(), [])
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState('11:00')

  const fecha = fechaLarga(dias[dia])
  const mensaje = `Hola, me gustaría visitar "${propiedad.titulo}" el ${fecha} a las ${hora} h.`

  return (
    <aside
      id="reservar"
      aria-label="Agendar visita"
      className="rv flex min-w-0 flex-[1_1_380px] scroll-mt-4 flex-col gap-7 bg-tinta px-5 py-7 text-crema md:px-9 md:py-10"
    >
      <div className="flex flex-col gap-3.5">
        <span className="etiqueta text-xs text-arena">Agenda</span>
        <h2 className="m-0 font-serif text-[52px] leading-[0.95] font-normal">
          Ven a <span className="text-terracota-claro italic">conocerla.</span>
        </h2>
      </div>

      <AsesorCard asesor={ASESORES[propiedad.asesor]} />
      <SelectorDia dias={dias} seleccionado={dia} onChange={setDia} />
      <SelectorHorario seleccionado={hora} onChange={setHora} />

      <p className="m-0 text-sm text-arena">
        Tu visita:{' '}
        <span className="font-semibold text-crema">
          {fecha}, {hora} h
        </span>
      </p>
      <BotonWhatsApp mensaje={mensaje} className="justify-center">
        Confirmar por WhatsApp
      </BotonWhatsApp>
    </aside>
  )
}
