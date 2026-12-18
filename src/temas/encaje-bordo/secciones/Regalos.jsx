import { useCopiar } from '../../../comun/useCopiar.js'
import Adorno from './Adorno.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import { IconoRegalo } from './Iconos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// Regalos sobre seda: título en crema y el marco de encaje ovalado con el texto, el alias y el CBU (con "Copiar")
export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="eb-regalos" id="eb-regalos" funciones={funciones} style={assets.seda ? { '--eb-seda': `url("${assets.seda}")` } : undefined}>
      <span className="eb-seda" aria-hidden="true" />
      <h2 className="eb-regalos__titulo">{textos.regalos}</h2>
      <div className="eb-marco" data-aparece>
        {assets.marcoOvaloSombra && <img className="eb-marco__sombra" src={assets.marcoOvaloSombra} alt="" aria-hidden="true" width="720" height="901" />}
        <span className="eb-marco__fondo" aria-hidden="true" />
        {assets.marcoOvalo && <img className="eb-marco__img" src={assets.marcoOvalo} alt="" width="640" height="821" />}
        <div className="eb-marco__contenido">
          <p>{evento.fraseRegalos}</p>
          {datos.map(([nombre, valor]) => (
            <div key={nombre} className="eb-dato">
              <p className="eb-dato__nombre">{nombre}</p>
              <p className="eb-dato__valor">{valor}</p>
              <button type="button" className="eb-boton eb-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
                {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : textos.copiar}
              </button>
            </div>
          ))}
          {evento.titularAlias && <p className="eb-dato__titular">Titular: {evento.titularAlias}</p>}
          {aviso && !aviso.ok && <p>No se pudo copiar: copialo a mano.</p>}
          <span className="eb-solo-lector" role="status">
            {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
          </span>
        </div>
      </div>
      {funciones?.regaloDinero && (
        <div className="eb-tarjeta-claro eb-regalos__dinero" data-aparece>
          <IconoAnimado icono={IconoRegalo} funciones={funciones} />
          <RegaloDinero evento={evento} texto={textos.regaloDinero} />
        </div>
      )}
      <Adorno recorte="cisnes" assets={assets} clase="eb-adorno--cisnes" />
    </Seccion>
  )
}
