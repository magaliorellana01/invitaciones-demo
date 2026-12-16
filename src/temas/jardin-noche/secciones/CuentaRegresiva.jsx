import { useRef } from 'react'
import { fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './CuentaRegresiva.css'

const dos = (n) => String(n).padStart(2, '0')

export default function CuentaRegresiva({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['min', minutos],
    ['seg', segundos],
  ]

  return (
    <section className="jn-s jn-cuenta" ref={raiz}>
      <div data-aparece>
          <Titulo>{llego ? '¡Llegó el día!' : 'Faltan'}</Titulo>
          {!llego && (
            <div className="jn-cuenta__unidades" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
              {unidades.map(([nombre, valor]) => (
                <div key={nombre}>
                  <b>{dos(valor)}</b>
                  <span>{nombre}</span>
                </div>
              ))}
            </div>
          )}
          <p className="jn-solo-lector">
            La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora} h.
          </p>
      </div>
    </section>
  )
}
