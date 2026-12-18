import { Ramita } from '../Adornos.jsx'
import { Notas } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

// Historia con el retrato y, con funciones.enlaces, la playlist debajo
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="ed-historia" funciones={funciones}>
      <div data-aparece>
        <Ramita className="ed-ramita ed-ramita--titulo" />
      </div>
      <h2 className="ed-titulo">{textos.historia}</h2>
      <div className="ed-historia__cuerpo">
        {assets.retrato && (
          <figure className="ed-historia__marco" data-aparece>
            <span className="ed-enfoca">
              <img src={assets.retrato} alt="Los novios, frente con frente" loading="lazy" decoding="async" />
            </span>
          </figure>
        )}
        <p>{textos.historiaTexto}</p>
      </div>
      {funciones?.enlaces && evento.playlist && (
        <div className="ed-playlist" data-aparece>
          <span className="ed-raya ed-raya--corta ed-dibuja" aria-hidden="true" />
          <Notas tam={36} />
          <h3 className="ed-titulo">{textos.playlist}</h3>
          <p>{textos.playlistTexto}</p>
          <a className="ed-boton" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
