import { useMemo } from 'react'
import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Círculo festoneado: una corona de arcos pequeños alrededor de un círculo (se dibuja una sola vez)
function ruta(lados = 18, radio = 56, arco = 9) {
  const punto = (i) => {
    const t = (i / lados) * Math.PI * 2 - Math.PI / 2
    return [(60 + radio * Math.cos(t)).toFixed(2), (60 + radio * Math.sin(t)).toFixed(2)]
  }
  const [x0, y0] = punto(0)
  let d = `M${x0} ${y0}`
  for (let i = 1; i <= lados; i++) {
    const [x, y] = punto(i % lados)
    d += `A${arco} ${arco} 0 0 1 ${x} ${y}`
  }
  return `${d}z`
}

// Buscador de mesa (Pro): con ?i=CODIGO ya aparece la del invitado
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  const festoneado = useMemo(() => ruta(), [])
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="ca-mesa" funciones={funciones}>
      <div data-aparece>
        <IconoMesa className={`ca-icono${funciones?.iconosAnimados ? ' ca-traza' : ''}`} />
      </div>
      <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.mesa}</h2>
      <p className="ca-chico ca-mesa__texto">{textos.mesaTexto}</p>
      <form className="ca-campo ca-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="ca-solo-lector" htmlFor="ca-mesa-nombre">
          Tu nombre
        </label>
        <input id="ca-mesa-nombre" className="ca-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="ca-mesa-resultado" />
      </form>
      <div id="ca-mesa-resultado" className="ca-mesa__resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            {numero ? (
              <p className="ca-mesa__circulo" key={mesa}>
                <svg viewBox="-6 -6 132 132" aria-hidden="true" focusable="false">
                  <path d={festoneado} />
                </svg>
                <span className="ca-chico">Mesa</span>
                <b className="ca-mesa__num">{numero}</b>
              </p>
            ) : (
              <p className="ca-mesa__nombre">{mesa}</p>
            )}
            {ubicacion && <p className="ca-chico">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p className="ca-chico">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="ca-chico">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
