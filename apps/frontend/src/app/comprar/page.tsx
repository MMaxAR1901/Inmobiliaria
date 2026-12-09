import type { Metadata } from 'next'
import { CatalogoPropiedades, PortadaComprar } from '@/features/comprar'

export const metadata: Metadata = { title: 'Comprar | Arca Inmobiliaria' }

export default function Comprar() {
  return (
    <>
      <PortadaComprar />
      <CatalogoPropiedades />
    </>
  )
}
