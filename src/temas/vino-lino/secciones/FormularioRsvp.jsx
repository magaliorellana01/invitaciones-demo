import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'
import './pro.css'

// Confirmación del plan Pro, dentro del marco de Confirmación (en la demo se guarda en el navegador)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="vl-rsvp">
        <p className="vl-rsvp__gracias" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        <p className="vl-rsvp__rotulo">Tu respuesta</p>
        <p className="vl-rsvp__respuesta">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
        {guardada.asiste && <p>{lugaresTexto(guardada.cuantos)}</p>}
        {guardada.asiste && pedido && <p>Restricciones: {pedido}</p>}
        <button type="button" className="vl-btn vl-btn--claro" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="vl-rsvp">
      {invitado && <p className="vl-rsvp__reserva">Reservamos {lugaresTexto(invitado.lugares)} para vos</p>}
      <p className="vl-rsvp__limite">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, menusFijos, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'vl', onEnviar })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="vl-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="vl-campo">
        <label htmlFor="vl-rsvp-nombre">Nombre</label>
        <input id="vl-rsvp-nombre" data-campo="nombre" className="vl-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="vl-rsvp__opciones" aria-describedby={errores.asiste ? 'vl-err-asiste' : undefined}>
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
          <div className="vl-campo">
            <label htmlFor="vl-rsvp-cuantos">Cantidad de personas</label>
            <span className="vl-desplegable">
              <select id="vl-rsvp-cuantos" className="vl-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </span>
          </div>
          <div className="vl-campo">
            <label htmlFor="vl-rsvp-menu">Restricciones alimentarias</label>
            <span className="vl-desplegable">
              <select id="vl-rsvp-menu" className="vl-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
                {menusFijos.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </span>
          </div>
          {menu === 'Otro' && (
            <div className="vl-campo">
              <label htmlFor="vl-rsvp-otro">¿Cuál?</label>
              <input id="vl-rsvp-otro" data-campo="menuOtro" className="vl-inp" type="text" autoComplete="off" maxLength={80} value={menuOtro} onChange={(e) => setMenuOtro(e.target.value)} {...invalido('menuOtro')} />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="vl-campo">
        <label htmlFor="vl-rsvp-cancion">Una canción para bailar</label>
        <input id="vl-rsvp-cancion" className="vl-inp" type="text" autoComplete="off" maxLength={100} value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="vl-campo">
        <label htmlFor="vl-rsvp-mensaje">Mensaje para los novios</label>
        <textarea id="vl-rsvp-mensaje" className="vl-inp" rows={3} maxLength={300} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="vl-btn vl-btn--claro">
        Enviar
      </button>
    </form>
  )
}
