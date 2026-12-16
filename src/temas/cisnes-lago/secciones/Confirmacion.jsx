import { useRef } from 'react'
import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Ramita from '../Ramita.jsx'
import Titulo from '../Titulo.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import FormularioWhatsapp from './FormularioWhatsapp.jsx'
import './base.css'
import './Confirmacion.css'

export default function Confirmacion({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const [a, b] = evento.nombres

  return (
    <section className="cl-s cl-confirmacion" ref={raiz}>
      <div className="cl-confirmacion__cuerpo" data-aparece>
        <Titulo>Confirmá tu asistencia</Titulo>
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} />
        ) : (
          <>
            <p className="cl-p">Por favor, confirmá antes del {fechaDiaMes(evento.fechaLimiteConfirmacion)}.</p>
            <FormularioWhatsapp pareja={`${a} y ${b}`} fecha={fechaLarga(evento.fecha)} />
          </>
        )}
        {funciones?.enlaces && evento.playlist && (
          <p className="cl-confirmacion__playlist">
            <a className="cl-btn cl-btn--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label="Playlist de la fiesta (se abre en una pestaña nueva)">
              <span aria-hidden="true">♪</span> Playlist
            </a>
          </p>
        )}
        <Ramita variante="filete" />
        <p className="cl-confirmacion__frase">«{tema.textos.frase}»</p>
      </div>

      <footer className="cl-pie">
        {tema.assets.pie && <img src={tema.assets.pie} alt="" loading="lazy" decoding="async" />}
        <p>
          {a} &amp; {b}
          <br />
          Invitación hecha por OESTACK
        </p>
      </footer>
    </section>
  )
}
