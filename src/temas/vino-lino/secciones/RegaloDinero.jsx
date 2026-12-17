import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import DialogoDemo from './DialogoDemo.jsx'
import './pro.css'

// Regalo en dinero (plan Pro), dentro de la tarjeta de Regalo: en la demo no se cobra nada
export default function RegaloDinero({ evento, texto }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <div className="vl-dinero">
      <p>{texto}</p>
      <div className="vl-dinero__montos" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="vl-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="vl-campo">
        <label className="vl-solo-lector" htmlFor="vl-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="vl-otro-monto"
          ref={campoOtro}
          className="vl-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'vl-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="vl-monto-error" className="vl-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="vl-campo">
        <label className="vl-solo-lector" htmlFor="vl-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="vl-mensaje-regalo" className="vl-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="vl-btn" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="vl-dinero__gracias" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="vl-botones">
            <button type="button" className="vl-btn" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="vl-btn" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="vl-botones">
            <button type="button" className="vl-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </div>
  )
}
