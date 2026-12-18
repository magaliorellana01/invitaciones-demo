import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'

// Regalo en dinero (Pro): en la demo no se cobra nada
export default function RegaloDinero({ evento, texto }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <div className="eb-dinero">
      <p className="eb-aviso">{texto}</p>
      <div className="eb-dinero__montos" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="eb-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="eb-campo">
        <label className="eb-solo-lector" htmlFor="eb-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="eb-otro-monto"
          ref={campoOtro}
          className="eb-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'eb-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="eb-monto-error" className="eb-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="eb-campo">
        <label className="eb-solo-lector" htmlFor="eb-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="eb-mensaje-regalo" className="eb-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="eb-boton eb-boton--lleno" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="eb-aviso" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="eb-aviso">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="eb-botones">
            <button type="button" className="eb-boton eb-boton--lleno" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="eb-boton" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="eb-aviso">Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="eb-botones">
            <button type="button" className="eb-boton" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
