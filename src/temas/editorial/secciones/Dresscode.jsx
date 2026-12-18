import { DivisorAnillos } from '../Adornos.jsx'
import { Traje, Vestido } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

const ICONOS = { traje: Traje, vestido: Vestido }

export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  // primero ellos y después ellas, en texto
  const vestimenta = [...(evento.dressCode.vestimenta ?? [])].reverse()

  return (
    <Seccion clase="ed-dresscode" funciones={funciones}>
      <div data-aparece>
        <DivisorAnillos className="ed-divisor" />
      </div>
      <div className="ed-dresscode__cabeza" data-aparece>
        <h2 className="ed-dresscode__titulo">{textos.dressCode}</h2>
        {assets.escalera && (
          <span className="ed-dresscode__ventana ed-enfoca">
            <img className="ed-dresscode__foto" src={assets.escalera} alt="Los novios subiendo una escalera de la mano" loading="lazy" decoding="async" />
          </span>
        )}
      </div>
      <p className="ed-dresscode__paleta">{textos.paleta}</p>
      <div data-aparece>
        <ul className="ed-colores">
          {paletaDressCode.map(({ variable, nombre }, i) => (
            <li key={variable} style={{ background: `var(${variable})`, '--ed-turno': i }} role="img" aria-label={nombre} title={nombre} />
          ))}
        </ul>
      </div>
      <p className="ed-dresscode__texto">{textos.dressCodeTexto}</p>
      {funciones?.iconosDressCode ? (
        <ul className="ed-vestimenta">
          {vestimenta.map((v) => {
            const Icono = ICONOS[v.icono]
            return (
              <li key={v.nombre}>
                {Icono && <Icono tam={52} />}
                Para {v.nombre.toLowerCase()}: {v.detalle}
              </li>
            )
          })}
        </ul>
      ) : (
        vestimenta.map((v) => (
          <p key={v.nombre}>
            Para {v.nombre.toLowerCase()}: {v.detalle}
          </p>
        ))
      )}
    </Seccion>
  )
}
