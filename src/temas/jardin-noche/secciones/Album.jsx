import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import BordeRasgado from '../BordeRasgado.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import DialogoDemo from './DialogoDemo.jsx'
import Separador from './Separador.jsx'
import './base.css'
import './Album.css'

export default function Album({ tema, funciones }) {
  const raiz = useRef(null)
  const botonVer = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  // demo: el álbum muestra las fotos elegidas y unas de ejemplo
  const ejemplos = ['salon', 'portada', 'formulario'].map((p, i) => tema.assets[`historia-${i + 1}`] ?? tema.assets[p]).filter(Boolean)
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="jn-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <Separador tema={tema} foto="salon" />
      <section className="jn-s jn-papel jn-album" id="album" ref={raiz}>
        <BordeRasgado tema={tema} lado="arriba" corrida={85} />
        <div data-aparece>
            <Titulo>Álbum de fotos</Titulo>
            <p className="jn-p">Escaneá el código en la fiesta y compartí tus fotos con los novios.</p>
            <svg className="jn-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
              <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="white" />
              <path d={qr.ruta} fill="var(--t-tinta)" shapeRendering="crispEdges" />
            </svg>
            <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
            <div className="jn-botones">
              <button type="button" className="jn-btn" onClick={abrirSelector}>
                Subir fotos
              </button>
              <button ref={botonVer} type="button" className="jn-btn jn-btn--borde" onClick={() => setViendo(true)}>
                Ver fotos
              </button>
            </div>
            <p className="jn-estado" role="status">
              {aviso}
            </p>
            {fotos.length > 0 && lista(fotos.map((f) => f.url))}
        </div>
        <BordeRasgado tema={tema} lado="abajo" corrida={15} espejado />
        <Rosas tema={tema} posicion="arriba-der" />
        {viendo && (
          <DialogoDemo titulo="Álbum" onCerrar={cerrar}>
            <p>Demo: las fotos son de ejemplo.</p>
            {lista([...fotos.map((f) => f.url), ...ejemplos])}
            <div className="jn-botones">
              <button type="button" className="jn-btn" onClick={cerrar}>
                Cerrar
              </button>
            </div>
          </DialogoDemo>
        )}
      </section>
    </>
  )
}
