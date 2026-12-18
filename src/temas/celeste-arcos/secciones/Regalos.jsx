import { useCopiar } from '../../../comun/useCopiar.js'

// "Deseos": panel celeste con arco con los regalos (alias y CBU) y los pedidos de la fiesta, y la glorieta debajo
export default function Regalos({ evento, tema }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)
  const pedidos = evento.pedidos ?? textos.pedidos

  return (
    <>
      <section className="ca-panel ca-deseos">
        <h2 className="ca-caligrafia">{textos.deseos}</h2>
        <p>{evento.fraseRegalos}</p>
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="ca-deseos__dato">
            <p className="ca-deseos__nombre">{nombre}</p>
            <p>{valor}</p>
            <button type="button" className="ca-copiar" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
              {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : textos.copiar}
            </button>
          </div>
        ))}
        {evento.titularAlias && <p>Titular: {evento.titularAlias}</p>}
        {aviso && !aviso.ok && <p>No se pudo copiar: copialo a mano.</p>}
        <span className="ca-solo-lector" role="status">
          {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
        </span>
        {pedidos.map((p) => (
          <p key={p} className="ca-deseos__pedido">
            {p}
          </p>
        ))}
      </section>
      {assets.glorieta && <img className="ca-glorieta" src={assets.glorieta} alt="" width="720" height="862" loading="lazy" decoding="async" />}
    </>
  )
}
