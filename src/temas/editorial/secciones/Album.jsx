import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { Corona } from '../Adornos.jsx'
import { Camara } from '../Iconos.jsx'
import DialogoDemo from './DialogoDemo.jsx'
import Seccion from './Seccion.jsx'

export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  // demo: el álbum muestra las fotos elegidas y las del tema como ejemplo
  const ejemplos = ['portada', 'retrato', 'anillo', 'escalera'].map((n) => assets[n]).filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="ed-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion clase="ed-album" id="album" funciones={funciones}>
      <div data-aparece>
        <Camara className="ed-icono" />
      </div>
      <h2 className="ed-titulo">{textos.album}</h2>
      <p>{textos.albumTexto}</p>
      <div className="ed-album__corona" data-aparece>
        <Corona />
        <div className="ed-album__marco">
          <svg viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-blanco)" />
            <path d={qr.ruta} fill="var(--t-negro)" shapeRendering="crispEdges" />
          </svg>
        </div>
      </div>
      <a className="ed-enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="ed-botones">
        <button ref={botonVer} type="button" className="ed-boton ed-boton--lleno" onClick={() => setViendo(true)}>
          Ver fotos
        </button>
        <button type="button" className="ed-boton" onClick={abrirSelector}>
          Subir fotos
        </button>
      </div>
      <p role="status">{aviso}</p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <DialogoDemo titulo={textos.album} onCerrar={cerrar}>
          <p>Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="ed-botones">
            <button type="button" className="ed-boton" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </Seccion>
  )
}
