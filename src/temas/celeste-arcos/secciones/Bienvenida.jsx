import Cabecera from '../Cabecera.jsx'
import Panel from './Panel.jsx'
import Pases from './Pases.jsx'

const DIAS = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do']

// Calendario del mes del evento (la semana empieza el lunes) con el día marcado en un círculo
function Calendario({ fecha, trazo }) {
  const [anio, mes, dia] = fecha.split('-').map(Number)
  const primero = (new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay() + 6) % 7 // 0 = lunes
  const total = new Date(Date.UTC(anio, mes, 0)).getUTCDate()
  const nombreMes = new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(anio, mes - 1, 1)))
  const celdas = [...Array(primero).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]

  return (
    <div className="ca-cal" role="group" aria-label={`Calendario de ${nombreMes} de ${anio}, día ${dia} marcado`}>
      <p className="ca-cal__cabecera" aria-hidden="true">
        <span className="ca-cal__mes">{nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1)}</span>
        <span className="ca-cal__anio">{anio}</span>
      </p>
      <ol className="ca-cal__dias" aria-hidden="true">
        {DIAS.map((d) => (
          <li key={d} className="ca-cal__semana">
            {d}
          </li>
        ))}
        {celdas.map((n, i) => (
          <li key={i} className={n === dia ? `ca-cal__dia ca-cal__dia--marcado${trazo ? ' ca-cal__dia--trazo' : ''}` : 'ca-cal__dia'}>
            {n}
            {n === dia && trazo && (
              <svg className="ca-cal__trazo" data-aparece viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                <circle cx="50" cy="50" r="48.500" pathLength="1" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

// Tapa (lo que aparece detrás de la portada), panel celeste con arco con el saludo y el calendario, y las manos
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <>
      <header className="ca-tapa">
        <h1 className="ca-solo-lector">{`${evento.nombres[0]} y ${evento.nombres[1]}`}</h1>
        <Cabecera evento={evento} tema={tema} />
      </header>

      <Panel
        clase="ca-bienvenida"
        funciones={funciones}
        pie={assets.manos && <img className="ca-manos" data-aparece src={assets.manos} alt="" width="1000" height="253" loading="lazy" decoding="async" />}
      >
        <h2 className="ca-caligrafia">{textos.saludo}</h2>
        <p className="ca-bienvenida__texto">{evento.fraseBienvenida ?? textos.invitacion}</p>
        <Calendario fecha={evento.fecha} trazo={Boolean(funciones?.animaciones)} />
      </Panel>

      {funciones?.invitadoPersonal && <Pases evento={evento} tema={tema} funciones={funciones} />}
    </>
  )
}
