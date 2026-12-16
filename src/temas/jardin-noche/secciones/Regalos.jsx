import { useRef } from 'react'
import { pesos } from '../../../comun/formato.js'
import { useCopiar } from '../../../comun/useCopiar.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import MarcoOrnamental from '../MarcoOrnamental.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import DialogoDemo from './DialogoDemo.jsx'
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
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="jn-regalos__dato">
          <p className="jn-eb">{nombre}</p>
          <p className="jn-regalos__valor">{valor}</p>
          <button type="button" className="jn-btn jn-btn--borde" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
          </button>
        </div>
      ))}
      <p className="jn-regalos__titular">Titular: {evento.titularAlias}</p>
      <span className="jn-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {aviso && !aviso.ok && <p className="jn-error">No se pudo copiar: copialo a mano.</p>}
    </>
  )
}

// Regalo en dinero (plan Pro): en la demo no se cobra nada
function RegaloDinero({ evento }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <>
      <p className="jn-p">Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.</p>
      <div className="jn-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="jn-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="jn-campo">
        <label className="jn-solo-lector" htmlFor="jn-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="jn-otro-monto"
          ref={campoOtro}
          className="jn-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'jn-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="jn-monto-error" className="jn-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="jn-campo">
        <label className="jn-solo-lector" htmlFor="jn-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input
          id="jn-mensaje-regalo"
          className="jn-inp"
          type="text"
          autoComplete="off"
          maxLength={200}
          placeholder="Un mensaje para los novios"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>
      <button ref={botonPagar} type="button" className="jn-btn jn-regalos__pagar" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="jn-estado" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>
      <p className="jn-regalos__o">O por transferencia:</p>

      {dialogo === 'pago' && (
        <DialogoDemo titulo="Mercado Pago" onCerrar={cerrar}>
          <p>
            Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.
          </p>
          <div className="jn-botones">
            <button type="button" className="jn-btn" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="jn-btn jn-btn--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </DialogoDemo>
      )}
      {dialogo === 'gracias' && (
        <DialogoDemo titulo="¡Gracias!" onCerrar={cerrar}>
          <p>Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="jn-botones">
            <button type="button" className="jn-btn" onClick={cerrar}>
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

  return (
    <section className="jn-s jn-tarjeta jn-regalos" ref={raiz}>
      <div className="jn-regalos__caja" data-aparece>
        <Rosas tema={tema} posicion="arriba-der" />
        <MarcoOrnamental>
          <Titulo>Regalos</Titulo>
          {dinero ? <RegaloDinero evento={evento} /> : <p className="jn-p">{evento.fraseRegalos}</p>}
          <Transferencia evento={evento} />
        </MarcoOrnamental>
        <Rosas tema={tema} posicion="abajo-izq" />
      </div>
    </section>
  )
}
