import { lugaresTexto } from '../../../comun/formato.js'
import { OPCIONES_ASISTE, useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'

// Formulario de confirmación del plan Pro (en la demo se guarda en el navegador, ver almacenDemo.js)
export default function FormularioRsvp({ evento }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)

  if (mostrarResumen) {
    return (
      <div className="jn-rsvp__resumen">
        <p className="jn-estado" role="status">
          {enviado && '¡Gracias! Tu respuesta les llegó a los novios.'}
        </p>
        <div className="jn-rsvp__tarjeta">
          <p className="jn-eb">Tu respuesta</p>
          <p className="jn-rsvp__decision">{guardada.asiste ? '¡Sí, vamos!' : 'Lamentablemente no podemos'}</p>
          {guardada.asiste && (
            <p>
              {lugaresTexto(guardada.cuantos)}
              {guardada.menu && guardada.menu !== 'Ninguno' ? ` · Menú: ${guardada.menu}` : ''}
            </p>
          )}
        </div>
        <button
          type="button"
          className="jn-btn jn-btn--borde"
          onClick={cambiar}
        >
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <>
      <p className="jn-p jn-rsvp__aviso">{invitado ? `Tenés ${lugaresTexto(invitado.lugares)} reservados. ${limite}` : limite}</p>
      <Formulario
        key={clave}
        evento={evento}
        invitado={invitado}
        inicial={guardada}
        maximo={maximo}
        onEnviar={guardar}
      />
    </>
  )
}

function Formulario({ evento, invitado, inicial, maximo, onEnviar }) {
  const {
    formulario,
    menusFijos,
    nombre,
    setNombre,
    asiste,
    setAsiste,
    cuantos,
    setCuantos,
    menu,
    setMenu,
    menuOtro,
    setMenuOtro,
    cancion,
    setCancion,
    mensaje,
    setMensaje,
    errores,
    idError,
    invalido,
    enviar,
  } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'jn', onEnviar })

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="jn-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="jn-campo">
        <label htmlFor="jn-rsvp-nombre">Nombre</label>
        <input
          id="jn-rsvp-nombre"
          data-campo="nombre"
          className="jn-inp"
          type="text"
          autoComplete="off"
          value={nombre}
          readOnly={Boolean(invitado)}
          onChange={(e) => setNombre(e.target.value)}
          {...invalido('nombre')}
        />
        {error('nombre')}
      </div>

      <fieldset className="jn-rsvp__opciones" aria-describedby={errores.asiste ? 'jn-err-asiste' : undefined}>
        <legend className="jn-solo-lector">¿Vas a venir?</legend>
        {OPCIONES_ASISTE.map(([valor, texto], i) => (
          <label key={texto} className="jn-opc">
            <input
              type="radio"
              name="asiste"
              data-campo={i === 0 ? 'asiste' : undefined}
              checked={asiste === valor}
              onChange={() => setAsiste(valor)}
            />
            {texto}
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      {asiste && (
        <>
          <div className="jn-campo jn-rsvp__cuantos" role="group" aria-labelledby="jn-rsvp-cuantos">
            <span id="jn-rsvp-cuantos" className="jn-etiqueta">
              ¿Cuántos van?
            </span>
            <div className="jn-cnt">
              <button type="button" aria-label="Uno menos" disabled={cuantos <= 1} onClick={() => setCuantos((c) => c - 1)}>
                −
              </button>
              <output aria-live="polite" aria-label={`${cuantos} ${cuantos === 1 ? 'persona' : 'personas'}`}>
                {cuantos}
              </output>
              <button type="button" aria-label="Uno más" disabled={cuantos >= maximo} onClick={() => setCuantos((c) => c + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="jn-campo">
            <label htmlFor="jn-rsvp-menu">Menú especial</label>
            <select id="jn-rsvp-menu" className="jn-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
              {menusFijos.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          {menu === 'Otro' && (
            <div className="jn-campo">
              <label htmlFor="jn-rsvp-otro">¿Cuál?</label>
              <input
                id="jn-rsvp-otro"
                data-campo="menuOtro"
                className="jn-inp"
                type="text"
                autoComplete="off"
                maxLength={80}
                value={menuOtro}
                onChange={(e) => setMenuOtro(e.target.value)}
                {...invalido('menuOtro')}
              />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="jn-campo">
        <label htmlFor="jn-rsvp-cancion">Una canción para bailar</label>
        <input
          id="jn-rsvp-cancion"
          className="jn-inp"
          type="text"
          autoComplete="off"
          maxLength={100}
          placeholder="Artista – tema"
          value={cancion}
          onChange={(e) => setCancion(e.target.value)}
        />
      </div>
      <div className="jn-campo">
        <label htmlFor="jn-rsvp-mensaje">Mensaje para los novios</label>
        <textarea
          id="jn-rsvp-mensaje"
          className="jn-inp"
          maxLength={300}
          placeholder="Opcional"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button type="submit" className="jn-btn jn-rsvp__enviar">
        Enviar respuesta <span aria-hidden="true">→</span>
      </button>
    </form>
  )
}
