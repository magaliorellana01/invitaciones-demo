import { useRef } from 'react'
import { pesos } from '../../../comun/formato.js'
import { useCopiar } from '../../../comun/useCopiar.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import DialogoDemo from './DialogoDemo.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Regalos.css'

// Alias y CBU, cada uno con su botón para copiar (los 3 planes)
function Transferencia({ evento }) {
  const { aviso, copiar } = useCopiar()
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <>  
      <div className="cl-regalos__tarjeta">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="cl-regalos__dato">
            <p className="cl-eb">{nombre}</p>
            <p>{valor}</p>
            <button type="button" className="cl-btn" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
              {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
            </button>
          </div>
        ))}
      </div>
      <p className="cl-regalos__titular">Titular: {evento.titularAlias}</p>
      <span className="cl-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {aviso && !aviso.ok && <p className="cl-regalos__error">No se pudo copiar: copialo a mano.</p>}
    </>
  )
}

// Regalo en dinero (plan Pro): en la demo no se cobra nada
function RegaloDinero({ evento }) {
  const {
    campoOtro,
    botonPagar,
    montos,
    monto,
    otro,
    mensaje,
    setMensaje,
    error,
    dialogo,
    pagado,
    estaElegido,
    elegirMonto,
    escribirOtro,
    pagar,
    cerrar,
    aprobar,
  } = useRegaloDinero(evento)

  return (
    <>
      <p className="cl-p cl-regalos__texto">Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.</p>

      <div className="cl-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button
            key={m}
            type="button"
            className="cl-chip"
            aria-pressed={estaElegido(m)}
            onClick={() => elegirMonto(m)}
          >
            {pesos(m)}
          </button>
        ))}
      </div>

      <div className="cl-campo">
        <label className="cl-solo-lector" htmlFor="cl-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="cl-otro-monto"
          ref={campoOtro}
          className="cl-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'cl-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="cl-monto-error" className="cl-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="cl-campo">
        <label className="cl-solo-lector" htmlFor="cl-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input
          id="cl-mensaje-regalo"
          className="cl-inp"
          type="text"
          autoComplete="off"
          maxLength={200}
          placeholder="Un mensaje para los novios"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button ref={botonPagar} type="button" className="cl-btn" onClick={pagar}>
        Regalar con Mercado Pago <span aria-hidden="true">→</span>
      </button>
      <p className="cl-estado cl-regalos__ok" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      <p className="cl-regalos__transferencia">O por transferencia:</p>
      <Transferencia evento={evento} />

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>
            Acá se abriría Mercado Pago para pagar <b>{pesos(monto)}</b>. En esta demo no se cobra nada.
          </p>
          <div className="cl-dialogo__acciones">
            <button type="button" className="cl-btn" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="cl-btn cl-btn--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias por tu regalo!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="cl-dialogo__acciones">
            <button type="button" className="cl-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </>
  )
}

export default function Regalos({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const dinero = Boolean(funciones?.regaloDinero)
  return (
    <section className="cl-s cl-regalos" ref={raiz}>
      <div data-aparece>
        <Titulo>Regalos</Titulo>
        {dinero ? (
          <div className="cl-regalos__tarjeta cl-regalos__tarjeta--dinero">
            <RegaloDinero evento={evento} />
          </div>
        ) : (
          <>
            <p className="cl-p">{evento.fraseRegalos}</p>
            <Transferencia evento={evento} />
          </>
        )}
      </div>
    </section>
  )
}
