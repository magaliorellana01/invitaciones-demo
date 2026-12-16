import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useRef } from 'react'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './CuentaRegresiva.css'

const dos = (n) => String(n).padStart(2, '0')

export default function CuentaRegresiva({ evento, tema, funciones }) {
  const d = DECORACIONES.cuentaRegresiva
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(
    instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso),
  )
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['min', minutos],
    ['seg', segundos],
  ]

  return (
    <section className="lo-s lo-cuenta" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-cuenta__titulo">
          <span className="lo-cuenta__pre">Para nuestra boda</span>
          <span className="lo-titulo lo-cuenta__faltan">{llego ? '¡Llegó el día!' : 'faltan'}</span>
        </h2>
      </div>

      {!llego && (
        <div data-aparece>
          <div className="lo-cuenta__tarjetas" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
            {unidades.map(([nombre, valor]) => (
              <div key={nombre} className="lo-cuenta__tarjeta">
                <b>{dos(valor)}</b>
                <span>{nombre}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="lo-solo-lector">
        La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora} h.
      </p>

      <Ramita corta className="lo-cuenta__ramita" />
      <Decoracion src={tema.assets['perla-2']} d={d.perlaGrande} />
      <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
    </section>
  )
}
