import { WhatsApp } from '@/components/ui/Iconos'
import { enlaceWhatsApp } from '@/config/contacto'

type Props = { mensaje: string; children: string; className?: string }

/** Enlace con forma de botón que abre WhatsApp con un mensaje ya escrito. */
export default function BotonWhatsApp({ mensaje, children, className = '' }: Props) {
  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener"
      className={`etiqueta inline-flex min-h-14 items-center gap-3 rounded-full bg-crema text-xs font-semibold text-tinta no-underline transition-colors hover:bg-hueso ${className}`}
    >
      <WhatsApp /> {children}
    </a>
  )
}
