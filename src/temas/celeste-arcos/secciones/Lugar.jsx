const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Foto del lugar con la tarjeta blanca "Ubicación" que la solapa. Si la ceremonia y la fiesta son en el mismo lugar,
// un solo bloque; si no, los dos.
export default function Lugar({ evento, tema }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const bloques = mismoLugar
    ? [{ titulo: textos.ubicacion, lugar: recepcion }]
    : [
        { titulo: textos.ceremonia, lugar: ceremonia },
        { titulo: textos.recepcion, lugar: recepcion },
      ]

  return (
    <section className="ca-lugar">
      {assets.lugar && <img className="ca-lugar__foto" src={assets.lugar} alt="" width="864" height="1152" loading="lazy" decoding="async" />}
      <div className="ca-lugar__tarjeta">
        {bloques.map(({ titulo, lugar }) => (
          <div key={titulo} className="ca-lugar__bloque">
            <h2 className="ca-caligrafia ca-caligrafia--titulo">{titulo}</h2>
            <p className="ca-lugar__hora">{lugar.hora} hs</p>
            <p className="ca-lugar__nombre">{lugar.lugar}</p>
            <p className="ca-lugar__direccion">{[lugar.direccion, lugar.localidad].filter(Boolean).join(', ')}</p>
            <a className="ca-boton" href={lugar.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${lugar.lugar} (se abre en una pestaña nueva)`}>
              {textos.verUbicacion}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
