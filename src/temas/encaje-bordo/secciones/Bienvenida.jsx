import Collage from './Collage.jsx'
import Adorno from './Adorno.jsx'
import Filete from './Filete.jsx'

// Tapa (collage) y, debajo, el texto de invitación con un adorno fino
export default function Bienvenida({ evento, tema }) {
  const { textos } = tema
  return (
    <>
      <section className="eb-tapa" id="eb-tapa">
        <Collage evento={evento} tema={tema} />
      </section>
      <section className="eb-s eb-bienvenida" id="eb-bienvenida">
        <Filete />
        <h2 className="eb-titulo">{textos.bienvenidos}</h2>
        <p className="eb-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        <Filete />
        <Adorno recorte="marcoOvalo" assets={tema.assets} foto clase="eb-adorno--ovalo" />
      </section>
    </>
  )
}
