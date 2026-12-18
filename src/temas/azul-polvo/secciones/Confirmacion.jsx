import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { Whatsapp } from '../Adornos.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Confirmación por WhatsApp, aviso, agradecimiento y pie. (El formulario de Pro todavía no está diseñado en este tema.)
export default function Confirmacion({ evento, tema }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <>
      <section className="az-s az-confirmacion" id="az-confirmacion">
        <Whatsapp className="az-icono" />
        <h2 className="az-titulo">{textos.confirmacion}</h2>
        <p className="az-chico">{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
        <div className="az-confirmacion__botones">
          <a className="az-boton" href={confirmar} {...externo}>
            {textos.confirmar}
          </a>
          <a className="az-boton" href={rechazar} {...externo}>
            {textos.noPodemos}
          </a>
        </div>
      </section>

      <section className="az-s az-cierre">
        <p className="az-chico">{evento.aviso ?? textos.aviso}</p>
        <p className="az-chico az-cierre__esperamos">{textos.esperamos}</p>
        <p className="az-cierre__gracias">{textos.gracias}</p>
      </section>

      <footer className="az-pie">
        {assets.ramoPie && <img className="az-pie__ramo" src={assets.ramoPie} alt="" width="1100" height="360" loading="lazy" decoding="async" />}
        <p className="az-pie__marca">{textos.pie}</p>
      </footer>
    </>
  )
}
