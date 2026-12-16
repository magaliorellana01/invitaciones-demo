import { useRef } from 'react'
import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import MarcoOrnamental from '../MarcoOrnamental.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import './base.css'
import './Confirmacion.css'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Confirmacion({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)
  const playlist = funciones?.enlaces && evento.playlist && (
    <p className="jn-confirmacion__playlist">
      <a className={`jn-btn ${funciones?.formulario ? 'jn-btn--borde' : 'jn-btn--luz'}`} href={evento.playlist} {...externo} aria-label="Playlist de la fiesta (se abre en una pestaña nueva)">
        <span aria-hidden="true">♪</span> Playlist
      </a>
    </p>
  )

  return (
    <section className="jn-s jn-foto jn-confirmacion" ref={raiz}>
      <div className="jn-foto__capa">
        {tema.assets.formulario && <img className="jn-foto__img" src={tema.assets.formulario} alt="" loading="lazy" decoding="async" />}
        <span className="jn-foto__velo" />
      </div>
      <div className="jn-foto__encima" data-aparece>
        {funciones?.formulario ? (
          <MarcoOrnamental>
            <Titulo>Confirmá tu asistencia</Titulo>
            <FormularioRsvp evento={evento} />
            {playlist}
          </MarcoOrnamental>
        ) : (
          <>
            <Titulo>Confirmá tu asistencia</Titulo>
            <p className="jn-p">Por favor, confirmá antes del {fechaDiaMes(evento.fechaLimiteConfirmacion)}.</p>
            <div className="jn-confirmacion__acciones">
              <a className="jn-btn jn-btn--claro" href={confirmar} {...externo}>
                Confirmar
              </a>
              <a className="jn-btn jn-btn--luz" href={rechazar} {...externo}>
                No podemos ir
              </a>
            </div>
            {playlist}
          </>
        )}
      </div>

      <footer className="jn-pie">
        <p className="jn-pie__frase">{tema.textos.frase}</p>
        <p className="jn-pie__nombres">
          {a} &amp; {b}
        </p>
        <p className="jn-eb">Invitación hecha por OESTACK</p>
        <Rosas tema={tema} posicion="borde" />
      </footer>
    </section>
  )
}
