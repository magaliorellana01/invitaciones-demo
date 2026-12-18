import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Buscador de mesa (Pro): con ?i=CODIGO ya aparece la del invitado
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="az-mesa" funciones={funciones}>
      <div data-aparece>
        <IconoMesa className={`az-icono${funciones?.iconosAnimados ? ' az-traza' : ''}`} />
      </div>
      <h2 className="az-titulo">{textos.mesa}</h2>
      <p className="az-chico az-mesa__texto">{textos.mesaTexto}</p>
      <form className="az-campo" onSubmit={(e) => e.preventDefault()}>
        <label className="az-solo-lector" htmlFor="az-mesa-nombre">
          Tu nombre
        </label>
        <input id="az-mesa-nombre" className="az-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="az-mesa-resultado" />
      </form>
      <div id="az-mesa-resultado" className="az-mesa__resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            {numero ? (
              <p className="az-mesa__circulo" key={mesa}>
                <span className="az-chico">Mesa</span>
                <b className="az-mesa__num">{numero}</b>
              </p>
            ) : (
              <p className="az-mesa__nombre">{mesa}</p>
            )}
            {ubicacion && <p className="az-chico">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p className="az-chico">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="az-chico">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
