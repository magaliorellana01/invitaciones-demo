import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// Cuenta regresiva hasta la ceremonia, en una tarjeta bordó con las esquinas recortadas (como la tarjeta de fecha)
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
    <Seccion clase="eb-cuenta" id="eb-cuenta" funciones={funciones}>
      <div className="eb-cuenta__tarjeta">
        <div className="eb-cuenta__cuerpo">
          <h2 className="eb-cuenta__titulo">{llego ? textos.cuentaLlego : textos.faltan}</h2>
          {!llego && (
            <div className="eb-cuenta__numeros" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
              {unidades.map(([nombre, valor]) => (
                <div key={nombre}>
                  {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                  {nombre === 'seg' ? <b key={valor} className="eb-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
                  <span>{nombre}</span>
                </div>
              ))}
            </div>
          )}
          <p className="eb-solo-lector">
            La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
          </p>
        </div>
      </div>
    </Seccion>
  )
}
