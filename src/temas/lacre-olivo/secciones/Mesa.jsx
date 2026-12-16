import { useRef, useState } from 'react'
import { useAlmacenDemo } from '../../../logica/almacenDemo.js'
import { buscarMesa, listaInvitados } from '../../../logica/invitados.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import './base.css'
import './Mesa.css'

export default function Mesa({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const invitado = useInvitado(evento)
  const datos = useAlmacenDemo(evento)
  // Con código, el campo viene completo; el invitado puede seguir editándolo
  const [texto, setTexto] = useState(null)
  const nombre = texto ?? invitado?.nombre ?? ''

  const encontrado = buscarMesa(listaInvitados(evento, datos), nombre)
  const ubicacion = encontrado?.mesa ? evento.mesas.find((m) => m.nombre === encontrado.mesa)?.ubicacion : null
  const escribio = nombre.trim().length > 0

  let resultado = null
  if (escribio && encontrado?.mesa) {
    resultado = (
      <div className="lo-mesa__tarjeta">
        <p className="lo-eb">Tu lugar</p>
        <p className="lo-mesa__mesa">{encontrado.mesa}</p>
        {ubicacion && <p className="lo-mesa__ubicacion">{ubicacion}</p>}
      </div>
    )
  } else if (escribio && encontrado) {
    resultado = <p className="lo-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>
  } else if (nombre.trim().length >= 3) {
    resultado = <p className="lo-mesa__aviso">No te encontramos, revisá cómo lo escribiste.</p>
  }

  return (
    <section className="lo-s lo-mesa" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-titulo">Buscá tu mesa</h2>
        <p className="lo-p lo-mesa__texto">Escribí tu nombre y te decimos dónde te sentás.</p>
        <form className="lo-campo" onSubmit={(e) => e.preventDefault()}>
          <label className="lo-solo-lector" htmlFor="lo-mesa-nombre">
            Tu nombre
          </label>
          <input
            id="lo-mesa-nombre"
            className="lo-inp"
            type="text"
            autoComplete="off"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setTexto(e.target.value)}
            aria-describedby="lo-mesa-resultado"
          />
        </form>
        <div id="lo-mesa-resultado" aria-live="polite">
          {resultado}
        </div>
      </div>
    </section>
  )
}
