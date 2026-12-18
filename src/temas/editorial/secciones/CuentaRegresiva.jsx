import { RamitasPar } from '../Adornos.jsx'
import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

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
    <Seccion clase="ed-cuenta" funciones={funciones}>
      <div data-aparece>
        <span className="ed-raya ed-dibuja" aria-hidden="true" />
        <RamitasPar className="ed-cuenta__ramitas" />
        <h2 className="ed-titulo">{llego ? textos.cuentaLlego : textos.faltan}</h2>
        {!llego && (
          <div className="ed-cuenta__numeros" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
            {unidades.map(([nombre, valor]) => (
              <div key={nombre}>
                {nombre === 'seg' ? (
                  // la key lo vuelve a montar en cada cambio: entra desvanecido
                  <b key={valor} className="ed-cuenta__segundos">
                    {valor.slice(0, -1)}
                    <em>{valor.slice(-1)}</em>
                  </b>
                ) : (
                  <b>{valor}</b>
                )}
                <span>{nombre}</span>
              </div>
            ))}
          </div>
        )}
        <span className="ed-raya ed-dibuja" aria-hidden="true" />
        <p className="ed-solo-lector">
          La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
        </p>
      </div>
    </Seccion>
  )
}
