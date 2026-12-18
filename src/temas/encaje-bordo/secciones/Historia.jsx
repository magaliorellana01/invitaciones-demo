import Adorno from './Adorno.jsx'
import { IconoNotas } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// Historia sobre bordó con damasco: título, texto y, si hay assets/historia.webp, la foto en blanco y negro con borde blanco.
// Con funciones.enlaces, debajo va la playlist.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Seccion clase="eb-historia" id="eb-historia" funciones={funciones}>
      <h2 className="eb-historia__titulo">{textos.historia}</h2>
      <p className="eb-historia__texto">{evento.historia ?? textos.historiaTexto}</p>
      {assets.historia && <img className="eb-historia__foto" data-aparece src={assets.historia} alt="Los novios" width="864" height="1152" loading="lazy" decoding="async" />}
      <Adorno recorte="calas" assets={assets} clase="eb-adorno--calas" />
      {funciones?.enlaces && evento.playlist && (
        <div className="eb-playlist">
          <IconoNotas className="eb-playlist__icono" />
          <h3 className="eb-playlist__titulo">{textos.playlist}</h3>
          <p>{textos.playlistTexto}</p>
          <a className="eb-boton eb-boton--claro" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
