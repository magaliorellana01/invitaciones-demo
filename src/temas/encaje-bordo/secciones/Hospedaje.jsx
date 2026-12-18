import { IconoValija } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// Hospedaje (Pro): bloque bordó a todo el ancho con damasco sutil y las opciones cercanas, cada una con su mapa
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Seccion clase="eb-hospedaje" id="eb-hospedaje" funciones={funciones}>
      <IconoAnimado icono={IconoValija} funciones={funciones} claro />
      <h2 className="eb-hospedaje__titulo">{textos.hospedaje}</h2>
      <p className="eb-hospedaje__intro">{textos.hospedajeTexto}</p>
      <ul className="eb-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre} data-aparece>
            <h3 className="eb-hospedaje__nombre">{h.nombre}</h3>
            {h.distancia && <p className="eb-hospedaje__distancia">{h.distancia}</p>}
            <p className="eb-hospedaje__nota">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="eb-boton eb-boton--claro" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
