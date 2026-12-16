import { useRef } from 'react'
import { fechaLarga } from '../../../logica/fechas.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Bienvenida.css'

export default function Bienvenida({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal && invitado)

  return (
    <section className="cl-s cl-bienvenida" ref={raiz}>
      {tema.assets.cisnes && <img className="cl-bienvenida__cisnes" src={tema.assets.cisnes} alt="" loading="lazy" decoding="async" />}
      <div data-aparece>
        <h2 className="cl-script">{tema.textos.bienvenida}</h2>
        <Ramita />
        <p className="cl-p">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
        <div className="cl-bienvenida__acceso">
          <p className="cl-eb">Hemos reservado</p>
          {personal ? (
            <>
              <p className="cl-bienvenida__lugar">{invitado.lugares === 1 ? '1 lugar' : `${invitado.lugares} lugares`}</p>
              <p className="cl-bienvenida__para">para</p>
              <p className="cl-bienvenida__invitado">{invitado.nombre}</p>
            </>
          ) : (
            <p className="cl-bienvenida__lugar">tu lugar</p>
          )}
          <p className="cl-bienvenida__fecha">
            {fechaLarga(evento.fecha)} · {evento.ceremonia.hora}&nbsp;h
          </p>
        </div>
      </div>
    </section>
  )
}
