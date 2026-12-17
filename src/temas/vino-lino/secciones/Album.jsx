import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { Separador } from '../Adornos.jsx'
import DialogoDemo from './DialogoDemo.jsx'
import Seccion from './Seccion.jsx'
import './pro.css'

export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  // demo: el álbum muestra las fotos elegidas y las del tema como ejemplo
  const ejemplos = ['portada', 'manos', 'nosotros'].map((n) => assets[n]).filter(Boolean)
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="vl-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion clase="vl-album" id="album" funciones={funciones}>
      <Separador className="vl-corte" />
      <h2 className="vl-titulo-script">{textos.album}</h2>
      <p>{textos.albumTexto}</p>
      <div className="vl-album__marco">
        <svg className="vl-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-claro)" />
          <path d={qr.ruta} fill="var(--t-tinta)" shapeRendering="crispEdges" />
        </svg>
      </div>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="vl-botones">
        <button type="button" className="vl-btn" onClick={abrirSelector}>
          Subir fotos
        </button>
        <button ref={botonVer} type="button" className="vl-btn" onClick={() => setViendo(true)}>
          Ver fotos
        </button>
      </div>
      <p role="status">{aviso}</p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <DialogoDemo titulo={textos.album} onCerrar={cerrar}>
          <p>Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="vl-botones">
            <button type="button" className="vl-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </Seccion>
  )
}
