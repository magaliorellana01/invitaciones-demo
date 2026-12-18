import { MarcoAbierto } from '../Adornos.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Lugar({ evento, tema }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento

  return (
    <section className="ed-s ed-lugar">
      <h2 className="ed-titulo">{textos.lugar}</h2>
      <p>{recepcion.localidad}</p>
      <p className="ed-lugar__nombre">{recepcion.lugar}</p>
      <p>a las {recepcion.hora}</p>

      <MarcoAbierto className="ed-lugar__marco">
        {assets.lugar && <img className="ed-lugar__foto" src={assets.lugar} alt="La carpa de la fiesta iluminada entre los árboles" loading="lazy" decoding="async" />}
        <a className="ed-pildora" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.comoLlegar}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
          {textos.comoLlegar}
        </a>
      </MarcoAbierto>

      <p className="ed-lugar__ceremonia">
        {textos.ceremonia} a las {ceremonia.hora} en {ceremonia.lugar}, {ceremonia.localidad}.
      </p>
      <a className="ed-enlace" href={ceremonia.mapsUrl} {...externo} aria-label={`${textos.mapaCeremonia}: ${ceremonia.lugar} (se abre en una pestaña nueva)`}>
        {textos.mapaCeremonia}
      </a>
    </section>
  )
}
