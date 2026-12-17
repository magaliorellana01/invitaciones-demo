import { fechaCorta } from '../../logica/fechas.js'
import { CORONA } from './composicion.js'
import { Corazon } from './Dibujos.jsx'

// Dibujos de línea fina de la portada y la composición que se arma con ellos sobre el lienzo cerrado.
const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round', focusable: false }
const hoja = (largo) => `M0 0C${largo * 0.3} ${-largo * 0.32} ${largo * 0.75} ${-largo * 0.3} ${largo} 0C${largo * 0.75} ${largo * 0.3} ${largo * 0.3} ${largo * 0.32} 0 0z`
const punto = (grados, radio) => [radio * Math.cos((grados * Math.PI) / 180), radio * Math.sin((grados * Math.PI) / 180)]

// Una rama de la corona (la izquierda): sube desde abajo y deja abierto arriba
function Rama() {
  const { radio, desde, hasta, hojas } = CORONA
  const [x1, y1] = punto(desde, radio)
  const [x2, y2] = punto(hasta, radio)
  return (
    <g>
      <path d={`M${x1} ${y1}A${radio} ${radio} 0 0 1 ${x2} ${y2}`} />
      {Array.from({ length: hojas }, (_, i) => {
        const grados = desde + ((hasta - desde) * (i + 0.6)) / hojas
        const [x, y] = punto(grados, radio)
        // alternadas hacia adentro y hacia afuera de la rama, cada vez más chicas hacia la punta
        const giro = grados + 90 + (i % 2 ? 38 : -38)
        return <path key={grados} d={hoja(12 - (5 * i) / hojas)} transform={`translate(${x} ${y}) rotate(${giro})`} />
      })}
      <path d={hoja(7)} transform={`translate(${x2} ${y2}) rotate(${hasta + 90})`} />
    </g>
  )
}

function Corona() {
  return (
    <svg viewBox="-64 -64 128 128" {...trazo}>
      <Rama />
      <g transform="scale(-1 1)">
        <Rama />
      </g>
    </svg>
  )
}

function Anillos() {
  return (
    <svg className="at-tela__anillos" width="42" height="28" viewBox="0 0 42 28" {...trazo}>
      <circle cx="15" cy="17" r="10" />
      <circle cx="27" cy="17" r="10" />
      <path d="M27 7l-3-3.500 1.500-2h3l1.500 2z" />
    </svg>
  )
}

// Firulete simétrico: se dibuja la mitad y se espeja
function Firulete({ alReves }) {
  const mitad = 'M80 10C70 10 66 3 58 4c-7 1-7 10 0 10 5 0 6-6 1-6M80 10C62 12 46 17 30 13 20 10 12 9 3 11M44 14c-3-5-9-7-15-5 3 5 9 7 15 5z'
  return (
    <svg className={`at-tela__firulete${alReves ? ' at-tela__firulete--abajo' : ''}`} width="160" height="20" viewBox="0 0 160 20" {...trazo}>
      <path d={mitad} />
      <path d={mitad} transform="matrix(-1 0 0 1 160 0)" />
      <circle cx="80" cy="10" r="1.400" />
    </svg>
  )
}

function FiruleteCorto({ espejado }) {
  return (
    <svg width="34" height="12" viewBox="0 0 34 12" style={espejado ? { scale: '-1 1' } : undefined} {...trazo}>
      <path d="M33 6C24 6 18 10 10 9 4 8 4 2 9 3c3 1 2 4-1 3.500M33 6c-5-4-11-4-15-2 4 3 10 4 15 2z" />
    </svg>
  )
}

// Esquina del marco: curva hacia adentro con una ramita
function Esquina() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" {...trazo}>
      <path d="M.500 48V24C13 24 24 13 24 .500h24" />
      <path d="M13 13c6 4 13 11 21 23" />
      {[
        [17, 16, -12, 10],
        [17, 16, 102, 10],
        [23, 22, -4, 10],
        [23, 22, 94, 10],
        [29, 29, 4, 8],
        [29, 29, 90, 8],
        [34, 36, 55, 7],
      ].map(([x, y, giro, largo]) => (
        <path key={`${x}-${giro}`} d={hoja(largo)} transform={`translate(${x} ${y}) rotate(${giro})`} />
      ))}
    </svg>
  )
}

// La composición se dibuja una vez por capa del lienzo (entera y cada mitad), así se va escrita sobre la tela.
export default function Composicion({ evento, textos, invitado }) {
  const [a, b] = evento.nombres

  return (
    <span className="at-tela" aria-hidden="true">
      <span className="at-tela__marco">
        {['ai', 'ad', 'bi', 'bd'].map((esquina) => (
          <span key={esquina} className={`at-tela__esquina at-tela__esquina--${esquina}`}>
            <Esquina />
          </span>
        ))}
      </span>
      <span className="at-tela__monograma">
        <Corona />
        <span className="at-tela__iniciales">
          {a[0]}
          <span className="at-tela__y">&amp;</span>
          {b[0]}
        </span>
      </span>
      <span>
        <Anillos />
      </span>
      {invitado && (
        <span className="at-portada__para">
          {textos.para.replace('{nombre}', invitado.nombre)}
        </span>
      )}
      <Firulete />
      <span className="at-portada__frase">
        {textos.lienzo}
      </span>
      <Firulete alReves />
      <span className="at-tela__fecha">
        <FiruleteCorto />
        {fechaCorta(evento.fecha)}
        <FiruleteCorto espejado />
      </span>
      <span className="at-tela__pie">
        <span className="at-portada__tocar">
          {textos.tocar}
        </span>
        <span>
          <Corazon />
        </span>
      </span>
    </span>
  )
}
