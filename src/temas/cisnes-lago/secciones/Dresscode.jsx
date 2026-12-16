import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Dresscode.css'

// Íconos de línea de la vestimenta (color: currentColor)
const ICONOS = {
  vestido: (
    <svg width="46" height="58" viewBox="0 0 46 58" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M17 2v8M29 2v8M17 10c2 3 10 3 12 0M17 10l-3 12h18l-3-12M14 22c-3 10-9 22-12 34h42c-3-12-9-24-12-34" />
      <path d="M14 22c3 2 15 2 18 0" opacity=".6" />
      <path d="M23 30c-2 8-4 18-5 26M23 30c2 8 4 18 5 26" opacity=".35" />
    </svg>
  ),
  traje: (
    <svg width="46" height="58" viewBox="0 0 46 58" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M15 3l8 7 8-7M15 3L4 9l2 47h34l2-47-11-6" />
      <path d="M15 3l3 14 5-7 5 7 3-14" />
      <path d="M20 7l3 3 3-3-3 2z" fill="currentColor" />
      <path d="M23 10v40M18 30h2M18 38h2" opacity=".7" />
      <path d="M8 16l6 10M38 16l-6 10" opacity=".5" />
    </svg>
  ),
}

export default function Dresscode({ evento, tema, funciones }) {
  const { dressCode } = evento
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const colores = tema.paletaDressCode ?? dressCode.colores

  return (
    <section className={`cl-s cl-dresscode${funciones?.iconosAnimados ? ' cl-iconos-vivos' : ''}`} ref={raiz}>
      <div data-aparece>
        <Titulo>Dress code</Titulo>
        <p className="cl-eb">{dressCode.texto}</p>
        <p className="cl-p">{dressCode.descripcion}</p>
      </div>

      {funciones?.iconosDressCode && dressCode.vestimenta && (
        <ul className="cl-dresscode__iconos" data-aparece>
          {dressCode.vestimenta.map((v) => (
            <li key={v.nombre}>
              <span className="cl-dresscode__icono">{ICONOS[v.icono]}</span>
              {v.nombre}
              <small>{v.detalle}</small>
            </li>
          ))}
        </ul>
      )}

      <ul className="cl-dresscode__colores" data-aparece>
        {colores.map((c) => (
          <li key={c.variable}>
            <span style={{ background: `var(${c.variable})` }} role="img" aria-label={`Color ${c.nombre}`} />
            {c.nombre}
          </li>
        ))}
      </ul>
      {dressCode.nota && <p className="cl-p">{dressCode.nota}</p>}
    </section>
  )
}
