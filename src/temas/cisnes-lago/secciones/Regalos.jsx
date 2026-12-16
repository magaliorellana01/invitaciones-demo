import { useEffect, useRef, useState } from 'react'
import { agregarRegalo } from '../../../logica/almacenDemo.js'
import { copiarTexto } from '../../../logica/copiar.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import DialogoDemo from './DialogoDemo.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Regalos.css'

const MS_AVISO = 2500
const pesos = (n) => `$${new Intl.NumberFormat('es-AR').format(n)}`

// Regalo en dinero (plan Pro): en la demo no se cobra nada
function RegaloDinero({ evento }) {
  const invitado = useInvitado(evento)
  const [elegido, setElegido] = useState(null) // monto de un chip
  const [otro, setOtro] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [dialogo, setDialogo] = useState(null) // null | 'pago' | 'gracias'
  const [pagado, setPagado] = useState(false)
  const campoOtro = useRef(null)
  const botonPagar = useRef(null)

  const monto = otro.trim() ? Number(otro.replace(/\D/g, '')) : elegido

  const pagar = () => {
    if (!monto || monto < 1) {
      setError('Elegí un monto o escribí el tuyo.')
      campoOtro.current?.focus()
      return
    }
    setError('')
    setDialogo('pago')
  }
  // cierra el diálogo y devuelve el foco al botón que lo abrió
  const cerrar = () => {
    setDialogo(null)
    requestAnimationFrame(() => botonPagar.current?.focus())
  }
  const aprobar = () => {
    agregarRegalo(evento, { monto, mensaje: mensaje.trim(), nombre: invitado?.nombre ?? 'Invitado' })
    setPagado(true)
    setDialogo('gracias')
  }

  return (
    <>
      <p className="cl-p cl-regalos__texto">Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.</p>

      <div className="cl-chips" role="group" aria-label="Montos sugeridos">
        {evento.montosRegalo.map((m) => (
          <button
            key={m}
            type="button"
            className="cl-chip"
            aria-pressed={!otro.trim() && elegido === m}
            onClick={() => {
              setElegido(m)
              setOtro('')
              setError('')
            }}
          >
            {pesos(m)}
          </button>
        ))}
      </div>

      <div className="cl-campo">
        <label className="cl-socl-lector" htmlFor="cl-otro-monto">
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
          onChange={(e) => {
            setOtro(e.target.value.replace(/[^\d.]/g, ''))
            setError('')
          }}
        />
        {error && (
          <p id="cl-monto-error" className="cl-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="cl-campo">
        <label className="cl-socl-lector" htmlFor="cl-mensaje-regalo">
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

      <p className="cl-regalos__transferencia">
        O por transferencia: <b>{evento.alias}</b>
        <br />
        Titular: {evento.titularAlias}
      </p>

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
  // null | { nombre, ok }
  const [aviso, setAviso] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = async (nombre, valor) => {
    const ok = await copiarTexto(valor)
    setAviso({ nombre, ok })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAviso(null), MS_AVISO)
  }
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <section className="cl-s cl-regalos" ref={raiz}>
      <div data-aparece>
        <Titulo>Regalos</Titulo>
        {dinero ? (
          <RegaloDinero evento={evento} />
        ) : (
          <>
            <p className="cl-p">{evento.fraseRegalos}</p>
            <div className="cl-regalos__tarjeta">
              {datos.map(([nombre, valor]) => (
                <div key={nombre} className="cl-regalos__dato">
                  <p className="cl-eb">{nombre}</p>
                  <p>{valor}</p>
                  <button type="button" className="cl-btn" onClick={() => copiar(nombre, valor)} aria-label={`Copiar ${nombre}`}>
                    {aviso?.nombre === nombre && aviso.ok ? '¡Copiado!' : 'Copiar'}
                  </button>
                </div>
              ))}
            </div>
            <p className="cl-regalos__titular">Titular: {evento.titularAlias}</p>
            <span className="cl-solo-lector" role="status">
              {aviso && (aviso.ok ? `${aviso.nombre} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
            </span>
            {aviso && !aviso.ok && <p className="cl-regalos__error">No se pudo copiar: copialo a mano.</p>}
          </>
        )}
      </div>
    </section>
  )
}
