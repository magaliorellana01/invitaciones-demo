import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'
import './FormularioRsvp.css'

// Formulario de confirmación del plan Pro (en la demo se guarda en el navegador, ver almacenDemo.js)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="at-rsvp">
        <p className="at-mano" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        <div className="at-rsvp__tarjeta">
          <p className="at-eb">Tu respuesta</p>
          <p className="at-destacado">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
          {guardada.asiste && <p className="at-p">{lugaresTexto(guardada.cuantos)}</p>}
          {guardada.asiste && pedido && <p className="at-p">Pedido especial: {pedido}</p>}
        </div>
        <button type="button" className="at-btn at-rsvp__boton" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="at-rsvp">
      <p className="at-p">{textos.rsvpTexto}</p>
      {invitado && (
        <p className="at-rsvp__reserva">
          Reservamos {lugaresTexto(invitado.lugares)} para vos
        </p>
      )}
      <p className="at-chica">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'at', onEnviar })
  const { textos } = tema

  // Un solo campo libre: lo escrito viaja como "otro" menú; vacío es "Ninguno"
  const pedido = menu === 'Otro' ? menuOtro : menu === 'Ninguno' ? '' : menu
  const escribirPedido = (texto) => {
    setMenuOtro(texto)
    setMenu(texto.trim() ? 'Otro' : 'Ninguno')
  }

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="at-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="at-campo">
        <label className="at-solo-lector" htmlFor="at-rsvp-nombre">
          Nombre
        </label>
        <input
          id="at-rsvp-nombre"
          data-campo="nombre"
          className="at-inp"
          type="text"
          autoComplete="off"
          placeholder="Tu nombre"
          value={nombre}
          readOnly={Boolean(invitado)}
          onChange={(e) => setNombre(e.target.value)}
          {...invalido('nombre')}
        />
        {error('nombre')}
      </div>

      <fieldset className="at-rsvp__opciones" aria-describedby={errores.asiste ? 'at-err-asiste' : undefined}>
        <legend>¿Vas a venir?</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto}>
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            {texto}
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      {asiste !== false && (
        <>
          <div className="at-campo">
            <label htmlFor="at-rsvp-cuantos">¿Cuántas personas?</label>
            <div className="at-rsvp__desplegable">
              <select id="at-rsvp-cuantos" className="at-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="at-campo">
            <label className="at-solo-lector" htmlFor="at-rsvp-pedido">
              Pedidos especiales
            </label>
            <textarea id="at-rsvp-pedido" className="at-inp" maxLength={80} placeholder={textos.rsvpPedido} value={pedido} onChange={(e) => escribirPedido(e.target.value)} />
          </div>
        </>
      )}

      <div className="at-campo">
        <label className="at-solo-lector" htmlFor="at-rsvp-cancion">
          Una canción para bailar
        </label>
        <input id="at-rsvp-cancion" className="at-inp" type="text" autoComplete="off" maxLength={100} placeholder="Una canción para bailar" value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="at-campo">
        <label className="at-solo-lector" htmlFor="at-rsvp-mensaje">
          Mensaje para los novios
        </label>
        <textarea id="at-rsvp-mensaje" className="at-inp" maxLength={300} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="at-btn at-rsvp__boton">
        Enviar
      </button>
    </form>
  )
}
