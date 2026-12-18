const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Hora y lugar. Si la ceremonia y la fiesta son en el mismo lugar se muestra un solo bloque
export default function Lugar({ evento, tema }) {
  const { textos } = tema
  const { ceremonia, recepcion } = evento
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const bloques = mismoLugar
    ? [{ titulo: textos.ceremoniaYRecepcion, lugar: recepcion, direccion: recepcion.direccion }]
    : [
        { titulo: textos.ceremonia, lugar: ceremonia, direccion: ceremonia.direccion },
        { titulo: textos.recepcion, lugar: recepcion, direccion: recepcion.direccion },
      ]

  return (
    <section className="az-s az-lugar">
      {bloques.map(({ titulo, lugar, direccion }) => (
        <div key={titulo} className="az-lugar__bloque">
          <p className="az-lugar__hora">{lugar.hora} hs</p>
          <h2 className="az-titulo">{titulo}</h2>
          <p className="az-lugar__nombre">{lugar.lugar}</p>
          <p className="az-lugar__direccion">{[direccion, lugar.localidad].filter(Boolean).join(', ')}</p>
          <a className="az-boton" href={lugar.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${lugar.lugar} (se abre en una pestaña nueva)`}>
            {textos.verUbicacion}
          </a>
        </div>
      ))}
    </section>
  )
}
