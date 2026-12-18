import { fechaDiaMes } from '../../../logica/fechas.js'
import { LineaVertical } from '../Adornos.jsx'
import Cabecera from '../Cabecera.jsx'

export default function Bienvenida({ evento, tema }) {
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
        <Cabecera evento={evento} tema={tema} titulo="h1" className="ed-tapa" />
      </header>

      <section className="ed-s ed-bienvenida">
        <h2 className="ed-bienvenida__saludo">{textos.bienvenida}</h2>
        <p>{textos.bienvenidaTexto}</p>
        <LineaVertical alto={48} className="ed-bienvenida__linea" />
        <p className="ed-bienvenida__limite">
          {textos.confirmaAntes} <b>{dia}</b> de <b>{mes}</b>
        </p>
        <p>{textos.porSeparado}</p>
        <a className="ed-enlace" href="#ed-confirmacion" onClick={irAConfirmacion}>
          {textos.irConfirmacion}
        </a>
      </section>

      {assets.manos && <img className="ed-manos" src={assets.manos} alt="Una mano le ofrece un anillo a la otra" decoding="async" />}
    </>
  )
}
