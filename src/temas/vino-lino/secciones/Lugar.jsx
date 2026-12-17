import { linkCalendario } from '../../../logica/calendario.js'
import { conHorarios } from '../horarios.js'
import { Separador } from '../Adornos.jsx'
import { Copas, Iglesia } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

function Bloque({ Icono, nombre, hora, lugar, direccion, mapsUrl, boton, calendario, botonCalendario }) {
  const mapa = (
    <a className="vl-btn" href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${boton} a ${lugar} (se abre en una pestaña nueva)`}>
      {boton}
    </a>
  )
  return (
    <div className="vl-lugar__bloque">
      <Icono tam={64} className="vl-icono" />
      <h2 className="vl-bloque">{nombre}</h2>
      <p>{hora} hs.</p>
      <p>{lugar}</p>
      <p>{direccion}</p>
      {calendario ? (
        <div className="vl-lugar__botones">
          {mapa}
          <a className="vl-btn" href={calendario} target="_blank" rel="noopener noreferrer" aria-label={`${botonCalendario} ${nombre} en el calendario (se abre en una pestaña nueva)`}>
            {botonCalendario}
          </a>
        </div>
      ) : (
        mapa
      )}
    </div>
  )
}

export default function Lugar({ evento, tema, funciones }) {
  const { ceremonia, recepcion } = conHorarios(evento, tema)
  const { textos } = tema
  const [a, b] = evento.nombres
  const agendar = (nombre, horaInicio, horaFin, lugar) =>
    funciones?.calendario ? linkCalendario({ titulo: `${nombre}: boda de ${a} y ${b}`, fecha: evento.fecha, horaInicio, horaFin, lugar }) : null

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
        calendario={agendar(textos.ceremonia, ceremonia.hora, recepcion.hora, `${ceremonia.lugar}, ${ceremonia.localidad}`)}
        botonCalendario={textos.agendar}
      />
      <Bloque
        Icono={Copas}
        nombre={textos.fiesta}
        hora={recepcion.hora}
        lugar={recepcion.lugar}
        direccion={`${recepcion.direccion}, ${recepcion.localidad}`}
        mapsUrl={recepcion.mapsUrl}
        boton={textos.comoLlegar}
        calendario={agendar(textos.fiesta, recepcion.hora, evento.finFiesta, `${recepcion.lugar}, ${recepcion.direccion}, ${recepcion.localidad}`)}
        botonCalendario={textos.agendar}
      />
      <Separador className="vl-corte" />
    </Seccion>
  )
}
