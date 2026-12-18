import { fechaDiaMes } from '../../../logica/fechas.js'
import { LineaVertical } from '../Adornos.jsx'
import Cabecera from '../Cabecera.jsx'
import Seccion from './Seccion.jsx'

export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [dia, mes] = fechaDiaMes(evento.fechaLimiteConfirmacion).split(' de ')

  // sin cambiar la dirección de la página: baja y deja el foco en el título de Confirmación
  const irAConfirmacion = (e) => {
    e.preventDefault()
    const destino = document.getElementById('ed-confirmacion')
    if (!destino) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    destino.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' })
    destino.querySelector('h2')?.focus({ preventScroll: true })
  }

  return (
    <>
      {/* lo que aparece detrás de la portada */}
      <header>
        <Cabecera evento={evento} tema={tema} titulo="h1" letras={funciones?.portadaAnimada} className="ed-tapa" />
      </header>

      <Seccion clase="ed-bienvenida" funciones={funciones}>
        <h2 className="ed-bienvenida__saludo">{textos.bienvenida}</h2>
        <p>{textos.bienvenidaTexto}</p>
        <div data-aparece>
          <LineaVertical alto={48} className="ed-bienvenida__linea ed-dibuja ed-dibuja--vertical" />
        </div>
        <p className="ed-bienvenida__limite">
          {textos.confirmaAntes} <b>{dia}</b> de <b>{mes}</b>
        </p>
        <p>{textos.porSeparado}</p>
        <a className="ed-enlace" href="#ed-confirmacion" onClick={irAConfirmacion}>
          {textos.irConfirmacion}
        </a>
      </Seccion>

      {assets.manos && (
        <Seccion clase="ed-franja" funciones={funciones}>
          <div data-aparece>
            <span className="ed-enfoca">
              <img className="ed-manos" src={assets.manos} alt="Una mano le ofrece un anillo a la otra" decoding="async" />
            </span>
          </div>
        </Seccion>
      )}
    </>
  )
}
