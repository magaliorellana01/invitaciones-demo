import { useEffect, useRef, useState } from 'react'
import Composicion from './Adornos.jsx'
import { APERTURA_SIMPLE_MS, RASGADO, RASGADO_TOTAL_MS, TROZOS } from './composicion.js'
import { Corazon } from './Dibujos.jsx'
import Rasgado from './Rasgado.jsx'
import lienzo from './assets/lienzo.webp'
import trozo1 from './assets/trozo-1.webp'
import trozo2 from './assets/trozo-2.webp'
import trozo3 from './assets/trozo-3.webp'
import './Portada.css'

// Portada: un lienzo de lino en dos capas sobre la foto, que es el primer bloque de la invitación
// (la capa de la portada es transparente, ver tema.css). Contrato (ver README):
//   sin funciones.portadaAnimada: las dos mitades se corren a los costados
//   con funciones.portadaAnimada: "rasgar el lienzo" (tensión, rasgado, trozos y la frase que se escribe)
// Con prefers-reduced-motion la animada corre las mitades sin giro ni trozos, con la frase entera.
const SALTO_DESLIZAR = 40 // px en cualquier dirección para contar como deslizamiento
const IMAGENES_TROZOS = { 1: trozo1, 2: trozo2, 3: trozo3 }

// Copia exacta del primer bloque (ver secciones/Bienvenida.jsx) para poder animarlo: cuando la portada
// se desmonta, debajo queda el original en el mismo lugar. Si cambia uno, hay que cambiar el otro.
function FotoQueSeRevela({ tema }) {
  const renglones = tema.textos.foto
  const letras = renglones.join('').length
  // cada renglón se escribe a continuación del anterior, con un tiempo acorde a su largo
  const tiempos = renglones.map((linea, i) => ({
    '--at-desde': `${RASGADO.escrituraDesde + (RASGADO.escritura * renglones.slice(0, i).join('').length) / letras}ms`,
    '--at-dura': `${(RASGADO.escritura * linea.length) / letras}ms`,
  }))

  return (
    <span className="at-heroe at-portada__foto" aria-hidden="true">
      <img className="at-heroe__foto" src={tema.assets.pareja} alt="" />
      <span className="at-heroe__velo" />
      <span className="at-heroe__frase">
        {renglones.map((linea, i) => (
          <span key={linea} style={tiempos[i]}>
            {linea}{' '}
          </span>
        ))}
        <Corazon />
      </span>
      <Rasgado tema={tema} n={1} lado="abajo" />
    </span>
  )
}

const VARIABLES = {
  '--at-apertura': `${APERTURA_SIMPLE_MS}ms`,
  '--at-tension': `${RASGADO.tension}ms`,
  '--at-rasgado': `${RASGADO.rasgado}ms`,
  '--at-desfase': `${RASGADO.desfase}ms`,
  '--at-zoom': `${RASGADO.zoom}ms`,
  '--at-zoom-desde': `${RASGADO.zoomDesde}ms`,
  '--at-corazon': `${RASGADO.corazon}ms`,
  '--at-corazon-desde': `${RASGADO.escrituraDesde + RASGADO.escritura}ms`,
}

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { assets, textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = setTimeout(onAbierta, animada && !reducido ? RASGADO_TOTAL_MS : APERTURA_SIMPLE_MS)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > SALTO_DESLIZAR) abrir()
  }

  const clases = ['at-portada']
  if (animada) clases.push('at-portada--animada')
  if (abriendo) clases.push('at-portada--abierta')

  return (
    <button
      type="button"
      className={clases.join(' ')}
      style={VARIABLES}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada && <FotoQueSeRevela tema={tema} />}
      {/* cerrado se ve la seda entera (sin unión); al tocar, en el mismo cuadro, pasan a verse las dos mitades,
          que ya están cargadas y dibujadas detrás */}
      <img className="at-portada__capa at-portada__capa--entera" src={lienzo} alt="" />
      <img className="at-portada__capa at-portada__capa--izq" src={assets['lienzo-izq']} alt="" />
      <img className="at-portada__capa at-portada__capa--der" src={assets['lienzo-der']} alt="" />
      {/* lo escrito y dibujado sobre la tela: la misma composición entera y en cada mitad, recortada a su lado.
          Llevan las clases de las capas, así se mueven exactamente con ellas */}
      {['entera', 'izq', 'der'].map((parte) => (
        <span key={parte} className={`at-portada__capa at-portada__capa--${parte} at-portada__dibujos`}>
          <Composicion evento={evento} textos={textos} invitado={invitado} />
        </span>
      ))}
      {animada &&
        TROZOS.map((t) => (
          <img
            key={t.imagen}
            className="at-portada__trozo"
            src={IMAGENES_TROZOS[t.imagen]}
            alt=""
            style={{ left: `${t.x}%`, top: `${t.y}%`, width: t.ancho, '--at-dx': `${t.dx}px`, '--at-dy': `${t.dy}cqh`, '--at-giro': `${t.giro}deg`, '--at-desde': `${t.desde}ms`, '--at-dura': `${t.dura}ms` }}
          />
        ))}
    </button>
  )
}
