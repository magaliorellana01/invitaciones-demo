import Adorno from './Adorno.jsx'
import { iconoDe } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Nuestro día": línea de tiempo vertical fina en el centro; a la izquierda el ícono de la actividad, a la derecha la hora y la actividad
export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Seccion clase="eb-programa" id="eb-programa" funciones={funciones}>
      <h2 className="eb-titulo">{textos.programa}</h2>
      <ol className="eb-it" data-aparece>
        {(evento.programa ?? []).map(({ hora, texto }, i) => {
          const Icono = iconoDe(texto)
          return (
            <li key={texto} data-aparece style={{ '--eb-turno': i }}>
              <Icono className="eb-it__icono" />
              <span className="eb-it__punto" aria-hidden="true" />
              <p className="eb-it__texto">
                <time className="eb-it__hora">{hora}</time>
                <span className="eb-it__actividad">{texto}</span>
              </p>
            </li>
          )
        })}
      </ol>
      <Adorno recorte="disco" assets={assets} clase="eb-adorno--disco" />
    </Seccion>
  )
}
