import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import Titulo from '../Titulo.jsx'
import DialogoDemo from './DialogoDemo.jsx'
import Franja from './Franja.jsx'
import './Album.css'

export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  // demo: el álbum muestra las fotos elegidas y unas de ejemplo
  const ejemplos = ['pareja', 'lugar', 'anillos'].map((p, i) => tema.assets[`historia-${i + 1}`] ?? tema.assets[p]).filter(Boolean)
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="at-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Franja clase="at-album" id="album" tema={tema} funciones={funciones}>
      <Titulo>{tema.textos.album}</Titulo>
      <p className="at-p">{tema.textos.albumTexto}</p>
      <figure className="at-album__marco">
        <svg className="at-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-claro)" />
          <path d={qr.ruta} fill="var(--t-tinta)" shapeRendering="crispEdges" />
        </svg>
        <figcaption>{tema.textos.albumNota}</figcaption>
      </figure>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="at-botones">
        <button type="button" className="at-btn" onClick={abrirSelector}>
          Subir fotos
        </button>
        <button ref={botonVer} type="button" className="at-btn" onClick={() => setViendo(true)}>
          Ver fotos
        </button>
      </div>
      <p className="at-p" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <DialogoDemo titulo="Álbum" onCerrar={cerrar}>
          <p>Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="at-botones">
            <button type="button" className="at-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </Franja>
  )
}
