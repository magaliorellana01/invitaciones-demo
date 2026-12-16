import { useEffect } from 'react'
import './CapaPortada.css'

// Cubre la pantalla mientras la portada está cerrada y bloquea el scroll.
export default function CapaPortada({ children }) {
  useEffect(() => {
    const previo = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previo
    }
  }, [])

  return <div className="capa-portada">{children}</div>
}
