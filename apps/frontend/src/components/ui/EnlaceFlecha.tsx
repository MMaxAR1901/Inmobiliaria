import Link from 'next/link'
import type { ReactNode } from 'react'
import { Flecha } from '@/components/ui/Iconos'

type Props = { href: string; children: ReactNode; className?: string; claro?: boolean; size?: number }

/** Enlace subrayado con flecha ("Ver detalles →"). */
export default function EnlaceFlecha({ href, children, className = '', claro = false, size }: Props) {
  const color = claro ? 'border-crema text-crema' : 'border-tinta text-tinta'
  return (
    <Link href={href} className={`etiqueta inline-flex min-h-11 items-center gap-2.5 border-b text-xs font-semibold no-underline ${color} ${className}`}>
      {children} <Flecha size={size} />
    </Link>
  )
}
