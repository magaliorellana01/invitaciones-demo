import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'

import FormularioRsvp from './FormularioRsvp.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Cierre en marco festoneado celeste con el interior blanco: texto, fecha y los dos botones de WhatsApp; y el pie
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)
  const fecha = evento.fecha.split('-').reverse().join('.')

  return (
    <>
      <section className="ca-cierre">
        <div className="ca-cierre__marco">
          <div className="ca-cierre__interior">
            <p className="ca-cierre__texto">{textos.cierre}</p>
            <p className="ca-cierre__fecha">{fecha}</p>
            <p className="ca-cierre__texto">{textos.teEsperamos}</p>
            {funciones?.formulario ? (
              <FormularioRsvp evento={evento} tema={tema} />
            ) : (
              <>
                <p className="ca-cierre__aviso">{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
                <div className="ca-cierre__botones">
                  <a className="ca-boton" href={confirmar} {...externo}>
                    {textos.confirmar}
                  </a>
                  <a className="ca-boton ca-boton--borde" href={rechazar} {...externo}>
                    {textos.noPodemos}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      <footer className="ca-pie">
        <p>{textos.pie}</p>
      </footer>
    </>
  )
}
