import { useEffect, useState } from 'react'
import anillos from './assets/anillos.webp'
import sombra from './assets/anillos-sombra.webp'

// Portón de la portada animada: dos hojas de papel negro que cubren la pantalla y, encima, las alianzas (una sola
// imagen entera, apoyadas sobre la unión con su sombra de contacto, que flotan despacio). Un brillo las barre cada
// ~4 s: es una banda que se mueve con transform, recortada con la misma imagen como máscara.
// Las imágenes se decodifican antes de mostrarse, para que no parpadeen al cargar.
const ANCHO = 557
const ALTO = 570

export default function PortonPortada() {
  const [listas, setListas] = useState(false)

  useEffect(() => {
    let vigente = true
    const decodificar = (src) => {
      const img = new Image()
      img.src = src
      return img.decode().catch(() => {}) // si falla, igual se muestran
    }
    Promise.all([decodificar(anillos), decodificar(sombra)]).then(() => vigente && setListas(true))
    return () => {
      vigente = false
    }
  }, [])

  return (
    <span className="ed-porton" aria-hidden="true">
      <span className="ed-porton__fondo" />
      {['izq', 'der'].map((lado) => (
        <span key={lado} className={`ed-hoja ed-hoja--${lado}`}>
          <span className="ed-hoja__papel" />
          <span className="ed-hoja__filete" />
          <span className="ed-hoja__sombra" />
        </span>
      ))}
      <span className={`ed-anillos${listas ? ' ed-anillos--listos' : ''}`}>
        <span className="ed-anillos__lienzo">
          <span className="ed-anillos__halo" />
          <span className="ed-anillos__sombra">
            <img src={sombra} width={ANCHO} height={ALTO} alt="" decoding="async" />
          </span>
          <span className="ed-anillos__flota">
            <img src={anillos} width={ANCHO} height={ALTO} alt="" decoding="async" />
            <span className="ed-anillos__brillo" />
          </span>
        </span>
      </span>
    </span>
  )
}
