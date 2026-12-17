import { useMesa } from '../../../comun/useMesa.js'
import Titulo from '../Titulo.jsx'
import Franja from './Franja.jsx'
import './Mesa.css'

export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Franja clase="at-mesa" tema={tema} funciones={funciones}>
      <Titulo>{textos.mesa}</Titulo>
      <p className="at-p">{textos.mesaTexto}</p>
      <form className="at-campo" onSubmit={(e) => e.preventDefault()}>
        <label className="at-solo-lector" htmlFor="at-mesa-nombre">
          Tu nombre
        </label>
        <input id="at-mesa-nombre" className="at-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="at-mesa-resultado" />
      </form>
      <div id="at-mesa-resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            <p className="at-mesa__ovalo">
              {numero ? (
                <>
                  <span>Mesa</span> <b>{numero}</b>
                </>
              ) : (
                <b className="at-mesa__nombre">{mesa}</b>
              )}
            </p>
            {ubicacion && <p className="at-mano">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p className="at-p">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="at-p">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Franja>
  )
}
