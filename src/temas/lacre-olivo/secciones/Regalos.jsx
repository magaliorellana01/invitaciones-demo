import { useRef } from 'react'
import { pesos } from '../../../comun/formato.js'
import { useCopiar } from '../../../comun/useCopiar.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import DialogoDemo from './DialogoDemo.jsx'
import './base.css'
import './Regalos.css'

// Alias y CBU, cada uno con su botón para copiar (los 3 planes)
function Transferencia({ evento }) {
  const { aviso, copiar } = useCopiar()
  // corto: cómo se nombra en el botón ("Copiar alias", "Copiar CBU")
  const datos = [
    { nombre: 'Alias', corto: 'alias', valor: evento.alias },
    { nombre: 'CBU', corto: 'CBU', valor: evento.cbu },
  ].filter((d) => d.valor)

  return (
    <>
      {datos.map(({ nombre, corto, valor }) => (
        <div key={nombre} className="lo-regalos__dato">
          <p className="lo-eb">{nombre}</p>
          <p className="lo-regalos__alias">{valor}</p>
          <button type="button" className="lo-btn lo-btn--claro" onClick={() => copiar(nombre, valor)}>
            {aviso?.clave === nombre && aviso.ok ? `¡${nombre} copiado!` : `Copiar ${corto}`} <span aria-hidden="true">⧉</span>
          </button>
        </div>
      ))}
      <p className="lo-regalos__titular">Titular: {evento.titularAlias}</p>
      <span className="lo-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {aviso && !aviso.ok && <p className="lo-regalos__error">No se pudo copiar: copialo a mano.</p>}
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
      <p className="lo-p lo-regalos__texto">Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.</p>

      <div className="lo-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button
            key={m}
            type="button"
            className="lo-chip"
            aria-pressed={estaElegido(m)}
            onClick={() => elegirMonto(m)}
          >
            {pesos(m)}
          </button>
        ))}
      </div>

      <div className="lo-campo">
        <label className="lo-solo-lector" htmlFor="lo-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="lo-otro-monto"
          ref={campoOtro}
          className="lo-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'lo-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="lo-monto-error" className="lo-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="lo-campo">
        <label className="lo-solo-lector" htmlFor="lo-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input
          id="lo-mensaje-regalo"
          className="lo-inp"
          type="text"
          autoComplete="off"
          maxLength={200}
          placeholder="Un mensaje para los novios"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button ref={botonPagar} type="button" className="lo-btn lo-btn--claro" onClick={pagar}>
        Regalar con Mercado Pago <span aria-hidden="true">→</span>
      </button>
      <p className="lo-estado lo-regalos__ok" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      <p className="lo-regalos__transferencia">O por transferencia:</p>
      <Transferencia evento={evento} />

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>
            Acá se abriría Mercado Pago para pagar <b>{pesos(monto)}</b>. En esta demo no se cobra nada.
          </p>
          <div className="lo-dialogo__acciones">
            <button type="button" className="lo-btn" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="lo-btn lo-btn--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias por tu regalo!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="lo-dialogo__acciones">
            <button type="button" className="lo-btn" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </DialogoDemo>
      )}
    </>
  )
}

export default function Regalos({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const dinero = Boolean(funciones?.regaloDinero)
  const d = DECORACIONES.regalos
  return (
    <section className={`lo-s lo-regalos${dinero ? ' lo-regalos--dinero' : ''}`} ref={raiz}>
      <Decoracion tipo="flor" src={tema.assets['flores-esquina']} d={dinero ? DECORACIONES.regalosPro.flores : d.flores} />

      <div className="lo-oval" data-aparece>
        <h2 className="lo-titulo">Nuestro regalo</h2>
        {dinero ? (
          <RegaloDinero evento={evento} />
        ) : (
          <>
            <p className="lo-p lo-regalos__texto">{evento.fraseRegalos}</p>
            <Transferencia evento={evento} />
          </>
        )}
      </div>

      {!dinero && <Decoracion src={tema.assets['perla-1']} d={d.perlaGrande} />}
      {!dinero && <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />}
    </section>
  )
}
