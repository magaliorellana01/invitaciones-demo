import { useCopiar } from '../../../comun/useCopiar.js'
import { Regalo } from '../Adornos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="az-regalos" funciones={funciones}>
      <div data-aparece>
        <Regalo className={`az-icono${funciones?.iconosAnimados ? ' az-traza' : ''}`} />
      </div>
      <h2 className="az-titulo">{textos.regalos}</h2>
      <p className="az-chico az-regalos__texto">{evento.fraseRegalos}</p>
      {funciones?.regaloDinero && (
        <>
          <RegaloDinero evento={evento} texto={textos.regaloDinero} />
          <p className="az-chico az-regalos__transferencia">{textos.transferencia}</p>
        </>
      )}
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="az-regalos__dato">
          <p className="az-regalos__nombre">{nombre}</p>
          <p className="az-regalos__valor">{valor}</p>
          <button type="button" className="az-copiar" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : textos.copiar}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p className="az-chico">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="az-chico">No se pudo copiar: copialo a mano.</p>}
      <span className="az-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {assets.ramito && <img className="az-ramito az-ramo" data-aparece src={assets.ramito} alt="" width="520" height="240" loading="lazy" decoding="async" />}
    </Seccion>
  )
}
