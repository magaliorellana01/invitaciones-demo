import Ramita from '../Ramita.jsx'
import './Lugar.css'

// Onda de entrada/salida: el relleno es --t-oliva y la parte transparente deja ver el papel
function Onda({ abajo }) {
  return (
    <svg
      className={`lo-lugar__onda ${abajo ? 'lo-lugar__onda--abajo' : 'lo-lugar__onda--arriba'}`}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 80 V44 C200 4 420 2 680 30 S1180 72 1440 18 V80 Z" />
    </svg>
  )
}

// Dibujo lineal de un edificio con jardín (cuando no hay assets/lugar.webp)
function DibujoEdificio() {
  return (
    <svg className="lo-lugar__dibujo" viewBox="0 0 200 250" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M45 170 V110 H155 V170" />
        <path d="M35 110 L100 70 L165 110" />
        <path d="M88 170 V135 a12 12 0 0 1 24 0 V170" />
        <path d="M58 128 h16 M58 148 h16 M126 128 h16 M126 148 h16" />
        <path d="M30 170 H170" />
        <path d="M18 186 H182" />
        <path d="M22 215 H178" strokeDasharray="2 6" />
        {/* árboles y arbustos */}
        <path d="M22 170 V150 M22 150 c-10 -6 -10 -20 0 -26 c10 6 10 20 0 26" />
        <path d="M178 170 V150 M178 150 c-10 -6 -10 -20 0 -26 c10 6 10 20 0 26" />
        <path d="M60 186 c0 -9 18 -9 18 0 M122 186 c0 -9 18 -9 18 0" />
        <path d="M100 186 V215" />
      </g>
    </svg>
  )
}

function IconoIglesia() {
  return (
    <svg className="lo-lugar__icono-iglesia" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 5 V13 M20.5 8.5 H27.5" />
        <path d="M17 20 L24 13 L31 20 V40 H17 Z" />
        <path d="M17 24 H9 V40 H17 M31 24 H39 V40 H31" />
        <path d="M21 40 V32 a3 3 0 0 1 6 0 V40" />
        <path d="M24 18 v2" />
        <path d="M6 40 H42" />
      </g>
    </svg>
  )
}

function IconoUbicacion() {
  return (
    <svg className="lo-lugar__icono-ubicacion" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21 C7 15 5 12 5 9 a7 7 0 0 1 14 0 c0 3 -2 6 -7 12 Z" />
        <circle cx="12" cy="9" r="2.5" />
      </g>
    </svg>
  )
}

function Bloque({ etiqueta, hora, nombre, direccion, mapsUrl, etiquetaMaps, children }) {
  return (
    <article className="lo-lugar__bloque">
      {children}
      <p className="lo-lugar__etiqueta">{etiqueta}</p>
      <p className="lo-lugar__hora">{hora} h</p>
      <p className="lo-lugar__nombre">{nombre}</p>
      <p className="lo-lugar__direccion">
        <IconoUbicacion />
        <span>{direccion}</span>
      </p>
      <a
        className="lo-lugar__boton"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Cómo llegar a ${etiquetaMaps} en Google Maps (se abre en una pestaña nueva)`}
      >
        Cómo llegar →
      </a>
    </article>
  )
}

export default function Lugar({ evento, tema }) {
  const { ceremonia, recepcion } = evento
  const foto = tema.assets.lugar
  const rama = tema.assets['rama-2']

  return (
    <section className="lo-lugar">
      <Onda />
      <div className="lo-lugar__fondo">
        <header className="lo-lugar__encabezado">
          <Ramita className="lo-lugar__ramita-titulo" />
          <h2 className="lo-lugar__titulo">
            <span className="lo-lugar__titulo-1">Dónde</span>
            <span className="lo-lugar__titulo-2">nos encontramos</span>
          </h2>
        </header>

        <Bloque
          etiqueta="Ceremonia"
          hora={ceremonia.hora}
          nombre={ceremonia.lugar}
          direccion={ceremonia.localidad}
          mapsUrl={ceremonia.mapsUrl}
          etiquetaMaps="la ceremonia"
        >
          <div className="lo-lugar__circulo">
            <IconoIglesia />
          </div>
        </Bloque>

        <div className="lo-lugar__separador" aria-hidden="true">
          <i />
          <Ramita className="lo-lugar__ramita-sep" />
          <i />
        </div>

        <Bloque
          etiqueta="Recepción"
          hora={recepcion.hora}
          nombre={recepcion.lugar}
          direccion={`${recepcion.direccion}, ${recepcion.localidad}`}
          mapsUrl={recepcion.mapsUrl}
          etiquetaMaps="la recepción"
        >
          <div className="lo-lugar__foto-wrap">
            <div className="lo-lugar__foto">
              {foto ? <img src={foto} alt="Foto del lugar de la recepción" /> : <DibujoEdificio />}
            </div>
            {rama && <img className="lo-lugar__rama" src={rama} alt="" aria-hidden="true" />}
          </div>
        </Bloque>
      </div>
      <Onda abajo />
    </section>
  )
}
