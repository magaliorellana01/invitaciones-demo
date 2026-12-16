import { useRef } from 'react'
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
  const { textos } = tema

  return (
    <section className="cl-s cl-bienvenida" ref={raiz}>
      <div data-aparece>
        <Ramita />
        <h2 className="cl-script">{textos.bienvenida}</h2>
        <p className="cl-p">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
        <p className="cl-p">{personal ? textos.bienvenidaCierreGrupal : textos.bienvenidaCierre}</p>
        {personal && (
          <div className="cl-bienvenida__acceso">
            <p className="cl-eb">Hemos reservado</p>
            <p className="cl-bienvenida__lugar">{invitado.lugares === 1 ? '1 lugar' : `${invitado.lugares} lugares`}</p>
            <p className="cl-bienvenida__para">para</p>
            <p className="cl-bienvenida__invitado">{invitado.nombre}</p>
          </div>
        )}
        <Ramita variante="filete" />
      </div>
    </section>
  )
}
