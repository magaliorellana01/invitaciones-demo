import { MarcoAbierto, RamitaEsquina } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

export default function Programa({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Seccion clase="ed-programa" funciones={funciones}>
      <div data-aparece>
        <MarcoAbierto>
          <h2 className="ed-titulo">{textos.programa}</h2>
          <ol className="ed-programa__lista">
            {(evento.programa ?? []).map(({ hora, texto }, i) => (
              <li key={texto} data-aparece style={funciones?.iconosAnimados ? { '--ed-turno': i } : undefined}>
                <span className="ed-programa__linea ed-dibuja ed-dibuja--vertical" aria-hidden="true" />
                {funciones?.iconosAnimados && <span className="ed-programa__punto" aria-hidden="true" />}
                <h3 className="ed-programa__momento">
                  <time>{hora}</time> - {texto}
                </h3>
                {textos.programaDetalles[texto] && <p>{textos.programaDetalles[texto]}</p>}
              </li>
            ))}
          </ol>
          <RamitaEsquina className="ed-ramita-esquina" />
        </MarcoAbierto>
      </div>
    </Seccion>
  )
}
