import Adorno from './Adorno.jsx'

// Dress code: título, texto y las muestras de color con forma de arco (sin íconos)
export default function Dresscode({ evento, tema }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <section className="eb-s eb-dresscode" id="eb-dresscode">
      <h2 className="eb-titulo">{textos.vestimenta}</h2>
      <p className="eb-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      {evento.dressCode?.texto && <p className="eb-dresscode__estilo">{evento.dressCode.texto}</p>}
      <ul className="eb-muestras">
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="eb-muestra" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="eb-muestras__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
      {evento.dressCode?.nota && <p className="eb-chico">{evento.dressCode.nota}</p>}
      <Adorno recorte="relicario" assets={assets} clase="eb-adorno--relicario" />
    </section>
  )
}
