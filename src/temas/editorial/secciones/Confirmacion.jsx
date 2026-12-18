import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { Anillos, DivisorAnillos, Monograma } from '../Adornos.jsx'
import MonogramaTrazo from '../MonogramaTrazo.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const adornos = !funciones?.portadaAnimada
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <>
      <Seccion clase="ed-confirmacion" id="ed-confirmacion" funciones={funciones}>
        {adornos && (
          <>
            <DivisorAnillos className="ed-divisor" />
            <p className="ed-acento">{textos.teEsperamos}</p>
          </>
        )}
        <h2 className="ed-titulo" tabIndex="-1">
          {textos.confirmacion}
        </h2>
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <>
            <p>{textos.confirmacionTexto.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
            <div className="ed-confirmacion__botones">
              <a className="ed-boton ed-boton--lleno" href={confirmar} {...externo}>
                {textos.confirmar}
              </a>
              <a className="ed-boton" href={rechazar} {...externo}>
                {textos.noPodemos}
              </a>
            </div>
          </>
        )}
        {funciones?.iconosAnimados ? (
          <div className="ed-confirmacion__monograma" data-aparece>
            <MonogramaTrazo iniciales={evento.iniciales} />
          </div>
        ) : (
          <Monograma iniciales={evento.iniciales} tam={64} className="ed-confirmacion__monograma" />
        )}
      </Seccion>

      <footer className="ed-pie">
        {assets.anillo && (
          <Seccion clase="ed-franja" funciones={funciones}>
            <div data-aparece>
              <span className="ed-enfoca">
                <img className="ed-pie__foto" src={assets.anillo} alt="El novio le pone el anillo a la novia" loading="lazy" decoding="async" />
              </span>
            </div>
          </Seccion>
        )}
        <p className="ed-pie__marca">
          {adornos && <Anillos />}
          {textos.pie}
        </p>
      </footer>
    </>
  )
}
