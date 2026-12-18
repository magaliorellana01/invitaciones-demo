import { lugaresTexto } from '../../../comun/formato.js'
import { Anillos } from '../Adornos.jsx'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'

// Confirmación del plan Pro (en la demo se guarda en el navegador)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="ed-rsvp ed-rsvp--resumen">
        {guardada.asiste && <Anillos className="ed-rsvp__anillos" />}
        <p role="status">{enviado && textos.rsvpGracias}</p>
        <p className="ed-rotulo">Tu respuesta</p>
        <p className="ed-rsvp__respuesta">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
        {guardada.asiste && <p>{lugaresTexto(guardada.cuantos)}</p>}
        {guardada.asiste && pedido && <p>Restricciones: {pedido}</p>}
        <button type="button" className="ed-boton" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="ed-rsvp">
      <p>{textos.formularioTexto}</p>
      {invitado && <p className="ed-rsvp__reserva">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p>{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, menusFijos, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'ed', onEnviar })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="ed-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="ed-campo">
        <label htmlFor="ed-rsvp-nombre">Nombre</label>
        <input id="ed-rsvp-nombre" data-campo="nombre" className="ed-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="ed-rsvp__opciones" aria-describedby={errores.asiste ? 'ed-err-asiste' : undefined}>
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
          <div className="ed-campo">
            <label htmlFor="ed-rsvp-cuantos">Cantidad de personas</label>
            <span className="ed-desplegable">
              <select id="ed-rsvp-cuantos" className="ed-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </span>
          </div>
          <div className="ed-campo">
            <label htmlFor="ed-rsvp-menu">Restricciones alimentarias</label>
            <span className="ed-desplegable">
              <select id="ed-rsvp-menu" className="ed-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
                {menusFijos.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </span>
          </div>
          {menu === 'Otro' && (
            <div className="ed-campo">
              <label htmlFor="ed-rsvp-otro">¿Cuál?</label>
              <input id="ed-rsvp-otro" data-campo="menuOtro" className="ed-inp" type="text" autoComplete="off" maxLength={80} value={menuOtro} onChange={(e) => setMenuOtro(e.target.value)} {...invalido('menuOtro')} />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="ed-campo">
        <label htmlFor="ed-rsvp-cancion">Una canción para bailar</label>
        <input id="ed-rsvp-cancion" className="ed-inp" type="text" autoComplete="off" maxLength={100} value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="ed-campo">
        <label htmlFor="ed-rsvp-mensaje">Mensaje para los novios</label>
        <textarea id="ed-rsvp-mensaje" className="ed-inp" rows={3} maxLength={300} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="ed-boton ed-boton--lleno">
        Enviar
      </button>
    </form>
  )
}
