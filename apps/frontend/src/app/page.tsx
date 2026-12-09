import { Destacadas, Nosotros, Portada } from '@/features/inicio'
import { AgendaWhatsApp } from '@/features/agenda'

export default function Inicio() {
  return (
    <>
      <Portada />
      <Nosotros />
      <Destacadas />
      <AgendaWhatsApp />
    </>
  )
}
