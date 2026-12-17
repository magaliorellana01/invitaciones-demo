import { useRef } from 'react'
import { fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import { Separador } from '../Adornos.jsx'
import { conHorarios } from '../horarios.js'
import Rasgado from '../Rasgado.jsx'
import Frase from './Frase.jsx'

export default function CuentaRegresiva({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { ceremonia } = conHorarios(evento, tema)
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, ceremonia.hora, evento.huso))
  const { textos } = tema
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['minutos', minutos],
    ['segundos', segundos],
  ]

  return (
    <section className="vl-s vl-cuenta" ref={raiz}>
      {/* los bordes van fuera de data-aparece: la franja nunca se ve recta */}
      <Rasgado tema={tema} color="bordo-curvo" />
      <div className="vl-cuenta__franja">
        <div data-aparece>
          <h2 className="vl-cuenta__titulo">{llego ? textos.cuentaLlego : textos.faltan}</h2>
          {!llego && (
            <div className="vl-cuenta__unidades" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
              {unidades.map(([nombre, valor]) => (
                <div key={nombre}>
                  <b>{String(valor).padStart(2, '0')}</b>
                  <span>{nombre}</span>
                </div>
              ))}
            </div>
          )}
          <Separador />
          <p className="vl-solo-lector">
            La boda es el {fechaLarga(evento.fecha)} a las {ceremonia.hora} h.
          </p>
        </div>
      </div>
      <Rasgado tema={tema} color="bordo-curvo" invertido />
      <div className="vl-bienvenida" data-aparece>
        <Frase tema={tema} />
      </div>
    </section>
  )
}
