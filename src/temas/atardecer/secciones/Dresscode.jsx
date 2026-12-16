import { Corazon } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

// Íconos de vestimenta (Premium y Pro), en trazo fino
const ICONOS = {
  vestido: 'M10 2v5l1 9L3 37q12 4 24 0l-8-21 1-9V2 M10 7q5 4 10 0 M11 16h8',
  traje: 'M9 3 2 7l1 30h24l1-30-7-4-6 13z M9 3l6 4 6-4 M15 7v9',
}
const GRUPOS = [
  ['Para ellos', 'traje'],
  ['Para ellas', 'vestido'],
]

export default function Dresscode({ evento, tema, funciones }) {
  const { dressCode } = evento
  const colores = tema.paletaDressCode ?? dressCode.colores

  return (
    <Seccion clase="at-dresscode" funciones={funciones}>
      <Titulo>Dress code</Titulo>
      <p className="at-p">{dressCode.texto}.</p>
      <ul className="at-dresscode__grupos">
        {GRUPOS.map(([nombre, icono]) => (
          <li key={icono}>
            {funciones?.iconosDressCode && (
              <svg className="at-dresscode__icono" width="30" height="40" viewBox="0 0 30 40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d={ICONOS[icono]} />
              </svg>
            )}
            <b>{nombre}</b>
            <span>{dressCode.vestimenta?.find((v) => v.icono === icono)?.detalle}</span>
          </li>
        ))}
      </ul>
      <ul className="at-dresscode__colores">
        {colores.map((c) => (
          <li key={c.variable}>
            <span style={{ background: `var(${c.variable})` }} aria-hidden="true" />
            {c.nombre}
          </li>
        ))}
      </ul>
      {dressCode.nota && <p className="at-chica">{dressCode.nota}</p>}
      <p className="at-nota">
        {tema.textos.notaDressCode} <Corazon />
      </p>
      <div className="at-guirnalda">
        {tema.assets.gipsofila && <img className="at-guirnalda__ramo" src={tema.assets.gipsofila} alt="" loading="lazy" decoding="async" />}
        <Rasgado tema={tema} n={1} lado="abajo" espejado />
      </div>
    </Seccion>
  )
}
