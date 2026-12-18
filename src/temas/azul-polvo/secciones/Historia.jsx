import { IconoNotas } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Historia: título, ramito, texto y (si hay assets/historia.webp) una foto con los bordes rasgados.
// Con funciones.enlaces, debajo va la playlist.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="az-historia" funciones={funciones}>
      <h2 className="az-titulo">{textos.historia}</h2>
      {assets.ramito && <img className="az-ramito az-ramo az-historia__ramito" data-aparece src={assets.ramito} alt="" width="520" height="240" loading="lazy" decoding="async" />}
      <p className="az-historia__texto">{evento.historia ?? textos.historiaTexto}</p>
      {assets.historia && (
        <div className="az-foto az-historia__foto" data-aparece>
          <div className="az-foto__lienzo">
            <img className="az-foto__img" src={assets.historia} alt="Los novios" loading="lazy" decoding="async" />
            {assets.rasgadoArriba && <img className="az-foto__rasgado az-foto__rasgado--arriba" src={assets.rasgadoArriba} alt="" width="1080" height="110" />}
            {assets.rasgadoAbajo && <img className="az-foto__rasgado az-foto__rasgado--abajo" src={assets.rasgadoAbajo} alt="" width="1080" height="110" />}
          </div>
        </div>
      )}
      {funciones?.enlaces && evento.playlist && (
        <div className="az-playlist">
          <IconoNotas className="az-icono" />
          <h3 className="az-titulo">{textos.playlist}</h3>
          <p className="az-chico">{textos.playlistTexto}</p>
          <a className="az-boton" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
