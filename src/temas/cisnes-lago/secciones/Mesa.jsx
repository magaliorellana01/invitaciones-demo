import { useRef } from 'react'
import { useMesa } from '../../../comun/useMesa.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Mesa.css'

export default function Mesa({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)

  // "Mesa 4" se muestra como palabra chica + número grande; un nombre propio, entero
  const numero = mesa?.match(/^Mesa\s+(\S+)$/i)?.[1]

  let resultado = null
  if (estado === 'mesa') {
    resultado = (
      <>
        <div className="cl-mesa__circulo">
          {numero && <span className="cl-eb">Mesa</span>}
          <span className={numero ? 'cl-mesa__numero' : 'cl-mesa__nombre'}>{numero ?? mesa}</span>
        </div>
        {ubicacion && <p className="cl-mesa__ubicacion">{ubicacion}</p>}
      </>
    )
  } else if (estado === 'sin-asignar') {
    resultado = <p className="cl-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>
  } else if (estado === 'no-encontrado') {
    resultado = <p className="cl-mesa__aviso">No te encontramos, revisá cómo lo escribiste.</p>
  }

  return (
    <section className="cl-s cl-mesa" ref={raiz}>
      <div data-aparece>
        <Titulo>Tu mesa</Titulo>
        <p className="cl-p cl-mesa__texto">Escribí tu nombre y te decimos dónde te sentás.</p>
        <form className="cl-campo" onSubmit={(e) => e.preventDefault()}>
          <label className="cl-solo-lector" htmlFor="cl-mesa-nombre">
            Tu nombre
          </label>
          <input
            id="cl-mesa-nombre"
            className="cl-inp"
            type="text"
            autoComplete="off"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            aria-describedby="cl-mesa-resultado"
          />
        </form>
        <div id="cl-mesa-resultado" aria-live="polite">
          {resultado}
        </div>
      </div>
    </section>
  )
}
