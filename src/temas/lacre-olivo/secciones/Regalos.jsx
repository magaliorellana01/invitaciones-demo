import { useEffect, useRef, useState } from 'react'
import { copiarTexto } from '../../../logica/copiar.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Regalos.css'

const MS_AVISO = 2500

export default function Regalos({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const d = DECORACIONES.regalos
  // null | 'copiado' | 'error'
  const [aviso, setAviso] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = async () => {
    const ok = await copiarTexto(evento.alias)
    setAviso(ok ? 'copiado' : 'error')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAviso(null), MS_AVISO)
  }

  return (
    <section className="lo-s lo-regalos" ref={raiz}>
      <Decoracion tipo="flor" src={tema.assets['flores-esquina']} d={d.flores} />

      <div className="lo-oval" data-aparece>
        <h2 className="lo-titulo">Nuestro regalo</h2>
        <p className="lo-p lo-regalos__texto">{evento.fraseRegalos}</p>
        <p className="lo-regalos__alias">{evento.alias}</p>
        <p className="lo-regalos__titular">Titular: {evento.titularAlias}</p>
        <button type="button" className="lo-btn lo-btn--claro" onClick={copiar}>
          {aviso === 'copiado' ? '¡Alias copiado!' : 'Copiar alias'} <span aria-hidden="true">⧉</span>
        </button>
        <span className="lo-solo-lector" role="status">
          {aviso === 'copiado' && 'Alias copiado al portapapeles'}
          {aviso === 'error' && 'No se pudo copiar. Copialo a mano.'}
        </span>
        {aviso === 'error' && <p className="lo-regalos__error">No se pudo copiar: copialo a mano.</p>}
      </div>

      <Decoracion src={tema.assets['perla-1']} d={d.perlaGrande} />
      <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
    </section>
  )
}
