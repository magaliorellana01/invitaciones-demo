import { useRef } from 'react'
import { useMesa } from '../../../comun/useMesa.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import MarcoOrnamental from '../MarcoOrnamental.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import Separador from './Separador.jsx'
import './base.css'
import './Mesa.css'

export default function Mesa({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)

  return (
    <>
      <section className="jn-s jn-tarjeta jn-mesa" ref={raiz}>
        <div data-aparece>
          <MarcoOrnamental>
            <Titulo>Tu mesa</Titulo>
            <p className="jn-p">Escribí tu nombre y te decimos dónde te sentás.</p>
            <form className="jn-campo" onSubmit={(e) => e.preventDefault()}>
              <label className="jn-solo-lector" htmlFor="jn-mesa-nombre">
                Tu nombre
              </label>
              <input id="jn-mesa-nombre" className="jn-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="jn-mesa-resultado" />
            </form>
            <div id="jn-mesa-resultado" aria-live="polite">
              {estado === 'mesa' && (
                <>
                  <p className="jn-mesa__mesa">{mesa}</p>
                  {ubicacion && <p className="jn-mesa__ubicacion">{ubicacion}</p>}
                </>
              )}
              {estado === 'sin-asignar' && <p>Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
              {estado === 'no-encontrado' && <p>No te encontramos, revisá cómo lo escribiste.</p>}
            </div>
          </MarcoOrnamental>
        </div>
        <Rosas tema={tema} posicion="abajo-izq" />
      </section>
      <Separador tema={tema} foto="formulario" />
    </>
  )
}
