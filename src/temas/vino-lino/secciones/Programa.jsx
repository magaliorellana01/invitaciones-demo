import { Separador } from '../Adornos.jsx'
import { Cena, Copas, Iglesia, Luna, Torta } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'
import './pro.css'

const ICONOS = { iglesia: Iglesia, cena: Cena, copas: Copas, torta: Torta, luna: Luna }

export default function Programa({ evento, tema, funciones }) {
  // ceremonia y fiesta usan el horario del tema; el resto, el del programa del evento o el de tema.js
  const momentos = tema.momentos
    .map((m) => ({ ...m, hora: tema.horarios[m.de] ?? evento.programa?.find((p) => p.texto === m.delEvento)?.hora ?? m.hora }))
    .filter((m) => m.hora)

  return (
    <Seccion clase="vl-programa" funciones={funciones}>
      <h2 className="vl-subtitulo">{tema.textos.programa}</h2>
      <ol className="vl-programa__lista">
        {momentos.map(({ nombre, hora, icono }, i) => {
          const Icono = ICONOS[icono]
          return (
            <li key={nombre} style={{ gridRow: `${i + 1} / span 2`, '--vl-turno': i }}>
              <Icono tam={52} className="vl-icono" />
              <h3 className="vl-programa__nombre">{nombre}</h3>
              <p>{hora} hs.</p>
            </li>
          )
        })}
      </ol>
      <Separador className="vl-corte" />
    </Seccion>
  )
}
