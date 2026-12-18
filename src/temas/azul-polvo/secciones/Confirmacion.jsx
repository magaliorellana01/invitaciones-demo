import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { Whatsapp } from '../Adornos.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Confirmación (por WhatsApp, o con el formulario en Pro), aviso, agradecimiento y pie
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <>
      <Seccion clase="az-confirmacion" id="az-confirmacion" funciones={funciones}>
        <Whatsapp className="az-icono" />
        <h2 className="az-titulo">{textos.confirmacion}</h2>
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <>
            <p className="az-chico">{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
            <div className="az-confirmacion__botones">
              <a className="az-boton" href={confirmar} {...externo}>
                {textos.confirmar}
              </a>
              <a className="az-boton" href={rechazar} {...externo}>
                {textos.noPodemos}
              </a>
            </div>
          </>
        )}
      </Seccion>

      <Seccion clase="az-cierre" funciones={funciones}>
        <p className="az-chico">{evento.aviso ?? textos.aviso}</p>
        <p className="az-chico az-cierre__esperamos">{textos.esperamos}</p>
        <p className="az-cierre__gracias">{textos.gracias}</p>
      </Seccion>

      <Seccion como="footer" base="" clase="az-pie" funciones={funciones}>
        {assets.ramoPie && <img className="az-pie__ramo az-ramo" data-aparece src={assets.ramoPie} alt="" width="1100" height="360" loading="lazy" decoding="async" />}
        <p className="az-pie__marca">{textos.pie}</p>
      </Seccion>
    </>
  )
}
