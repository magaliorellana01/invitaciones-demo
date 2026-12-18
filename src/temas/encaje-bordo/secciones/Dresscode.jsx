import Adorno from './Adorno.jsx'
import { IconoTraje, IconoVestido } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

const ICONOS = { traje: IconoTraje, vestido: IconoVestido }

// Dress code: título, texto y las muestras de color con forma de arco. Con funciones.iconosDressCode suma los íconos de traje y vestido.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  const vestimenta = evento.dressCode?.vestimenta ?? []
  return (
    <Seccion clase="eb-dresscode" id="eb-dresscode" funciones={funciones}>
      <h2 className="eb-titulo">{textos.vestimenta}</h2>
      <p className="eb-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      {evento.dressCode?.texto && <p className="eb-dresscode__estilo">{evento.dressCode.texto}</p>}
      {funciones?.iconosDressCode && (
        <ul className="eb-siluetas" data-aparece>
          {vestimenta.map((v) => {
            const Icono = ICONOS[v.icono]
            return (
              <li key={v.nombre}>
                {Icono && <Icono />}
                <span>{v.nombre}</span>
                <span className="eb-solo-lector">: {v.detalle}</span>
              </li>
            )
          })}
        </ul>
      )}
      <ul className="eb-muestras">
        {paletaDressCode.map(({ variable, nombre }, i) => (
          <li key={variable} data-aparece style={{ '--eb-turno': i }}>
            <span className="eb-muestra" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="eb-muestras__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
      {evento.dressCode?.nota && <p className="eb-chico">{evento.dressCode.nota}</p>}
      <Adorno recorte="relicario" assets={assets} clase="eb-adorno--relicario" />
    </Seccion>
  )
}
