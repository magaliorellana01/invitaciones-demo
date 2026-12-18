import { linkCalendario } from '../../../logica/calendario.js'
import { DivisorAnillos, MarcoAbierto, RamitaEsquina } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento
  const [a, b] = evento.nombres
  const adornos = !funciones?.portadaAnimada
  const agendar = (nombre, horaInicio, horaFin, lugar) =>
    funciones?.calendario ? linkCalendario({ titulo: `${nombre}: boda de ${a} y ${b}`, fecha: evento.fecha, horaInicio, horaFin, lugar }) : null
  const agendaFiesta = agendar(textos.fiesta, recepcion.hora, evento.finFiesta, `${recepcion.lugar}, ${recepcion.direccion}, ${recepcion.localidad}`)
  const agendaCeremonia = agendar(textos.ceremonia, ceremonia.hora, recepcion.hora, `${ceremonia.lugar}, ${ceremonia.localidad}`)

  return (
    <Seccion clase="ed-lugar" funciones={funciones}>
      {adornos && <DivisorAnillos className="ed-divisor" />}
      <h2 className="ed-titulo">{textos.lugar}</h2>
      <p>{recepcion.localidad}</p>
      <p className="ed-lugar__nombre">{recepcion.lugar}</p>
      <p>a las {recepcion.hora}</p>

      <div data-aparece>
        <MarcoAbierto className="ed-lugar__marco">
          {assets.lugar && (
            <span className="ed-lugar__circulo">
              <img className="ed-lugar__foto" src={assets.lugar} alt="La carpa de la fiesta iluminada entre los árboles" loading="lazy" decoding="async" />
            </span>
          )}
          <a className="ed-pildora" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.comoLlegar}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
            {textos.comoLlegar}
          </a>
          {agendaFiesta && (
            <a className="ed-pildora ed-pildora--borde" href={agendaFiesta} {...externo} aria-label={`${textos.agendar}: ${textos.fiesta} (se abre en una pestaña nueva)`}>
              {textos.agendar}
            </a>
          )}
          {adornos && <RamitaEsquina className="ed-ramita-esquina" />}
        </MarcoAbierto>
      </div>

      <p className="ed-lugar__ceremonia">
        {textos.ceremonia} a las {ceremonia.hora} en {ceremonia.lugar}, {ceremonia.localidad}.
      </p>
      <a className="ed-enlace" href={ceremonia.mapsUrl} {...externo} aria-label={`${textos.mapaCeremonia}: ${ceremonia.lugar} (se abre en una pestaña nueva)`}>
        {textos.mapaCeremonia}
      </a>
      {agendaCeremonia && (
        <a className="ed-enlace ed-lugar__agendar" href={agendaCeremonia} {...externo} aria-label={`${textos.agendar}: ${textos.ceremonia} (se abre en una pestaña nueva)`}>
          {textos.agendar}
        </a>
      )}
    </Seccion>
  )
}
