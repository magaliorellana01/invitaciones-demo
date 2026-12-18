import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'

// Confirmación del plan Pro (en la demo se guarda en el navegador)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="ca-rsvp ca-rsvp--resumen">
        <p className="ca-chico" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        <p className="ca-chico">Tu respuesta</p>
        <p className="ca-rsvp__respuesta">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
        {guardada.asiste && <p className="ca-chico">{lugaresTexto(guardada.cuantos)}</p>}
        {guardada.asiste && pedido && <p className="ca-chico">Restricciones: {pedido}</p>}
        <button type="button" className="ca-boton ca-boton--borde" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="ca-rsvp">
      <p className="ca-chico">{textos.formularioTexto}</p>
      {invitado && <p className="ca-chico ca-rsvp__reserva">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="ca-chico">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, menusFijos, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'az', onEnviar })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="ca-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="ca-form" onSubmit={enviar} noValidate>
      <div className="ca-campo">
        <label htmlFor="ca-rsvp-nombre">Nombre</label>
        <input id="ca-rsvp-nombre" data-campo="nombre" className="ca-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="ca-rsvp__opciones" aria-describedby={errores.asiste ? 'ca-err-asiste' : undefined}>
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
          <div className="ca-campo">
            <label htmlFor="ca-rsvp-cuantos">Cantidad de personas</label>
            <span className="ca-desplegable">
              <select id="ca-rsvp-cuantos" className="ca-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </span>
          </div>
          <div className="ca-campo">
            <label htmlFor="ca-rsvp-menu">Restricciones alimentarias</label>
            <span className="ca-desplegable">
              <select id="ca-rsvp-menu" className="ca-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
                {menusFijos.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </span>
          </div>
          {menu === 'Otro' && (
            <div className="ca-campo">
              <label htmlFor="ca-rsvp-otro">¿Cuál?</label>
              <input id="ca-rsvp-otro" data-campo="menuOtro" className="ca-inp" type="text" autoComplete="off" maxLength={80} value={menuOtro} onChange={(e) => setMenuOtro(e.target.value)} {...invalido('menuOtro')} />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="ca-campo">
        <label htmlFor="ca-rsvp-cancion">Una canción para bailar</label>
        <input id="ca-rsvp-cancion" className="ca-inp" type="text" autoComplete="off" maxLength={100} value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="ca-campo">
        <label htmlFor="ca-rsvp-mensaje">Mensaje para los novios</label>
        <textarea id="ca-rsvp-mensaje" className="ca-inp" rows={3} maxLength={300} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="ca-boton">
        Enviar
      </button>
    </form>
  )
}
