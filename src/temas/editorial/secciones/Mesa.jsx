import { useMesa } from '../../../comun/useMesa.js'
import { MarcoAbierto, Ramita, RamitasPar } from '../Adornos.jsx'
import { Copas } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="ed-mesa" funciones={funciones}>
      <div data-aparece>
        <RamitasPar className="ed-mesa__ramitas">
          <Copas className="ed-icono" />
        </RamitasPar>
      </div>
      <h2 className="ed-titulo">{textos.mesa}</h2>
      <p>{textos.mesaTexto}</p>
      <form className="ed-campo" onSubmit={(e) => e.preventDefault()}>
        <label className="ed-solo-lector" htmlFor="ed-mesa-nombre">
          Tu nombre
        </label>
        <input id="ed-mesa-nombre" className="ed-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="ed-mesa-resultado" />
      </form>
      <div id="ed-mesa-resultado" aria-live="polite">
        {estado === 'mesa' && (
          <MarcoAbierto className="ed-mesa__marco">
            {numero ? (
              <>
                <p className="ed-mesa__circulo">
                  <span className="ed-rotulo">Mesa</span> <b>{numero}</b>
                </p>
                <Ramita className="ed-ramita ed-mesa__ramita" />
              </>
            ) : (
              <p>
                <b className="ed-mesa__nombre">{mesa}</b>
              </p>
            )}
            {ubicacion && <p>{ubicacion}</p>}
          </MarcoAbierto>
        )}
        {estado === 'sin-asignar' && <p className="ed-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="ed-mesa__aviso">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
