'use client'

import { useEffect, useState } from 'react'

const CLAVE_INTRO = 'arca-intro-vista'

/** Contador de la pantalla de carga (0–100). Se muestra una vez por sesión y respeta reduced-motion. */
export function useCargaIntro() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (sessionStorage.getItem(CLAVE_INTRO) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPct(100)
      return
    }
    const t = setInterval(() => {
      setPct((v) => {
        const sig = Math.min(100, v + 1 + Math.floor(Math.random() * 3))
        if (sig >= 100) {
          clearInterval(t)
          sessionStorage.setItem(CLAVE_INTRO, '1')
        }
        return sig
      })
    }, 35)
    return () => clearInterval(t)
  }, [])

  return pct
}
