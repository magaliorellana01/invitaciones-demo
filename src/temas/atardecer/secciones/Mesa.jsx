import { useMesa } from '../../../comun/useMesa.js'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

export default function Mesa({ evento, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)

  return (
    <Seccion clase="at-mesa at-alterna" funciones={funciones}>
      <Titulo>Tu mesa</Titulo>
      <p className="at-p">Escribí tu nombre y te decimos dónde te sentás.</p>
      <form className="at-campo" onSubmit={(e) => e.preventDefault()}>
        <label className="at-solo-lector" htmlFor="at-mesa-nombre">
          Tu nombre
        </label>
        <input id="at-mesa-nombre" className="at-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="at-mesa-resultado" />
      </form>
      <div id="at-mesa-resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            <p className="at-destacado">{mesa}</p>
            {ubicacion && <p className="at-p">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p className="at-p">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="at-p">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
