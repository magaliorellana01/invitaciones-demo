import { useEffect, useMemo, useRef, useState } from 'react'
import { encode } from 'uqr'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Album.css'

const MAX_FOTOS = 10

// Ruta SVG de los módulos oscuros del QR (un solo <path>, sin HTML inyectado)
function rutaQR(matriz) {
  let ruta = ''
  matriz.forEach((fila, y) =>
    fila.forEach((oscuro, x) => {
      if (oscuro) ruta += `M${x} ${y}h1v1h-1z`
    }),
  )
  return ruta
}

export default function Album({ tema, funciones }) {
  const raiz = useRef(null)
  const entrada = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const d = DECORACIONES.album
  const [fotos, setFotos] = useState([]) // [{ url, nombre }]
  const [aviso, setAviso] = useState('')

  // URL de la invitación + #album (sin ?i=: el QR es para todos los invitados)
  const matriz = useMemo(() => encode(`${window.location.origin}${window.location.pathname}#album`, { border: 0 }).data, [])
  const lado = matriz.length

  // Libera las vistas previas al cambiar de selección o al salir
  useEffect(() => () => fotos.forEach((f) => URL.revokeObjectURL(f.url)), [fotos])

  const elegir = (e) => {
    const archivos = [...e.target.files].filter((f) => f.type.startsWith('image/'))
    e.target.value = ''
    if (!archivos.length) return
    setFotos(archivos.slice(0, MAX_FOTOS).map((f) => ({ url: URL.createObjectURL(f), nombre: f.name })))
    setAviso(
      archivos.length > MAX_FOTOS
        ? `Demo: las fotos no se suben. Se muestran las primeras ${MAX_FOTOS}.`
        : 'Demo: las fotos no se suben.',
    )
  }

  return (
    <section className="lo-s lo-album" id="album" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-titulo">Álbum compartido</h2>
        <p className="lo-p lo-album__texto">
          Escaneá el código en la fiesta o tocá el botón y subí tus fotos. Solo las ven los novios.
        </p>
        <svg className="lo-album__qr" viewBox={`-2 -2 ${lado + 4} ${lado + 4}`} role="img" aria-label="Código QR del álbum compartido">
          <rect x="-2" y="-2" width={lado + 4} height={lado + 4} fill="white" />
          <path d={rutaQR(matriz)} fill="var(--t-texto)" shapeRendering="crispEdges" />
        </svg>
        <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
        <button type="button" className="lo-btn" onClick={() => entrada.current.click()}>
          Subir mis fotos <span aria-hidden="true">↑</span>
        </button>
        <p className="lo-estado lo-album__aviso" role="status">
          {aviso}
        </p>
        {fotos.length > 0 && (
          <ul className="lo-album__fotos">
            {fotos.map((f) => (
              <li key={f.url}>
                <img src={f.url} alt={`Vista previa de ${f.nombre}`} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <Decoracion src={tema.assets['perla-1']} d={d.perlaGrande} />
      <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
    </section>
  )
}
