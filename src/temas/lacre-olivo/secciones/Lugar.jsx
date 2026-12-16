import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Lugar.css'

function IconoUbicacion() {
  return (
    <svg className="lo-lugar__pin" width="14" height="18" viewBox="0 0 14 18" aria-hidden="true" focusable="false">
      <path d="M7 17s6-6.2 6-10A6 6 0 0 0 1 7c0 3.8 6 10 6 10z" fill="none" stroke="currentColor" />
      <circle cx="7" cy="7" r="2" fill="none" stroke="currentColor" />
    </svg>
  )
}

function Ficha({ etiqueta, hora, nombre, direccion, mapsUrl, de, borde }) {
  return (
    <>
      <p className="lo-eb">
        {etiqueta} · {hora} h
      </p>
      <p className="lo-lugar__nombre">{nombre}</p>
      <p className="lo-lugar__direccion">
        <IconoUbicacion />
        {direccion}
      </p>
      <a
        className={`lo-btn${borde ? ' lo-btn--borde' : ''}`}
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Cómo llegar ${de} en Google Maps (se abre en una pestaña nueva)`}
      >
        Cómo llegar <span aria-hidden="true">→</span>
      </a>
    </>
  )
}

export default function Lugar({ evento, tema }) {
  const { ceremonia, recepcion } = evento
  const d = DECORACIONES.lugar
  const foto = tema.assets.lugar ?? tema.assets.salon

  return (
    <section className="lo-s lo-lugar">
      <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulArriba} />

      <svg className="lo-lugar__ola" viewBox="0 0 390 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 40 C90 0 180 70 270 30 C320 10 360 18 390 30 V70 H0Z" />
      </svg>

      <div className="lo-oliva">
        <Ramita corta className="lo-lugar__ramita" />
        <h2 className="lo-lugar__titulo">
          <span className="lo-lugar__donde">Dónde</span>
          <span className="lo-titulo lo-lugar__nos">nos encontramos</span>
        </h2>
        <div className="lo-lugar__fotos">
          {foto && (
            <img
              className="lo-lugar__foto"
              src={foto}
              alt="Foto del lugar de la recepción"
              loading="lazy"
              decoding="async"
            />
          )}
          <Decoracion tipo="flor" src={tema.assets['flores-abajo']} d={d.floresFoto} />
        </div>
      </div>
      <div className="lo-lugar__hueco" />

      <div className="lo-lugar__ficha">
        <Ficha
          etiqueta="Recepción"
          hora={recepcion.hora}
          nombre={recepcion.lugar}
          direccion={`${recepcion.direccion}, ${recepcion.localidad}`}
          mapsUrl={recepcion.mapsUrl}
          de="a la recepción"
        />
        <div className="lo-lugar__sep" aria-hidden="true">
          <i />❦<i />
        </div>
        <Ficha
          borde
          etiqueta="Ceremonia"
          hora={ceremonia.hora}
          nombre={ceremonia.lugar}
          direccion={`${ceremonia.localidad}, ${ceremonia.provincia}`}
          mapsUrl={ceremonia.mapsUrl}
          de="a la ceremonia"
        />
      </div>

      <div className="lo-lugar__cierre">
        <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulAbajo} />
        <Decoracion tipo="flor" src={tema.assets.hortensias} d={d.hortensias} />
      </div>
    </section>
  )
}
