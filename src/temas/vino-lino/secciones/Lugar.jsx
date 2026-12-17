import { Separador } from '../Adornos.jsx'
import { Copas, Iglesia } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

function Bloque({ Icono, nombre, hora, lugar, direccion, mapsUrl, boton }) {
  return (
    <div className="vl-lugar__bloque">
      <Icono tam={64} className="vl-icono" />
      <h2 className="vl-bloque">{nombre}</h2>
      <p>{hora} hs.</p>
      <p>{lugar}</p>
      <p>{direccion}</p>
      <a className="vl-btn" href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${boton} a ${lugar} (se abre en una pestaña nueva)`}>
        {boton}
      </a>
    </div>
  )
}

export default function Lugar({ evento, tema, funciones }) {
  const { ceremonia, recepcion } = evento
  const { textos } = tema

  return (
    <Seccion clase="vl-lugar" funciones={funciones}>
      <Bloque
        Icono={Iglesia}
        nombre={textos.ceremonia}
        hora={ceremonia.hora}
        lugar={ceremonia.lugar}
        direccion={`${ceremonia.localidad}, ${ceremonia.provincia}`}
        mapsUrl={ceremonia.mapsUrl}
        boton={textos.comoLlegar}
      />
      <Bloque
        Icono={Copas}
        nombre={textos.fiesta}
        hora={recepcion.hora}
        lugar={recepcion.lugar}
        direccion={`${recepcion.direccion}, ${recepcion.localidad}`}
        mapsUrl={recepcion.mapsUrl}
        boton={textos.comoLlegar}
      />
      <Separador className="vl-corte" />
    </Seccion>
  )
}
