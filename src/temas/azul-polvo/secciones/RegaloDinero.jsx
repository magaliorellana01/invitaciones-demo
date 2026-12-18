import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'

// Regalo en dinero (Pro): en la demo no se cobra nada
export default function RegaloDinero({ evento, texto }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <div className="az-dinero">
      <p className="az-chico">{texto}</p>
      <div className="az-dinero__montos" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="az-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="az-campo">
        <label className="az-solo-lector" htmlFor="az-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="az-otro-monto"
          ref={campoOtro}
          className="az-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'az-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="az-monto-error" className="az-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="az-campo">
        <label className="az-solo-lector" htmlFor="az-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="az-mensaje-regalo" className="az-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="az-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="az-chico" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="az-chico">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="az-botones">
            <button type="button" className="az-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="az-boton az-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="az-chico">Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="az-botones">
            <button type="button" className="az-boton az-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
