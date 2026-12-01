import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './pages/Inicio.jsx'
import Comprar from './pages/Comprar.jsx'
import Propiedad from './pages/Propiedad.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

function ScrollAlInicio() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Espera a que la página pinte la sección antes de bajar a ella
    const id = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollAlInicio />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/comprar" element={<Comprar />} />
          <Route path="/propiedades/:slug" element={<Propiedad />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
