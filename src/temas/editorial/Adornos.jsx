import './Adornos.css'

// Adornos de "Editorial": todo en línea fina. Los colores salen de currentColor.
const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke' }
const n = (v) => Math.round(v * 100) / 100

export function LineaVertical({ alto = 80, className = '' }) {
  return <span className={`ed-linea ${className}`} style={{ height: alto }} aria-hidden="true" />
}

// Marco abierto: dos lados y la esquina que los une. esquina: 'arriba-izq' | 'arriba-der' | 'abajo-izq' | 'abajo-der'.
// Por defecto, derecha y abajo, como en la referencia.
export function MarcoAbierto({ esquina = 'abajo-der', className = '', children }) {
  return (
    <div className={`ed-marco ed-marco--${esquina} ${className}`}>
      {children}
    </div>
  )
}

// Iniciales del evento con "&" en el medio. iniciales: ['C', 'J']
export function Monograma({ iniciales, tam = 72, className = '' }) {
  const [a, b] = iniciales

  return (
    <span className={`ed-monograma ${className}`} style={{ fontSize: tam }} role="img" aria-label={`${a} y ${b}`}>
      <span aria-hidden="true">{a}</span>
      <span className="ed-monograma__y" aria-hidden="true">
        &amp;
      </span>
      <span aria-hidden="true">{b}</span>
    </span>
  )
}

export function FlechaAbajo({ alto = 48, className = '' }) {
  return (
    <svg className={className} width="12" height={alto} viewBox={`0 0 12 ${alto}`} aria-hidden="true" focusable="false">
      <path d={`M6 0v${alto - 1}M1 ${alto - 8}l5 7 5-7`} {...trazo} />
    </svg>
  )
}

// Diafragma de cámara de 6 láminas. abertura: tamaño del hexágono del centro, de 0 (cerrado) a 1 (abierto)
export function Diafragma({ tam = 240, abertura = 0.3, className = '' }) {
  const R = 100
  const r = R * Math.min(Math.max(abertura, 0.02), 0.98)
  const vertices = [0, 1, 2, 3, 4, 5].map((i) => [r * Math.cos((i * Math.PI) / 3), r * Math.sin((i * Math.PI) / 3)])
  // cada lámina: un lado del hexágono, prolongado hasta el borde
  const largo = -r / 2 + Math.sqrt(R * R - (3 * r * r) / 4)

  return (
    <svg className={className} width={tam} height={tam} viewBox="-101 -101 202 202" aria-hidden="true" focusable="false">
      <circle r={R} {...trazo} />
      {vertices.map(([x, y], i) => {
        const [x2, y2] = vertices[(i + 1) % 6]
        const lado = Math.hypot(x2 - x, y2 - y)
        return <path key={i} d={`M${n(x)} ${n(y)}L${n(x2 + ((x2 - x) / lado) * largo)} ${n(y2 + ((y2 - y) / lado) * largo)}`} {...trazo} />
      })}
    </svg>
  )
}

