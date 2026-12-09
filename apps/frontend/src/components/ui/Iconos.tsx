import type { SVGProps } from 'react'

type IconoProps = SVGProps<SVGSVGElement> & { size?: number }

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function Flecha({ size = 16, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Menu({ size = 18, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base} {...p}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}

export function Cerrar({ size = 18, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function Cama({ size = 20, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.5" {...base} {...p}>
      <path d="M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3h-7v1" />
      <circle cx="7" cy="10.5" r="1.5" />
    </svg>
  )
}

export function Bano({ size = 20, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.5" {...base} {...p}>
      <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" />
    </svg>
  )
}

export function Auto({ size = 20, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.5" {...base} {...p}>
      <path d="M5 16v-5l2-5h10l2 5v5M3 11h18M5 16h14v2H5zM7 16v2M17 16v2" />
    </svg>
  )
}

export function Superficie({ size = 20, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.5" {...base} {...p}>
      <path d="M4 4h16v16H4zM4 9h5V4M15 20v-5h5" />
    </svg>
  )
}

export function WhatsApp({ size = 20, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.6" {...base} {...p}>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.8a4 4 0 0 1-2.3-2.3l.8-.8-1-2L9 9.5z" />
    </svg>
  )
}

export function CasaLinea({ size = 120, ...p }: IconoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" strokeWidth="0.9" {...base} {...p}>
      <path d="M8 22 24 9l16 13" />
      <path d="M12 19v21h24V19" />
      <path d="M20 40V29h8v11" />
      <path d="M16 24h5v4h-5zM27 24h5v4h-5z" />
    </svg>
  )
}
