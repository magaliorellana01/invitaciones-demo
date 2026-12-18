import { MarcoAbierto } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

export default function Programa({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Seccion clase="ed-programa" funciones={funciones}>
      <div data-aparece>
        <MarcoAbierto>
          <h2 className="ed-titulo">{textos.programa}</h2>
          <ol className="ed-programa__lista">
            {(evento.programa ?? []).map(({ hora, texto }) => (
              <li key={texto} data-aparece>
                <span className="ed-programa__linea ed-dibuja ed-dibuja--vertical" aria-hidden="true" />
                <h3 className="ed-programa__momento">
                  <time>{hora}</time> - {texto}
                </h3>
                {textos.programaDetalles[texto] && <p>{textos.programaDetalles[texto]}</p>}
              </li>
            ))}
          </ol>
        </MarcoAbierto>
      </div>
    </Seccion>
  )
}
