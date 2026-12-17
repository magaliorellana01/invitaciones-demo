import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { MarcoTicket, Separador } from '../Adornos.jsx'
import { Invitaciones, Sobre } from '../Iconos.jsx'
import Rasgado from '../Rasgado.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <>
      <Seccion clase={`vl-confirmacion${funciones?.formulario ? ' vl-confirmacion--formulario' : ''}`} funciones={funciones}>
        <Separador className="vl-corte" />
        <div className="vl-confirmacion__caja">
          <div className="vl-confirmacion__fondo">
            <MarcoTicket>
              <h2 className="vl-confirmacion__titulo">{textos.confirmacion}</h2>
              {funciones?.formulario ? (
                <FormularioRsvp evento={evento} tema={tema} />
              ) : (
                <>
                  <div className="vl-confirmacion__iconos" aria-hidden="true">
                    <Sobre tam={54} />
                    <svg width="28" height="12" viewBox="0 0 28 12" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M1 6h25M21 1l5 5-5 5" />
                    </svg>
                    <Invitaciones tam={54} />
                  </div>
                  <p>{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
                  <div className="vl-confirmacion__botones">
                    <a className="vl-btn vl-btn--claro" href={confirmar} {...externo}>
                      {textos.confirmar}
                    </a>
                    <a className="vl-btn vl-btn--claro" href={rechazar} {...externo}>
                      {textos.noPodemos}
                    </a>
                  </div>
                </>
              )}
            </MarcoTicket>
          </div>
          {assets['flores-ramo'] && <img className="vl-flores vl-confirmacion__flores" src={assets['flores-ramo']} alt="" loading="lazy" decoding="async" />}
        </div>
        <Separador className="vl-corte" />
      </Seccion>

      <footer className="vl-pie">
        <div className="vl-pie__foto">
          <img className="vl-pie__imagen" src={assets.manos} alt="La pareja caminando de la mano por un sendero" loading="lazy" decoding="async" />
          <Rasgado tema={tema} invertido className="vl-rasgado--arriba" />
          <Rasgado tema={tema} className="vl-rasgado--abajo" />
          {assets['flores-ramo'] && <img className="vl-flores vl-pie__flores" src={assets['flores-ramo']} alt="" loading="lazy" decoding="async" />}
        </div>
        <div className="vl-pie__texto">
          <p className="vl-pie__marca">{textos.pie}</p>
          <p className="vl-pie__nombres">
            {a} &amp; {b}
          </p>
        </div>
      </footer>
    </>
  )
}
