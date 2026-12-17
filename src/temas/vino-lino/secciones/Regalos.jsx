import { useState } from 'react'
import { useCopiar } from '../../../comun/useCopiar.js'
import { Separador, TarjetaPunta } from '../Adornos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

export default function Regalos({ evento, tema, funciones }) {
  const [abierto, setAbierto] = useState(false)
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase={`vl-regalos${funciones?.regaloDinero ? ' vl-regalos--dinero' : ''}`} funciones={funciones}>
      <Separador className="vl-corte" />
      <TarjetaPunta className="vl-regalos__tarjeta">
        <h2 className="vl-subtitulo">{textos.regalos}</h2>
        {funciones?.regaloDinero ? (
          <>
            <RegaloDinero evento={evento} texto={textos.regaloDinero} />
            <p className="vl-dinero__transferencia">{textos.transferencia}</p>
          </>
        ) : (
          <p className="vl-regalos__frase">{textos.regaloFrase}</p>
        )}
        <button type="button" className="vl-btn" aria-expanded={abierto} aria-controls="vl-datos-regalo" onClick={() => setAbierto(!abierto)}>
          {abierto ? textos.ocultarDatos : textos.verDatos}
        </button>
        <div id="vl-datos-regalo" hidden={!abierto}>
          {datos.map(([nombre, valor]) => (
            <div key={nombre} className="vl-regalos__dato">
              <p className="vl-regalos__nombre">{nombre}</p>
              <p>{valor}</p>
              <button type="button" className="vl-btn vl-btn--chico" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
                {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
              </button>
            </div>
          ))}
          <p>Titular: {evento.titularAlias}</p>
          {aviso && !aviso.ok && <p>No se pudo copiar: copialo a mano.</p>}
        </div>
        <span className="vl-solo-lector" role="status">
          {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
        </span>
      </TarjetaPunta>
      {assets['flores-rama'] && <img className="vl-flores vl-regalos__flores" src={assets['flores-rama']} alt="" loading="lazy" decoding="async" />}
    </Seccion>
  )
}
