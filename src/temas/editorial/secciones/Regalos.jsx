import { useCopiar } from '../../../comun/useCopiar.js'
import { Ramita } from '../Adornos.jsx'
import { Regalo } from '../Iconos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="ed-regalos" funciones={funciones}>
      {funciones?.iconosAnimados && (
        <div data-aparece>
          <Regalo className="ed-icono" />
        </div>
      )}
      <div data-aparece>
        <Ramita className="ed-ramita" />
      </div>
      <h2 className="ed-regalos__titulo">{textos.regalos}</h2>
      <p>{textos.regaloTexto}</p>
      <p>{textos.regaloCierre}</p>
      {funciones?.regaloDinero && (
        <>
          <RegaloDinero evento={evento} texto={textos.regaloDinero} />
          <p className="ed-regalos__transferencia">{textos.transferencia}</p>
        </>
      )}
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="ed-regalos__dato">
          <p className="ed-regalos__nombre">{nombre}</p>
          <p>{valor}</p>
          <button type="button" className="ed-copiar" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p>Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p>No se pudo copiar: copialo a mano.</p>}
      <span className="ed-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
    </Seccion>
  )
}
