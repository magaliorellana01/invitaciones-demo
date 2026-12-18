import { IconoNotas } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Historia: título en caligrafía, texto centrado y, si hay assets/historia.webp, la foto con la base en arco.
// Con funciones.enlaces, debajo va la playlist.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="ca-historia" funciones={funciones}>
      <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.historia}</h2>
      <p className="ca-historia__texto">{evento.historia ?? textos.historiaTexto}</p>
      {assets.historia && <img className="ca-historia__foto" data-aparece src={assets.historia} alt="Los novios" width="864" height="1152" loading="lazy" decoding="async" />}
      {funciones?.enlaces && evento.playlist && (
        <div className="ca-playlist">
          <IconoNotas className="ca-playlist__icono" />
          <h3 className="ca-caligrafia ca-caligrafia--titulo">{textos.playlist}</h3>
          <p>{textos.playlistTexto}</p>
          <a className="ca-boton" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
