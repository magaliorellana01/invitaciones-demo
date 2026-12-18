import Adorno from './Adorno.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Sobre seda: la tarjeta ornamental con el monograma y Ceremonia / Recepción (o un solo bloque "Ubicación")
export default function Lugar({ evento, tema }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento
  const [ia, ib] = evento.iniciales ?? evento.nombres.map((n) => n[0])
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const bloques = mismoLugar
    ? [{ titulo: textos.ubicacion, lugar: recepcion }]
    : [
        { titulo: textos.ceremonia, lugar: ceremonia },
        { titulo: textos.recepcion, lugar: recepcion },
      ]

  return (
    <section className="eb-s eb-lugar" id="eb-lugar" style={assets.seda ? { '--eb-seda': `url("${assets.seda}")` } : undefined}>
      <Adorno recorte="tiraFotos" assets={assets} clase="eb-adorno--tira" />
      <div className="eb-lugar__tarjeta">
        {assets.tarjetaOrnamental && (
          <>
            {assets.tarjetaOrnamentalSombra && <img className="eb-lugar__sombra" src={assets.tarjetaOrnamentalSombra} alt="" aria-hidden="true" width="840" height="1199" />}
            <img className="eb-lugar__fondo" src={assets.tarjetaOrnamental} alt="" width="760" height="1119" />
          </>
        )}
        <div className="eb-lugar__contenido">
          <p className="eb-lugar__monograma" aria-hidden="true">
            {ia}
            <i>&amp;</i>
            {ib}
          </p>
          {bloques.map(({ titulo, lugar }, i) => (
            <div key={titulo} className="eb-lugar__bloque">
              {i === 0 ? <h2 className="eb-lugar__titulo">{titulo}</h2> : <h3 className="eb-lugar__titulo">{titulo}</h3>}
              <p className="eb-lugar__nombre">{lugar.lugar}</p>
              <p>{[lugar.direccion, lugar.localidad].filter(Boolean).join(', ')}</p>
              <p className="eb-lugar__hora">{lugar.hora} hs</p>
            </div>
          ))}
          <a className="eb-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
            {textos.verUbicacion}
          </a>
        </div>
      </div>
    </section>
  )
}
