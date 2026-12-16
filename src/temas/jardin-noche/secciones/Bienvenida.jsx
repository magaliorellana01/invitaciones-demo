import { useRef } from 'react'
import { fechaCorta } from '../../../logica/fechas.js'
import { lugaresTexto } from '../../../comun/formato.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import MarcoOrnamental from '../MarcoOrnamental.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import Calendario from './Calendario.jsx'
import './base.css'
import './Bienvenida.css'

export default function Bienvenida({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal && invitado)
  const { textos } = tema

  return (
    <section className="jn-s jn-bienvenida" ref={raiz}>
      {/* el inicio de la tira: la misma foto de la portada, con los nombres escalonados */}
      <div className="jn-heroe">
        <div className="jn-foto__capa">
          {tema.assets.portada && <img className="jn-foto__img" src={tema.assets.portada} alt="" decoding="async" />}
          <span className="jn-heroe__velo" />
        </div>
        <p className="jn-heroe__nombres">
          <span className="jn-heroe__y" aria-hidden="true">
            &amp;
          </span>
          <span>{evento.nombres[0]}</span>
          <span>{evento.nombres[1]}</span>
        </p>
        <p className="jn-heroe__fecha">
          <span>{textos.subtitulo}</span>
          {fechaCorta(evento.fecha)}
        </p>
        <Rosas tema={tema} posicion="arriba-der" />
      </div>
      <div className="jn-bienvenida__tarjeta" data-aparece>
        <Rosas tema={tema} posicion="arriba-izq" />
        <MarcoOrnamental>
          <Titulo>{textos.bienvenida}</Titulo>
          <p className="jn-p">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
          {personal && (
            <div className="jn-bienvenida__acceso">
              <p className="jn-eb">Hemos reservado</p>
              <p className="jn-bienvenida__lugares">{lugaresTexto(invitado.lugares)}</p>
              <p>
                para <b>{invitado.nombre}</b>
              </p>
            </div>
          )}
          <Calendario fecha={evento.fecha} />
          <p className="jn-p">{personal ? textos.bienvenidaCierreGrupal : textos.bienvenidaCierre}</p>
        </MarcoOrnamental>
      </div>
    </section>
  )
}
