import { IconoTraje, IconoVestido } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

const ICONOS = { traje: IconoTraje, vestido: IconoVestido }

// Dress code: foto horizontal, título, texto y los 5 círculos de la paleta.
// Con funciones.iconosDressCode suma los íconos de traje y vestido debajo del texto.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  const vestimenta = evento.dressCode?.vestimenta ?? []

  return (
    <Seccion base="" clase="ca-dresscode" funciones={funciones}>
      {assets.parejaRecorte && <img className="ca-dresscode__foto" data-aparece src={assets.parejaRecorte} alt="" width="864" height="518" loading="lazy" decoding="async" />}
      <div className="ca-dresscode__cuerpo">
        <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.vestimenta}</h2>
        <p>{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
        {funciones?.iconosDressCode && (
          <ul className="ca-siluetas">
            {vestimenta.map((v) => {
              const Icono = ICONOS[v.icono]
              return (
                <li key={v.nombre}>
                  {Icono && <Icono />}
                  <span>{v.nombre}</span>
                  <span className="ca-solo-lector">: {v.detalle}</span>
                </li>
              )
            })}
          </ul>
        )}
        <ul className="ca-colores" data-aparece>
          {paletaDressCode.map(({ variable, nombre }, i) => (
            <li key={variable} style={{ background: `var(${variable})`, '--ca-turno': i }} role="img" aria-label={nombre} title={nombre} />
          ))}
        </ul>
      </div>
    </Seccion>
  )
}
