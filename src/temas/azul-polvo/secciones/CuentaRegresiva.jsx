import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const { textos, assets } = tema
  const unidades = [
    ['días', dias],
    ['horas', horas],
    ['min', minutos],
    ['seg', segundos],
  ].map(([nombre, valor]) => [nombre, String(valor).padStart(2, '0')])

  return (
    <Seccion clase="az-cuenta" funciones={funciones}>
      {assets.ramito && <img className="az-ramito az-ramo" data-aparece src={assets.ramito} alt="" width="520" height="240" loading="lazy" decoding="async" />}
      <h2 className="az-titulo">{llego ? textos.cuentaLlego : textos.faltan}</h2>
      {!llego && (
        <div className="az-cuenta__numeros" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
          {unidades.map(([nombre, valor]) => (
            <div key={nombre}>
              {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
              {nombre === 'seg' ? <b key={valor} className="az-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
              <span>{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="az-solo-lector">
        La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Seccion>
  )
}
