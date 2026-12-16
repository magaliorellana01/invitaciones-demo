import { pesos } from '../../../comun/formato.js'
import { useCopiar } from '../../../comun/useCopiar.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Titulo from '../Titulo.jsx'
import DialogoDemo from './DialogoDemo.jsx'
import Seccion from './Seccion.jsx'

// Alias y CBU, cada uno con su botón para copiar (los 3 planes)
function Transferencia({ evento }) {
  const { aviso, copiar } = useCopiar()
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <>
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="at-regalos__dato">
          <p className="at-eb">{nombre}</p>
          <p className="at-regalos__valor">{valor}</p>
          <button type="button" className="at-btn at-btn--borde" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
          </button>
        </div>
      ))}
      <p className="at-p">Titular: {evento.titularAlias}</p>
      <span className="at-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {aviso && !aviso.ok && <p className="at-error">No se pudo copiar: copialo a mano.</p>}
    </>
  )
}

// Regalo en dinero (plan Pro): en la demo no se cobra nada
function RegaloDinero({ evento }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <>
      <p className="at-p">Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.</p>
      <div className="at-fila" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="at-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="at-campo">
        <label className="at-solo-lector" htmlFor="at-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="at-otro-monto"
          ref={campoOtro}
          className="at-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'at-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="at-monto-error" className="at-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="at-campo">
        <label className="at-solo-lector" htmlFor="at-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="at-mensaje-regalo" className="at-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="at-btn" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="at-p" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>
      <p className="at-p">O por transferencia:</p>

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="at-botones">
            <button type="button" className="at-btn" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="at-btn at-btn--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="at-botones">
            <button type="button" className="at-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </>
  )
}

export default function Regalos({ evento, funciones }) {
  return (
    <Seccion clase="at-regalos" funciones={funciones}>
      <Titulo>Regalos</Titulo>
      {funciones?.regaloDinero ? <RegaloDinero evento={evento} /> : <p className="at-p">{evento.fraseRegalos}</p>}
      <Transferencia evento={evento} />
    </Seccion>
  )
}
