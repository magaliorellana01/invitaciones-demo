import { fechaCorta, fechaLarga } from '../../logica/fechas.js'
import { useId } from 'react'
import { FlechaAbajo, RamitasPar } from './Adornos.jsx'

// Foto con los nombres, la fecha y la flecha. Es la misma en la portada y al principio de la invitación.
// Titulo: etiqueta de los nombres ('h1' en la invitación; 'span' dentro del botón de la portada)
// letras: nombres separados letra por letra, para que la portada animada las junte. La invitación usa lo mismo
// en esos planes, así las dos quedan idénticas cuando la portada se retira.
const sueltas = (nombre) =>
  [...nombre].map((letra, i, todas) => (
    <i key={i} style={{ '--ed-i': i - (todas.length - 1) / 2 }}>
      {letra}
    </i>
  ))

// Copia de los nombres en SVG, solo para el brillo plateado de la portada animada: el recorte por las letras deja que
// el brillo se mueva con transform. Mide lo mismo que los nombres (ver --ed-brillo-* en Portada.css).
function BrilloNombres({ nombres }) {
  const id = useId().replace(/:/g, '')
  const lineas = nombres.map((nombre, i) => (
    <text key={nombre} x="50" y={BASE + i * INTERLINEA} textAnchor="middle">
      {nombre}
    </text>
  ))

  return (
    <svg className="ed-cabecera__brillo" viewBox="0 0 100 44" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="ed-cabecera__b0" />
          <stop offset="0.5" className="ed-cabecera__b1" />
          <stop offset="1" className="ed-cabecera__b0" />
        </linearGradient>
        <clipPath id={`${id}c`}>{lineas}</clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect className="ed-cabecera__reflejo" x="-30" y="0" width="26" height="44" fill={`url(#${id}b)`} />
      </g>
    </svg>
  )
}
// tamaño de letra 27 (cqw), interlineado 0,74 y línea base a 0,71 em del borde de cada línea (Italiana: ascenso 0,93, descenso 0,25)
const INTERLINEA = 19.98
const BASE = 19.17

export default function Cabecera({ evento, tema, titulo: Titulo = 'span', letras = false, adornos = false, brillo = false, className = '', children }) {
  const [a, b] = evento.nombres

  const fecha = (
    <time className="ed-cabecera__fecha" dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
      {/* 20.03.27 */}
      {fechaCorta(evento.fecha).replace(/\d\d(\d\d)$/, '$1')}
    </time>
  )

  return (
    <span className={`ed-cabecera${letras ? ' ed-cabecera--suelta' : ''}${adornos ? ' ed-cabecera--adornos' : ''} ${className}`}>
      <img className="ed-cabecera__foto" src={tema.assets.portada} alt="" />
      <span className="ed-cabecera__velo" />
      <span className="ed-cabecera__datos">
        <Titulo className="ed-cabecera__nombres" aria-label={Titulo === 'span' ? undefined : `${a} y ${b}`}>
          {[a, b].map((nombre) => (
            <span key={nombre} aria-hidden={letras || undefined}>
              {letras ? sueltas(nombre) : nombre}
            </span>
          ))}
          {brillo && <BrilloNombres nombres={[a, b]} />}
        </Titulo>
        {adornos ? (
          <>
            <span className="ed-cabecera__subtitulo">{tema.textos.subtitulo}</span>
            <RamitasPar>
              {fecha}
            </RamitasPar>
          </>
        ) : (
          fecha
        )}
        <FlechaAbajo alto={56} className="ed-cabecera__flecha" />
        {children}
      </span>
    </span>
  )
}
