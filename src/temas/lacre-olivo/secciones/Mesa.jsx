import { useRef } from 'react'
import { useMesa } from '../../../comun/useMesa.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import './base.css'
import './Mesa.css'

export default function Mesa({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)

  let resultado = null
  if (estado === 'mesa') {
    resultado = (
      <div className="lo-mesa__tarjeta">
        <p className="lo-eb">Tu lugar</p>
        <p className="lo-mesa__mesa">{mesa}</p>
        {ubicacion && <p className="lo-mesa__ubicacion">{ubicacion}</p>}
      </div>
    )
  } else if (estado === 'sin-asignar') {
    resultado = <p className="lo-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>
  } else if (estado === 'no-encontrado') {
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
            onChange={(e) => setNombre(e.target.value)}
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
