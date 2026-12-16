import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

export default function CuentaRegresiva({ evento, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['min', minutos],
    ['seg', segundos],
  ]

  return (
    <Seccion clase="at-cuenta at-alterna" funciones={funciones}>
      <Titulo>{llego ? '¡Llegó el día!' : 'Faltan'}</Titulo>
      {!llego && (
        <div className="at-cuenta__unidades" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
          {unidades.map(([nombre, valor]) => (
            <div key={nombre}>
              <b>{String(valor).padStart(2, '0')}</b>
              <span>{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="at-solo-lector">
        La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora} h.
      </p>
    </Seccion>
  )
}
