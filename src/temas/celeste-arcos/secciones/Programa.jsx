import Seccion from './Seccion.jsx'

// Programa del día: panel celeste festoneado arriba y abajo, con una línea de tiempo central y los horarios
// alternando izquierda y derecha (hora grande y actividad chica debajo)
export default function Programa({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Seccion clase="ca-programa" funciones={funciones}>
      <div className="ca-programa__fondo" aria-hidden="true" />
      <div className="ca-programa__cuerpo">
        <h2 className="ca-caligrafia">{textos.programa}</h2>
        <ol className="ca-it" data-aparece>
          {(evento.programa ?? []).map(({ hora, texto }, i) => (
            <li key={texto} className={i % 2 === 0 ? 'ca-it__izq' : 'ca-it__der'} data-aparece style={{ '--ca-turno': i }}>
              <p className="ca-it__texto">
                <time className="ca-it__hora">{hora}</time>
                <span className="ca-it__actividad">{texto}</span>
              </p>
              <span className="ca-it__punto" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </Seccion>
  )
}
