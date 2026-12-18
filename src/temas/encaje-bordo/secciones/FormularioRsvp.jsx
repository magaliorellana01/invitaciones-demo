import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'

// Confirmación del plan Pro (en la demo se guarda en el navegador)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="eb-rsvp eb-rsvp--resumen">
        <p className="eb-aviso" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        <p className="eb-aviso">Tu respuesta</p>
        <p className="eb-rsvp__respuesta">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
        {guardada.asiste && <p className="eb-aviso">{lugaresTexto(guardada.cuantos)}</p>}
        {guardada.asiste && pedido && <p className="eb-aviso">Restricciones: {pedido}</p>}
        <button type="button" className="eb-boton" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="eb-rsvp">
      <p className="eb-aviso">{textos.formularioTexto}</p>
      {invitado && <p className="eb-aviso eb-rsvp__reserva">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="eb-aviso">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, menusFijos, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'eb', onEnviar })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="eb-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="eb-form" onSubmit={enviar} noValidate>
      <div className="eb-campo">
        <label htmlFor="eb-rsvp-nombre">Nombre</label>
        <input id="eb-rsvp-nombre" data-campo="nombre" className="eb-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="eb-rsvp__opciones" aria-describedby={errores.asiste ? 'eb-err-asiste' : undefined}>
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
          <div className="eb-campo">
            <label htmlFor="eb-rsvp-cuantos">Cantidad de personas</label>
            <span className="eb-desplegable">
              <select id="eb-rsvp-cuantos" className="eb-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </span>
          </div>
          <div className="eb-campo">
            <label htmlFor="eb-rsvp-menu">Restricciones alimentarias</label>
            <span className="eb-desplegable">
              <select id="eb-rsvp-menu" className="eb-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
                {menusFijos.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </span>
          </div>
          {menu === 'Otro' && (
            <div className="eb-campo">
              <label htmlFor="eb-rsvp-otro">¿Cuál?</label>
              <input id="eb-rsvp-otro" data-campo="menuOtro" className="eb-inp" type="text" autoComplete="off" maxLength={80} value={menuOtro} onChange={(e) => setMenuOtro(e.target.value)} {...invalido('menuOtro')} />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="eb-campo">
        <label htmlFor="eb-rsvp-cancion">Una canción para bailar</label>
        <input id="eb-rsvp-cancion" className="eb-inp" type="text" autoComplete="off" maxLength={100} value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="eb-campo">
        <label htmlFor="eb-rsvp-mensaje">Mensaje para los novios</label>
        <textarea id="eb-rsvp-mensaje" className="eb-inp" rows={3} maxLength={300} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="eb-boton eb-boton--lleno">
        Enviar
      </button>
    </form>
  )
}
