import { useCopiar } from '../../../comun/useCopiar.js'
import { IconoRegalo } from '../Adornos.jsx'
import Panel from './Panel.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Deseos": panel celeste con arco con los regalos (alias y CBU) y los pedidos de la fiesta, y la glorieta debajo
export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)
  const pedidos = evento.pedidos ?? textos.pedidos

  return (
    <>
      <Panel clase="ca-deseos" funciones={funciones}>
        {funciones?.iconosAnimados && (
          <div data-aparece>
            <IconoRegalo className="ca-icono ca-traza" />
          </div>
        )}
        <h2 className="ca-caligrafia">{textos.deseos}</h2>
        <p className="ca-deseos__texto">{evento.fraseRegalos}</p>
        {funciones?.regaloDinero && (
          <>
            <RegaloDinero evento={evento} texto={textos.regaloDinero} />
            <p className="ca-chico ca-deseos__transferencia">{textos.transferencia}</p>
          </>
        )}
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="ca-deseos__dato">
            <p className="ca-deseos__nombre">{nombre}</p>
            <p>{valor}</p>
            <button type="button" className="ca-copiar" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
              {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : textos.copiar}
            </button>
          </div>
        ))}
        {evento.titularAlias && <p className="ca-deseos__texto">Titular: {evento.titularAlias}</p>}
        {aviso && !aviso.ok && <p className="ca-deseos__texto">No se pudo copiar: copialo a mano.</p>}
        <span className="ca-solo-lector" role="status">
          {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
        </span>
        {pedidos.map((p) => (
          <p key={p} className="ca-deseos__texto ca-deseos__pedido">
            {p}
          </p>
        ))}
      </Panel>
      {assets.glorieta && (
        <Seccion como="div" base="" funciones={funciones}>
          <img className="ca-glorieta" data-aparece src={assets.glorieta} alt="" width="720" height="862" loading="lazy" decoding="async" />
        </Seccion>
      )}
    </>
  )
}
