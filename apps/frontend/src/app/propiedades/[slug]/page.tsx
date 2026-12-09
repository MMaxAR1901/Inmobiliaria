import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PropiedadDetalle } from '@/features/propiedad-detalle'
import { PROPIEDADES, buscarPropiedad } from '@/features/propiedades'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PROPIEDADES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = buscarPropiedad(slug)
  return p ? { title: `${p.titulo} | Arca Inmobiliaria`, description: p.resumen } : {}
}

export default async function PaginaPropiedad({ params }: Props) {
  const { slug } = await params
  const p = buscarPropiedad(slug)
  if (!p) notFound()
  return <PropiedadDetalle propiedad={p} />
}
