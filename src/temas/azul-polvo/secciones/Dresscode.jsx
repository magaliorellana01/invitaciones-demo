import { SiluetaTraje, SiluetaVestido } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

const SILUETAS = { traje: SiluetaTraje, vestido: SiluetaVestido }

// Con funciones.iconosDressCode suma las siluetas (ellos y ellas) debajo del código de vestimenta
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, paletaDressCode } = tema
  const vestimenta = evento.dressCode?.vestimenta ?? []

  return (
    <Seccion clase="az-dresscode" funciones={funciones}>
      <h2 className="az-titulo">{textos.vestimenta}</h2>
      <p className="az-dresscode__codigo">{evento.dressCode?.codigo ?? textos.codigoVestimenta}</p>
      {funciones?.iconosDressCode && (
        <ul className="az-siluetas">
          {[...vestimenta].reverse().map((v) => {
            const Silueta = SILUETAS[v.icono]
            return (
              <li key={v.nombre}>
                {Silueta && <Silueta />}
                <span className="az-solo-lector">
                  Para {v.nombre.toLowerCase()}: {v.detalle}
                </span>
              </li>
            )
          })}
        </ul>
      )}
      <ul className="az-colores" data-aparece>
        {paletaDressCode.map(({ variable, nombre }, i) => (
          <li key={variable} style={{ background: `var(${variable})`, '--az-turno': i }} role="img" aria-label={nombre} title={nombre} />
        ))}
      </ul>
      <p className="az-chico">{textos.dressCodeTexto}</p>
    </Seccion>
  )
}
