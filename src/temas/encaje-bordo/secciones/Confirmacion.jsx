import Adorno from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'
import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Confirmación: el sobre RSVP, el aviso con la fecha límite y los dos botones de WhatsApp; y el pie con el corazón de encaje.
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <>
      <Seccion clase="eb-confirmacion" id="eb-confirmacion" funciones={funciones}>
        <h2 className="eb-solo-lector">{textos.confirmacion}</h2>
        <div className="eb-confirmacion__adornos">
          <Adorno recorte="sobreRsvp" assets={assets} clase="eb-adorno--sobre" />
        </div>
        {funciones?.formulario ? (
          <div className="eb-tarjeta-claro eb-confirmacion__form" data-aparece>
            <FormularioRsvp evento={evento} tema={tema} />
          </div>
        ) : (
          <>
            <p className="eb-confirmacion__aviso">{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
            <div className="eb-botones">
              <a className="eb-boton eb-boton--lleno" href={confirmar} {...externo}>
                {textos.confirmar}
              </a>
              <a className="eb-boton" href={rechazar} {...externo}>
                {textos.noPodemos}
              </a>
            </div>
          </>
        )}
      </Seccion>
      <Seccion como="footer" base="eb-pie" funciones={funciones}>
        <Adorno recorte="corazonEncaje" assets={assets} clase="eb-adorno--corazon" />
        <p>{textos.pie}</p>
      </Seccion>
    </>
  )
}
