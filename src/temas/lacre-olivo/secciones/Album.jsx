import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import DialogoDemo from './DialogoDemo.jsx'
import './base.css'
import './Album.css'

export default function Album({ tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const d = DECORACIONES.album
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const botonVer = useRef(null)
  // demo: el álbum muestra las fotos elegidas y unas de ejemplo
  const ejemplos = ['pared', 'salon', 'hortensias'].map((p, i) => tema.assets[`historia-${i + 1}`] ?? tema.assets[p]).filter(Boolean)
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }

  return (
    <section className="lo-s lo-album" id="album" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-titulo">Álbum compartido</h2>
        <p className="lo-p lo-album__texto">
          Escaneá el código en la fiesta o tocá el botón y subí tus fotos. Solo las ven los novios.
        </p>
        <svg className="lo-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="white" />
          <path d={qr.ruta} fill="var(--t-texto)" shapeRendering="crispEdges" />
        </svg>
        <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
        <div className="lo-album__botones">
          <button type="button" className="lo-btn" onClick={abrirSelector}>
            Subir mis fotos <span aria-hidden="true">↑</span>
          </button>
          <button ref={botonVer} type="button" className="lo-btn lo-btn--borde" onClick={() => setViendo(true)}>
            Ver fotos
          </button>
        </div>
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
      {viendo && (
        <DialogoDemo titulo="Álbum" onCerrar={cerrar}>
          <p>Demo: las fotos son de ejemplo.</p>
          <ul className="lo-album__fotos">
            {[...fotos.map((f) => f.url), ...ejemplos].map((url, i) => (
              <li key={url}>
                <img src={url} alt={`Foto ${i + 1} del álbum`} loading="lazy" />
              </li>
            ))}
          </ul>
          <div className="lo-dialogo__acciones">
            <button type="button" className="lo-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
      <Decoracion src={tema.assets['perla-1']} d={d.perlaGrande} />
      <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
    </section>
  )
}
