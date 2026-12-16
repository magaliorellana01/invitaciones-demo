import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import DialogoDemo from './DialogoDemo.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Album.css'

export default function Album({ tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  // demo: el álbum muestra las fotos elegidas y unas de ejemplo
  const ejemplos = ['paisaje', 'tarjeta', 'lago'].map((p, i) => tema.assets[`historia-${i + 1}`] ?? tema.assets[p]).filter(Boolean)

  return (
    <section className="cl-s cl-album" id="album" ref={raiz}>
      <div data-aparece>
        <Titulo>Álbum de fotos</Titulo>
        <p className="cl-p cl-album__texto">
          Escaneá el código en la fiesta y compartí tus fotos con los novios.
        </p>
        <div className="cl-album__marco">
          <svg className="cl-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="white" />
            <path d={qr.ruta} fill="var(--t-texto)" shapeRendering="crispEdges" />
          </svg>
        </div>
        <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
        <div className="cl-album__botones">
          <button type="button" className="cl-btn" onClick={abrirSelector}>
            Subir fotos <span aria-hidden="true">↑</span>
          </button>
          <button type="button" className="cl-btn cl-btn--borde" onClick={() => setViendo(true)}>
            Ver fotos
          </button>
        </div>
        <p className="cl-estado cl-album__aviso" role="status">
          {aviso}
        </p>
        {fotos.length > 0 && (
          <ul className="cl-album__fotos">
            {fotos.map((f) => (
              <li key={f.url}>
                <img src={f.url} alt={`Vista previa de ${f.nombre}`} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {viendo && (
        <DialogoDemo titulo="Álbum" onCerrar={() => setViendo(false)}>
          <p>Demo: las fotos son de ejemplo.</p>
          <ul className="cl-album__fotos">
            {[...fotos.map((f) => f.url), ...ejemplos].map((url, i) => (
              <li key={url}>
                <img src={url} alt={`Foto ${i + 1} del álbum`} loading="lazy" />
              </li>
            ))}
          </ul>
          <div className="cl-dialogo__acciones">
            <button type="button" className="cl-btn" onClick={() => setViendo(false)}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </section>
  )
}
