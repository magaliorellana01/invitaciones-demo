import { useMesa } from '../../../comun/useMesa.js'
import { OvaloEncaje, Separador } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'
import './pro.css'

export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos, assets } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="vl-mesa" funciones={funciones}>
      <Separador className="vl-corte" />
      <h2 className="vl-titulo-script">{textos.mesa}</h2>
      <p>{textos.mesaTexto}</p>
      <form className="vl-campo" onSubmit={(e) => e.preventDefault()}>
        <label className="vl-solo-lector" htmlFor="vl-mesa-nombre">
          Tu nombre
        </label>
        <input id="vl-mesa-nombre" className="vl-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="vl-mesa-resultado" />
      </form>
      <div id="vl-mesa-resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            <div className="vl-mesa__marco">
              <OvaloEncaje ancho={250} alto={200} ondas={40} className="vl-mesa__ovalo">
                {numero ? (
                  <p>
                    <span>Mesa</span> <b>{numero}</b>
                  </p>
                ) : (
                  <p>
                    <b className="vl-mesa__nombre">{mesa}</b>
                  </p>
                )}
              </OvaloEncaje>
              {assets['flores-ramo'] && <img className="vl-flores vl-mesa__flores" src={assets['flores-ramo']} alt="" loading="lazy" decoding="async" />}
            </div>
            {ubicacion && <p className="vl-mesa__ubicacion">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p>Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p>No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
