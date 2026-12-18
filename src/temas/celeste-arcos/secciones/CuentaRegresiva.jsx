import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Panel from './Panel.jsx'

// Cuenta regresiva hasta la ceremonia, en un panel celeste claro con arco arriba
export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const { textos } = tema
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['min', minutos],
    ['seg', segundos],
  ].map(([nombre, valor]) => [nombre, String(valor).padStart(2, '0')])

  return (
    <Panel clase="ca-panel--claro ca-cuenta" funciones={funciones}>
      <h2 className="ca-caligrafia ca-caligrafia--titulo">{llego ? textos.cuentaLlego : textos.faltan}</h2>
      {!llego && (
        <div className="ca-cuenta__numeros" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
          {unidades.map(([nombre, valor]) => (
            <div key={nombre}>
              {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
              {nombre === 'seg' ? <b key={valor} className="ca-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
              <span>{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="ca-solo-lector">
        La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Panel>
  )
}
