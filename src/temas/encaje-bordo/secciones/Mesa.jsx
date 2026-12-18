import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// Buscador de mesa (Pro): con ?i=CODIGO ya aparece la del invitado. El número va dentro de la tarjeta ornamental chica.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos, assets } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="eb-mesa" id="eb-mesa" funciones={funciones}>
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="eb-titulo">{textos.mesa}</h2>
      <p className="eb-mesa__texto">{textos.mesaTexto}</p>
      <form className="eb-campo eb-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="eb-solo-lector" htmlFor="eb-mesa-nombre">
          Tu nombre
        </label>
        <input id="eb-mesa-nombre" className="eb-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="eb-mesa-resultado" />
      </form>
      <div id="eb-mesa-resultado" className="eb-mesa__resultado" aria-live="polite">
        {estado === 'mesa' && (
          <>
            {numero ? (
              <div className="eb-mesa__tarjeta" key={mesa}>
                {assets.tarjetaOrnamentalSombra && <img className="eb-lugar__sombra" src={assets.tarjetaOrnamentalSombra} alt="" aria-hidden="true" width="840" height="1199" />}
                {assets.tarjetaOrnamental && <img className="eb-lugar__fondo" src={assets.tarjetaOrnamental} alt="" aria-hidden="true" width="760" height="1119" />}
                <p className="eb-mesa__circulo">
                  <span>Mesa</span>
                  <b className="eb-mesa__num">{numero}</b>
                </p>
              </div>
            ) : (
              <p className="eb-mesa__nombre">{mesa}</p>
            )}
            {ubicacion && <p className="eb-mesa__ubicacion">{ubicacion}</p>}
          </>
        )}
        {estado === 'sin-asignar' && <p className="eb-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="eb-mesa__aviso">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
