import { Separador } from '../Adornos.jsx'
import { Musica } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Nosotros" y, con funciones.enlaces, la playlist debajo
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="vl-historia" funciones={funciones}>
      <h2 className="vl-historia__titulo">{textos.nosotros}</h2>
      <Separador />
      <div className="vl-historia__foto">
        <img className="vl-historia__imagen" src={assets.nosotros} alt="Las manos de la pareja entrelazadas, con sus anillos" loading="lazy" decoding="async" />
        {assets['flores-ramo'] && <img className="vl-flores vl-historia__flores" src={assets['flores-ramo']} alt="" loading="lazy" decoding="async" />}
      </div>
      <p className="vl-historia__texto">{textos.historia}</p>
      {funciones?.enlaces && evento.playlist && (
        <div className="vl-playlist">
          <Musica tam={52} className="vl-icono" />
          <h3 className="vl-bloque">{textos.playlist}</h3>
          <p>{textos.playlistTexto}</p>
          <a className="vl-btn" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
      <Separador className="vl-corte" />
    </Seccion>
  )
}
