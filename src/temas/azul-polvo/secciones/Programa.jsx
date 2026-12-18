import { IconoAnillos, IconoCena, IconoCoctel, IconoNotas, IconoReloj } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// ícono de cada actividad según lo que dice su texto
const ICONOS = [
  [/ceremonia|misa|civil/i, IconoAnillos],
  [/c[óo]ctel|brindis de bienvenida|recepci[óo]n/i, IconoCoctel],
  [/cena|almuerzo|comida/i, IconoCena],
  [/baile|fiesta|disco/i, IconoNotas],
]
const iconoDe = (texto) => ICONOS.find(([re]) => re.test(texto))?.[1] ?? IconoReloj

// Itinerario: línea de tiempo vertical con los horarios del evento, sobre acuarela celeste con el borde rasgado abajo
export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="az-programa" funciones={funciones}>
      <div className="az-programa__fondo" aria-hidden="true">
        {assets.acuarelaCeleste && <img className="az-programa__acuarela" src={assets.acuarelaCeleste} alt="" width="1080" height="760" loading="lazy" decoding="async" />}
        {assets.rasgadoAbajo && <img className="az-programa__rasgado" src={assets.rasgadoAbajo} alt="" width="1080" height="110" loading="lazy" decoding="async" />}
      </div>
      <h2 className="az-titulo az-programa__titulo">{textos.programa}</h2>
      <ol className="az-it" data-aparece>
        {(evento.programa ?? []).map(({ hora, texto }, i) => {
          const Icono = iconoDe(texto)
          return (
            <li key={texto} data-aparece style={{ '--az-turno': i }}>
              <Icono className="az-it__icono" />
              <span className="az-it__punto" aria-hidden="true" />
              <p className="az-it__texto">
                <time className="az-it__hora">{hora} hs</time>
                <span className="az-it__actividad">{texto}</span>
              </p>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
