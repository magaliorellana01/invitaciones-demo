import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import { Corazon } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Historia.css'

// Fotos del tema que ocupan el lugar de las propias hasta que existan assets/historia-N.webp
const PROVISORIAS = ['pareja', 'lugar', 'anillos']

export default function Historia({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="at-s at-historia" ref={raiz}>
      <Rasgado tema={tema} n={1} />
      <div data-aparece>
        <Titulo>{tema.textos.historiaTitulo}</Titulo>
        <p className="at-p">{tema.textos.historia}</p>
        {evento.fotosDeEjemplo && <p className="at-eb">Fotos de ejemplo</p>}
      </div>
      {evento.galeria.slice(0, PROVISORIAS.length).map((f, i) => {
        const propia = tema.assets[`historia-${i + 1}`]
        const foto = PROVISORIAS[i]
        return (
          <figure key={f.texto} className={`at-historia__foto at-historia__foto--${foto}`} data-aparece>
            <img src={propia ?? tema.assets[foto]} alt={propia ? f.alt : `Imagen de ejemplo: ${f.texto}`} loading="lazy" decoding="async" />
            {/* la nota a mano va debajo de la primera */}
            {i === 0 && (
              <figcaption className="at-nota">
                {f.texto} <Corazon />
              </figcaption>
            )}
          </figure>
        )
      })}
      <Rasgado tema={tema} n={2} espejado />
    </section>
  )
}
