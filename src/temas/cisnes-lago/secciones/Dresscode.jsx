import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Dresscode.css'

// Íconos rellenos de vestimenta (color: currentColor)
const svg = { width: 56, height: 64, viewBox: '0 0 56 64', fill: 'currentColor', 'aria-hidden': true, focusable: false }
const GRUPOS = [
  {
    nombre: 'Para ellos',
    clave: 'traje',
    icono: (
      <svg {...svg}>
        {/* solapas del saco, moño y botones; la pechera queda en blanco */}
        <path d="M17 6 4 11c-1 18 5 36 21 49L15 26l5-5-5-6zM39 6l13 5c1 18-5 36-21 49l10-34-5-5 5-6z" />
        <path d="M19 8l9 4 9-4v11l-9-4-9 4z" />
        <circle cx="28" cy="27" r="2" />
        <circle cx="28" cy="36" r="2" />
        <circle cx="28" cy="45" r="2" />
      </svg>
    ),
  },
  {
    nombre: 'Para ellas',
    clave: 'vestido',
    icono: (
      <svg {...svg}>
        <path d="M19 2h4c0 6 2 8 5 8s5-2 5-8h4c0 7 4 9 3 14l-5 11c8 9 13 19 15 30-4 3-8 1-11 3-4 2-7 1-11 0-4 1-7 2-11 0-3-2-7 0-11-3 2-11 7-21 15-30l-5-11c-1-5 3-7 3-14z" />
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
  // Qué se pone cada grupo, según el evento (solo se usa en la versión sin íconos)
  const detalle = (icono) => dressCode.vestimenta?.find((v) => v.icono === icono)?.detalle

  return (
    <section className={`cl-s cl-dresscode${funciones?.iconosAnimados ? ' cl-iconos-vivos' : ''}`} ref={raiz}>
      <div data-aparece>
        <Titulo>Dress code</Titulo>
        <p className="cl-p">
          {dressCode.texto}. {dressCode.descripcion}
        </p>
      </div>

      {conIconos ? (
        <ul className="cl-dresscode__iconos" data-aparece>
          {GRUPOS.map((g) => (
            <li key={g.nombre}>
              <span className="cl-dresscode__icono">{g.icono}</span>
              {g.nombre}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="cl-dresscode__texto" data-aparece>
          {GRUPOS.map((g) => (
            <li key={g.nombre}>
              <b>{g.nombre}:</b> {detalle(g.clave)}
            </li>
          ))}
        </ul>
      )}

      <ul className="cl-dresscode__colores" data-aparece>
        {colores.map((c) => (
          <li key={c.variable} style={{ background: `var(${c.variable})` }} role="img" aria-label={`Color ${c.nombre}`} />
        ))}
      </ul>
      <p className="cl-eb">Paleta del día</p>
      {dressCode.nota && <p className="cl-p cl-dresscode__nota">{dressCode.nota}</p>}
    </section>
  )
}
