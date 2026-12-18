import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { IconoCamara } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Dialogo from './Dialogo.jsx'
import Seccion from './Seccion.jsx'

// Álbum compartido (Pro): sobre papel crema, el QR en un recuadro crema claro con filete bordó y los botones (en la demo no se sube nada)
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = ['fotoCorriendo'].map((n) => assets[n]).filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="eb-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion clase="eb-album" id="album" funciones={funciones}>
      <h2 className="eb-titulo">{textos.album}</h2>
      <div className="eb-tarjeta-claro eb-album__tarjeta" data-aparece>
        <IconoAnimado icono={IconoCamara} funciones={funciones} />
        <p className="eb-album__texto">{textos.albumTexto}</p>
        <div className="eb-album__qr">
          <svg viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-crema-claro)" />
            <path d={qr.ruta} fill="var(--t-texto-bordo)" shapeRendering="crispEdges" />
          </svg>
        </div>
        <a className="eb-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
          Abrir el álbum
        </a>
        <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
        <div className="eb-botones">
          <button ref={botonVer} type="button" className="eb-boton eb-boton--lleno" onClick={() => setViendo(true)}>
            {textos.verFotos}
          </button>
          <button type="button" className="eb-boton" onClick={abrirSelector}>
            {textos.subirFotos}
          </button>
        </div>
        <p className="eb-aviso" role="status">
          {aviso}
        </p>
        {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      </div>
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="eb-aviso">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="eb-botones">
            <button type="button" className="eb-boton" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
