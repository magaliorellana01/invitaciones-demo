import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import BordeRasgado from '../BordeRasgado.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Dresscode.css'

// Íconos de vestimenta (Premium y Pro), en trazo fino
const trazo = { width: 30, height: 40, viewBox: '0 0 30 40', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round', 'aria-hidden': true, focusable: false }
const GRUPOS = [
  {
    nombre: 'Para ellos',
    clave: 'traje',
    icono: (
      <svg {...trazo}>
        <path d="M9 3 2 7l1 30h24l1-30-7-4-6 13z M9 3l6 4 6-4 M15 7v9" />
      </svg>
    ),
  },
  {
    nombre: 'Para ellas',
    clave: 'vestido',
    icono: (
      <svg {...trazo}>
        <path d="M10 2v5l1 9L3 37q12 4 24 0l-8-21 1-9V2 M10 7q5 4 10 0 M11 16h8" />
      </svg>
    ),
  },
]

export default function Dresscode({ evento, tema, funciones }) {
  const { dressCode } = evento
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const colores = tema.paletaDressCode ?? dressCode.colores
  const conIconos = Boolean(funciones?.iconosDressCode)
  const detalle = (icono) => dressCode.vestimenta?.find((v) => v.icono === icono)?.detalle

  return (
    <section className={`jn-s jn-foto jn-dresscode${funciones?.iconosAnimados ? ' jn-iconos-vivos' : ''}`} ref={raiz}>
      <div className="jn-foto__capa">
        {tema.assets.vestidos && <img className="jn-foto__img" src={tema.assets.vestidos} alt="Cinco vestidos en colores oscuros" loading="lazy" decoding="async" />}
        <span className="jn-foto__velo jn-dresscode__velo" />
      </div>
      <BordeRasgado tema={tema} lado="arriba" corrida={75} espejado />
      <div className="jn-foto__encima" data-aparece>
        <Titulo>Dress code</Titulo>
        <p className="jn-p">{dressCode.texto}.</p>
        <ul className={conIconos ? 'jn-dresscode__grupos jn-dresscode__grupos--iconos' : 'jn-dresscode__grupos'}>
          {GRUPOS.map((g) => (
            <li key={g.nombre}>
              {conIconos && <span className="jn-dresscode__icono">{g.icono}</span>}
              <span>
                {g.nombre}: {detalle(g.clave)}
              </span>
            </li>
          ))}
        </ul>
        <ul className="jn-dresscode__colores">
          {colores.map((c) => (
            <li key={c.variable}>
              <span style={{ background: `var(${c.variable})` }} aria-hidden="true" />
              {c.nombre}
            </li>
          ))}
        </ul>
        {dressCode.nota && <p className="jn-p jn-dresscode__nota">{dressCode.nota}</p>}
      </div>
    </section>
  )
}
