import { fechaLarga } from '../../../logica/fechas.js'
import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Bienvenida.css'

export default function Bienvenida({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const d = DECORACIONES.bienvenida
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal && invitado)

  return (
    <section className={`lo-s lo-bienvenida${personal ? ' lo-bienvenida--personal' : ''}`} ref={raiz}>
      <Decoracion tipo="flor" src={tema.assets['flores-esquina']} d={personal ? DECORACIONES.bienvenidaPersonal.flores : d.flores} />
      <Decoracion tipo="tul" src={tema.assets.tul} d={d.tul} />

      <div className="lo-arco lo-bienvenida__arco" data-aparece>
        <h2 className="lo-titulo">
          Queridos
          <br />
          invitados
        </h2>
        {!personal && <Ramita className="lo-bienvenida__ramita" />}
        <p className="lo-p lo-bienvenida__frase">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
        <div className="lo-bienvenida__acceso">
          <p className="lo-bienvenida__reservado">Hemos reservado</p>
          {personal ? (
            <>
              <p className="lo-bienvenida__lugar">{invitado.lugares === 1 ? '1 lugar' : `${invitado.lugares} lugares`}</p>
              <p className="lo-bienvenida__para">para</p>
              <p className="lo-bienvenida__invitado">{invitado.nombre}</p>
            </>
          ) : (
            <p className="lo-bienvenida__lugar">tu lugar</p>
          )}
          <hr />
          <p className="lo-bienvenida__fecha">
            {fechaLarga(evento.fecha)} · {evento.ceremonia.hora}&nbsp;h
          </p>
        </div>
      </div>

      <Decoracion src={tema.assets['perla-2']} d={d.perla} />
    </section>
  )
}
