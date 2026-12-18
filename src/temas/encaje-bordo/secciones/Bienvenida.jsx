import Adorno from './Adorno.jsx'
import Collage from './Collage.jsx'
import Filete from './Filete.jsx'
import Pases from './Pases.jsx'
import Seccion from './Seccion.jsx'

// Tapa (collage) y, debajo, el texto de invitación con un adorno fino
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <>
      <Seccion base="eb-tapa" id="eb-tapa" funciones={funciones}>
        <Collage evento={evento} tema={tema} />
      </Seccion>
      <Seccion clase="eb-bienvenida" id="eb-bienvenida" funciones={funciones}>
        <Filete />
        <h2 className="eb-titulo">{textos.bienvenidos}</h2>
        <p className="eb-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        <Filete />
        <Adorno recorte="marcoOvalo" assets={tema.assets} foto clase="eb-adorno--ovalo" />
      </Seccion>
      {funciones?.invitadoPersonal && <Pases evento={evento} tema={tema} funciones={funciones} />}
    </>
  )
}
