import { useRef } from 'react'
import { fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import { Corazon } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './CuentaRegresiva.css'

export default function CuentaRegresiva({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['minutos', minutos],
    ['segundos', segundos],
  ]

  // las tiras van fuera de data-aparece: la franja nunca se ve con el borde recto
  return (
    <section className="at-s at-cuenta" ref={raiz}>
      <Rasgado tema={tema} n={2} lado="arriba" />
      <div data-aparece>
        {llego ? <Titulo>{tema.textos.cuentaLlego}</Titulo> : <Titulo sub={tema.textos.cuentaSub}>{tema.textos.cuenta}</Titulo>}
        {!llego && (
          <>
            <div className="at-cuenta__unidades" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
              {unidades.map(([nombre, valor]) => (
                <div key={nombre}>
                  <b>{String(valor).padStart(2, '0')}</b>
                  <span>{nombre}</span>
                </div>
              ))}
            </div>
            <Corazon />
            <p className="at-cuenta__cierre">{tema.textos.cuentaCierre}</p>
          </>
        )}
        <p className="at-solo-lector">
          La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora} h.
        </p>
      </div>
      <Rasgado tema={tema} n={3} lado="abajo" />
    </section>
  )
}