// ---- adornos de boda (originales en assets/deco/) ----
// Línea fina en currentColor, sin relleno. El color y el tamaño se ponen desde el CSS. No se mueven solos:
// las animaciones viven en el CSS (los trazos llevan pathLength=1 para poder "dibujarse" con stroke-dashoffset).
// El viewBox va ajustado al dibujo, para que no agreguen aire al armado.
function Deco({ viewBox, className = '', grosor = 1.2, children }) {
  return (
    <svg className={`ed-deco ${className}`} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

const ANILLOS = 'M72 14l3.5 5-3.5 5-3.5-5z'
const CORONA = 'M87.8 176.8 L83.4 175.8 L79.0 174.4 L74.6 172.7 L70.4 170.7 L66.3 168.4 L62.4 165.8 L58.6 162.9 L55.0 159.8 L51.6 156.3 L48.4 152.7 L45.4 148.8 L42.7 144.7 L40.2 140.5 L37.9 136.0 L35.9 131.4 L34.2 126.7 L32.8 121.8 L31.7 116.9 L30.8 111.9 L30.3 106.8 L30.0 101.7 L30.1 96.6 L30.4 91.5 L31.1 86.5 L32.0 81.5 L33.2 76.5 L34.8 71.7 L36.6 67.0 L38.6 62.5 L41.0 58.1 L43.5 53.9 L46.4 49.9 L49.4 46.1 L52.7 42.5 L56.2 39.2 L59.8 36.1 L63.7 33.3 L67.7 30.8 L71.8 28.6 L76.1 26.7M70.4 170.7Q62.7 168.3 57.3 174.3Q65.0 176.7 70.4 170.7ZM70.4 170.7Q72.8 163.0 66.8 157.6Q64.4 165.3 70.4 170.7ZM55.0 159.8Q48.4 155.5 41.8 159.8Q48.4 164.0 55.0 159.8ZM55.0 159.8Q59.2 153.2 55.0 146.6Q50.8 153.2 55.0 159.8ZM42.7 144.7Q37.5 139.2 30.3 141.5Q35.5 147.1 42.7 144.7ZM42.7 144.7Q48.2 139.6 45.9 132.4Q40.3 137.5 42.7 144.7ZM34.2 126.7Q30.7 120.3 23.4 120.8Q26.9 127.2 34.2 126.7ZM34.2 126.7Q40.6 123.2 40.1 115.9Q33.7 119.4 34.2 126.7ZM30.3 106.8Q28.4 100.0 21.5 98.8Q23.3 105.6 30.3 106.8ZM30.3 106.8Q37.1 105.0 38.3 98.0Q31.4 99.8 30.3 106.8ZM31.1 86.5Q30.9 79.6 24.6 77.0Q24.8 83.8 31.1 86.5ZM31.1 86.5Q37.9 86.3 40.5 80.0Q33.7 80.2 31.1 86.5ZM36.6 67.0Q37.9 60.6 32.7 56.7Q31.3 63.1 36.6 67.0ZM36.6 67.0Q43.0 68.4 46.9 63.2Q40.5 61.8 36.6 67.0ZM46.4 49.9Q49.2 44.2 45.2 39.3Q42.4 44.9 46.4 49.9ZM46.4 49.9Q52.0 52.7 57.0 48.7Q51.3 45.9 46.4 49.9ZM59.8 36.1Q63.9 31.6 61.4 26.0Q57.4 30.5 59.8 36.1ZM59.8 36.1Q64.4 40.1 69.9 37.7Q65.4 33.7 59.8 36.1ZM112.2 176.8 L116.6 175.8 L121.0 174.4 L125.4 172.7 L129.6 170.7 L133.7 168.4 L137.6 165.8 L141.4 162.9 L145.0 159.8 L148.4 156.3 L151.6 152.7 L154.6 148.8 L157.3 144.7 L159.8 140.5 L162.1 136.0 L164.1 131.4 L165.8 126.7 L167.2 121.8 L168.3 116.9 L169.2 111.9 L169.7 106.8 L170.0 101.7 L169.9 96.6 L169.6 91.5 L168.9 86.5 L168.0 81.5 L166.8 76.5 L165.2 71.7 L163.4 67.0 L161.4 62.5 L159.0 58.1 L156.5 53.9 L153.6 49.9 L150.6 46.1 L147.3 42.5 L143.8 39.2 L140.2 36.1 L136.3 33.3 L132.3 30.8 L128.2 28.6 L123.9 26.7M129.6 170.7Q135.6 165.3 133.2 157.6Q127.2 163.0 129.6 170.7ZM129.6 170.7Q135.0 176.7 142.7 174.3Q137.3 168.3 129.6 170.7ZM145.0 159.8Q149.2 153.2 145.0 146.6Q140.8 153.2 145.0 159.8ZM145.0 159.8Q151.6 164.0 158.2 159.8Q151.6 155.5 145.0 159.8ZM157.3 144.7Q159.7 137.5 154.1 132.4Q151.8 139.6 157.3 144.7ZM157.3 144.7Q164.5 147.1 169.7 141.5Q162.5 139.2 157.3 144.7ZM165.8 126.7Q166.3 119.4 159.9 115.9Q159.4 123.2 165.8 126.7ZM165.8 126.7Q173.1 127.2 176.6 120.8Q169.3 120.3 165.8 126.7ZM169.7 106.8Q168.6 99.8 161.7 98.0Q162.9 105.0 169.7 106.8ZM169.7 106.8Q176.7 105.6 178.5 98.8Q171.6 100.0 169.7 106.8ZM168.9 86.5Q166.3 80.2 159.5 80.0Q162.1 86.3 168.9 86.5ZM168.9 86.5Q175.2 83.8 175.4 77.0Q169.1 79.6 168.9 86.5ZM163.4 67.0Q159.5 61.8 153.1 63.2Q157.0 68.4 163.4 67.0ZM163.4 67.0Q168.7 63.1 167.3 56.7Q162.1 60.6 163.4 67.0ZM153.6 49.9Q148.7 45.9 143.0 48.7Q148.0 52.7 153.6 49.9ZM153.6 49.9Q157.6 44.9 154.8 39.3Q150.8 44.2 153.6 49.9ZM140.2 36.1Q134.6 33.7 130.1 37.7Q135.6 40.1 140.2 36.1ZM140.2 36.1Q142.6 30.5 138.6 26.0Q136.1 31.6 140.2 36.1Z'
const RAMITA = 'M10.0 28.0 L12.1 27.6 L14.3 27.2 L16.4 26.7 L18.5 26.3 L20.7 25.9 L22.8 25.5 L24.9 25.1 L27.1 24.7 L29.2 24.4 L31.3 24.0 L33.5 23.6 L35.6 23.3 L37.7 23.0 L39.9 22.6 L42.0 22.3 L44.1 22.1 L46.3 21.8 L48.4 21.5 L50.5 21.3 L52.7 21.1 L54.8 20.9 L56.9 20.7 L59.1 20.5 L61.2 20.4 L63.3 20.3 L65.5 20.2 L67.6 20.1 L69.7 20.0 L71.9 20.0 L74.0 20.0 L76.1 20.0 L78.3 20.0 L80.4 20.1 L82.5 20.2 L84.7 20.3 L86.8 20.4 L88.9 20.5 L91.1 20.7 L93.2 20.9 L95.3 21.1 L97.5 21.3 L99.6 21.5 L101.7 21.8 L103.9 22.1 L106.0 22.3 L108.1 22.6 L110.3 23.0 L112.4 23.3 L114.5 23.6 L116.7 24.0 L118.8 24.4 L120.9 24.7 L123.1 25.1 L125.2 25.5 L127.3 25.9 L129.5 26.3 L131.6 26.7 L133.7 27.2 L135.9 27.6 L138.0 28.0M26.0 24.9Q34.3 23.1 36.1 14.8Q27.8 16.6 26.0 24.9ZM26.0 24.9Q27.8 33.3 36.1 35.1Q34.3 26.8 26.0 24.9ZM42.0 22.3Q49.9 20.6 51.7 12.7Q43.7 14.4 42.0 22.3ZM42.0 22.3Q43.7 30.3 51.7 32.0Q49.9 24.1 42.0 22.3ZM58.0 20.6Q65.6 19.0 67.2 11.4Q59.7 13.1 58.0 20.6ZM58.0 20.6Q59.7 28.2 67.2 29.8Q65.6 22.3 58.0 20.6ZM74.0 20.0Q81.2 18.4 82.8 11.2Q75.6 12.8 74.0 20.0ZM74.0 20.0Q75.6 27.2 82.8 28.8Q81.2 21.6 74.0 20.0ZM90.0 20.6Q96.8 19.1 98.3 12.3Q91.5 13.8 90.0 20.6ZM90.0 20.6Q91.5 27.4 98.3 28.9Q96.8 22.1 90.0 20.6ZM106.0 22.3Q112.4 20.9 113.8 14.5Q107.4 15.9 106.0 22.3ZM106.0 22.3Q107.4 28.8 113.8 30.2Q112.4 23.8 106.0 22.3ZM122.0 24.9Q128.0 23.6 129.4 17.6Q123.3 18.9 122.0 24.9ZM122.0 24.9Q123.3 31.0 129.4 32.3Q128.0 26.3 122.0 24.9ZM138.0 28.0Q142.9 30.6 147.8 28.0Q142.9 25.4 138.0 28.0Z'
const ESQUINA = 'M10.0 28.0 L12.1 28.4 L14.3 28.8 L16.4 29.3 L18.5 29.7 L20.7 30.1 L22.8 30.5 L24.9 30.9 L27.1 31.3 L29.2 31.6 L31.3 32.0 L33.5 32.4 L35.6 32.7 L37.7 33.0 L39.9 33.4 L42.0 33.7 L44.1 33.9 L46.3 34.2 L48.4 34.5 L50.5 34.7 L52.7 34.9 L54.8 35.1 L56.9 35.3 L59.1 35.5 L61.2 35.6 L63.3 35.7 L65.5 35.8 L67.6 35.9 L69.7 36.0 L71.9 36.0 L74.0 36.0 L76.1 36.0 L78.3 36.0 L80.4 35.9 L82.5 35.8 L84.7 35.7 L86.8 35.6 L88.9 35.5 L91.1 35.3 L93.2 35.1 L95.3 34.9 L97.5 34.7 L99.6 34.5 L101.7 34.2 L103.9 33.9 L106.0 33.7 L108.1 33.4 L110.3 33.0 L112.4 32.7 L114.5 32.4 L116.7 32.0 L118.8 31.6 L120.9 31.3 L123.1 30.9 L125.2 30.5 L127.3 30.1 L129.5 29.7 L131.6 29.3 L133.7 28.8 L135.9 28.4 L138.0 28.0M26.0 31.1Q29.2 38.9 37.7 39.3Q34.5 31.4 26.0 31.1ZM26.0 31.1Q34.5 30.7 37.7 22.8Q29.2 23.2 26.0 31.1ZM42.0 33.7Q45.1 41.2 53.2 41.5Q50.1 34.0 42.0 33.7ZM42.0 33.7Q50.1 33.3 53.2 25.8Q45.1 26.1 42.0 33.7ZM58.0 35.4Q60.9 42.5 68.7 42.9Q65.7 35.7 58.0 35.4ZM58.0 35.4Q65.7 35.1 68.7 27.9Q60.9 28.2 58.0 35.4ZM74.0 36.0Q76.8 42.8 84.1 43.1Q81.3 36.3 74.0 36.0ZM74.0 36.0Q81.3 35.7 84.1 28.9Q76.8 29.2 74.0 36.0ZM90.0 35.4Q92.6 41.8 99.6 42.1Q97.0 35.7 90.0 35.4ZM90.0 35.4Q97.0 35.1 99.6 28.7Q92.6 29.0 90.0 35.4ZM106.0 33.7Q108.5 39.7 115.1 40.0Q112.6 33.9 106.0 33.7ZM106.0 33.7Q112.6 33.4 115.1 27.3Q108.5 27.6 106.0 33.7ZM122.0 31.1Q124.4 36.8 130.5 37.0Q128.2 31.3 122.0 31.1ZM122.0 31.1Q128.2 30.8 130.5 25.1Q124.4 25.3 122.0 31.1ZM138.0 28.0Q142.9 30.6 147.8 28.0Q142.9 25.4 138.0 28.0Z'
const RAMITA_PAR = 'M160.0 28.0 L162.1 27.6 L164.3 27.2 L166.4 26.7 L168.5 26.3 L170.7 25.9 L172.8 25.5 L174.9 25.1 L177.1 24.7 L179.2 24.4 L181.3 24.0 L183.5 23.6 L185.6 23.3 L187.7 23.0 L189.9 22.6 L192.0 22.3 L194.1 22.1 L196.3 21.8 L198.4 21.5 L200.5 21.3 L202.7 21.1 L204.8 20.9 L206.9 20.7 L209.1 20.5 L211.2 20.4 L213.3 20.3 L215.5 20.2 L217.6 20.1 L219.7 20.0 L221.9 20.0 L224.0 20.0 L226.1 20.0 L228.3 20.0 L230.4 20.1 L232.5 20.2 L234.7 20.3 L236.8 20.4 L238.9 20.5 L241.1 20.7 L243.2 20.9 L245.3 21.1 L247.5 21.3 L249.6 21.5 L251.7 21.8 L253.9 22.1 L256.0 22.3 L258.1 22.6 L260.3 23.0 L262.4 23.3 L264.5 23.6 L266.7 24.0 L268.8 24.4 L270.9 24.7 L273.1 25.1 L275.2 25.5 L277.3 25.9 L279.5 26.3 L281.6 26.7 L283.7 27.2 L285.9 27.6 L288.0 28.0M176.0 24.9Q184.3 23.1 186.1 14.8Q177.8 16.6 176.0 24.9ZM176.0 24.9Q177.8 33.3 186.1 35.1Q184.3 26.8 176.0 24.9ZM192.0 22.3Q199.9 20.6 201.7 12.7Q193.7 14.4 192.0 22.3ZM192.0 22.3Q193.7 30.3 201.7 32.0Q199.9 24.1 192.0 22.3ZM208.0 20.6Q215.6 19.0 217.2 11.4Q209.7 13.1 208.0 20.6ZM208.0 20.6Q209.7 28.2 217.2 29.8Q215.6 22.3 208.0 20.6ZM224.0 20.0Q231.2 18.4 232.8 11.2Q225.6 12.8 224.0 20.0ZM224.0 20.0Q225.6 27.2 232.8 28.8Q231.2 21.6 224.0 20.0ZM240.0 20.6Q246.8 19.1 248.3 12.3Q241.5 13.8 240.0 20.6ZM240.0 20.6Q241.5 27.4 248.3 28.9Q246.8 22.1 240.0 20.6ZM256.0 22.3Q262.4 20.9 263.8 14.5Q257.4 15.9 256.0 22.3ZM256.0 22.3Q257.4 28.8 263.8 30.2Q262.4 23.8 256.0 22.3ZM272.0 24.9Q278.0 23.6 279.4 17.6Q273.3 18.9 272.0 24.9ZM272.0 24.9Q273.3 31.0 279.4 32.3Q278.0 26.3 272.0 24.9ZM288.0 28.0Q292.9 30.6 297.8 28.0Q292.9 25.4 288.0 28.0Z'

export const Anillos = ({ className }) => (
  <Deco viewBox="24 12 72 52" className={className}>
    <g className="ed-anillo ed-anillo--izq">
      <circle cx="48" cy="40" r="22" />
    </g>
    <g className="ed-anillo ed-anillo--der">
      <circle cx="72" cy="40" r="22" />
      <path d={ANILLOS} />
    </g>
  </Deco>
)

export const DivisorAnillos = ({ className }) => (
  <Deco viewBox="0 6 320 28" className={className} grosor={1}>
    <path className="ed-divisor__linea ed-divisor__linea--izq" d="M0 20H112" />
    <path className="ed-divisor__linea ed-divisor__linea--der" d="M208 20H320" />
    <circle className="ed-divisor__anillo ed-divisor__anillo--izq" cx="148" cy="20" r="11" />
    <circle className="ed-divisor__anillo ed-divisor__anillo--der" cx="172" cy="20" r="11" />
  </Deco>
)

export const Corona = ({ className }) => (
  <Deco viewBox="18 22 164 160" className={`ed-deco--trazo ${className ?? ''}`}>
    <path pathLength="1" d={CORONA} />
  </Deco>
)

export const Ramita = ({ className }) => (
  <Deco viewBox="8 9 142 28" className={`ed-deco--trazo ${className ?? ''}`}>
    <path pathLength="1" d={RAMITA} />
  </Deco>
)

export const RamitaEsquina = ({ className }) => (
  <Deco viewBox="8 19 142 26" className={`ed-deco--trazo ${className ?? ''}`}>
    <path pathLength="1" d={ESQUINA} />
  </Deco>
)

// Las dos ramitas, una a cada lado de lo que se le pase adentro
export const RamitasPar = ({ className = '', children }) => (
  <span className={`ed-par ${className}`}>
    <Deco viewBox="20 9 142 28" className="ed-deco--trazo">
      <path pathLength="1" d={RAMITA_PAR} transform="translate(320 0) scale(-1 1)" />
    </Deco>
    {children}
    <Deco viewBox="158 9 142 28" className="ed-deco--trazo">
      <path pathLength="1" d={RAMITA_PAR} />
    </Deco>
  </span>
)
