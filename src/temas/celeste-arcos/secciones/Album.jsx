import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { IconoCamara } from '../Adornos.jsx'
import Dialogo from './Dialogo.jsx'
import Panel from './Panel.jsx'

// Álbum compartido (Pro): QR, enlace, fotos de ejemplo y selector (en la demo no se sube nada)
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = ['pareja', 'lugar', 'parejaRecorte'].map((n) => assets[n]).filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="ca-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Panel clase="ca-album" funciones={funciones}>
      <div data-aparece>
        <IconoCamara className={`ca-icono${funciones?.iconosAnimados ? ' ca-traza' : ''}`} />
      </div>
      <h2 className="ca-caligrafia">{textos.album}</h2>
      <p className="ca-album__texto">{textos.albumTexto}</p>
      <div className="ca-album__qr">
        <svg viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-blanco)" />
          <path d={qr.ruta} fill="var(--t-negro)" shapeRendering="crispEdges" />
        </svg>
      </div>
      <a className="ca-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="ca-botones">
        <button ref={botonVer} type="button" className="ca-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="ca-boton ca-boton--borde" onClick={abrirSelector}>
          Subir fotos
        </button>
      </div>
      <p className="ca-chico" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="ca-chico">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="ca-botones">
            <button type="button" className="ca-boton ca-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Panel>
  )
}
