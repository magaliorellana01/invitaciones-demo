import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import DialogoDemo from './DialogoDemo.jsx'

// Regalo en dinero (plan Pro), dentro del bloque negro de Detalles: en la demo no se cobra nada
export default function RegaloDinero({ evento, texto }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <div className="ed-dinero">
      <p>{texto}</p>
      <div className="ed-dinero__montos" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="ed-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="ed-campo">
        <label className="ed-solo-lector" htmlFor="ed-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="ed-otro-monto"
          ref={campoOtro}
          className="ed-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'ed-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="ed-monto-error" className="ed-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="ed-campo">
        <label className="ed-solo-lector" htmlFor="ed-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="ed-mensaje-regalo" className="ed-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="ed-boton ed-dinero__pagar" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p role="status">{pagado && '¡Gracias por tu regalo!'}</p>

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="ed-botones">
            <button type="button" className="ed-boton ed-boton--lleno" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="ed-boton" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="ed-botones">
            <button type="button" className="ed-boton" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </div>
  )
}
