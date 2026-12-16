import { useRef, useState } from 'react'
import { fechaDiaMes } from '../../../logica/fechas.js'
import { guardarRespuesta, useAlmacenDemo } from '../../../logica/almacenDemo.js'
import { claveRespuesta, respuestaDe } from '../../../logica/invitados.js'
import { useInvitado } from '../../../logica/useInvitado.js'

const MAX_SIN_CODIGO = 4
const lugaresTexto = (n) => (n === 1 ? '1 lugar' : `${n} lugares`)

// Formulario de confirmación del plan Pro (en la demo se guarda en el navegador, ver almacenDemo.js)
export default function FormularioRsvp({ evento }) {
  const invitado = useInvitado(evento)
  const datos = useAlmacenDemo(evento)
  const guardada = respuestaDe(datos, invitado)
  const [editando, setEditando] = useState(false)
  const [enviado, setEnviado] = useState(false)

  // el formulario se reinicia al cambiar de invitado
  const clave = claveRespuesta(invitado)
  const maximo = invitado ? invitado.lugares : MAX_SIN_CODIGO
  const limite = `Respondé antes del ${fechaDiaMes(evento.fechaLimiteConfirmacion)}.`

  if (guardada && !editando) {
    return (
      <div className="cl-rsvp__resumen">
        <p className="cl-estado" role="status">
          {enviado && '¡Gracias! Tu respuesta les llegó a los novios.'}
        </p>
        <div className="cl-rsvp__tarjeta">
          <p className="cl-eb">Tu respuesta</p>
          <p className="cl-rsvp__decision">{guardada.asiste ? '¡Sí, vamos!' : 'Lamentablemente no podemos'}</p>
          {guardada.asiste && (
            <p>
              {lugaresTexto(guardada.cuantos)}
              {guardada.menu && guardada.menu !== 'Ninguno' ? ` · Menú: ${guardada.menu}` : ''}
            </p>
          )}
        </div>
        <button
          type="button"
          className="cl-btn"
          onClick={() => {
            setEnviado(false)
            setEditando(true)
          }}
        >
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <>
      <p className="cl-p cl-rsvp__aviso">{invitado ? `Tenés ${lugaresTexto(invitado.lugares)} reservados. ${limite}` : limite}</p>
      <Formulario
        key={clave}
        evento={evento}
        invitado={invitado}
        inicial={guardada}
        maximo={maximo}
        onEnviar={(respuesta) => {
          guardarRespuesta(evento, clave, respuesta)
          setEnviado(true)
          setEditando(false)
        }}
      />
    </>
  )
}

function Formulario({ evento, invitado, inicial, maximo, onEnviar }) {
  const menusFijos = evento.menusEspeciales
  const menuInicial = !inicial?.menu ? 'Ninguno' : menusFijos.includes(inicial.menu) ? inicial.menu : 'Otro'
  const [nombre, setNombre] = useState(invitado?.nombre ?? inicial?.nombre ?? '')
  const [asiste, setAsiste] = useState(inicial ? inicial.asiste : null)
  const [cuantos, setCuantos] = useState(Math.min(maximo, inicial?.cuantos || (invitado ? invitado.lugares : 1)))
  const [menu, setMenu] = useState(menuInicial)
  const [menuOtro, setMenuOtro] = useState(menuInicial === 'Otro' ? (inicial?.menu ?? '') : '')
  const [cancion, setCancion] = useState(inicial?.cancion ?? '')
  const [mensaje, setMensaje] = useState(inicial?.mensaje ?? '')
  const [errores, setErrores] = useState({})
  const formulario = useRef(null)

  const enviar = (e) => {
    e.preventDefault()
    const err = {}
    if (!nombre.trim()) err.nombre = 'Escribí tu nombre.'
    if (asiste === null) err.asiste = 'Elegí una opción.'
    if (asiste && menu === 'Otro' && !menuOtro.trim()) err.menuOtro = 'Contanos qué menú necesitás.'
    setErrores(err)
    const primero = Object.keys(err)[0]
    if (primero) {
      formulario.current.querySelector(`[data-campo="${primero}"]`)?.focus()
      return
    }
    onEnviar({
      nombre: nombre.trim(),
      asiste,
      cuantos: asiste ? cuantos : 0,
      menu: asiste ? (menu === 'Otro' ? menuOtro.trim() : menu) : '',
      cancion: cancion.trim(),
      mensaje: mensaje.trim(),
    })
  }

  const error = (campo) =>
    errores[campo] && (
      <p id={`cl-err-${campo}`} className="cl-error" role="alert">
        {errores[campo]}
      </p>
    )
  const invalido = (campo) => ({ 'aria-invalid': Boolean(errores[campo]), 'aria-describedby': errores[campo] ? `cl-err-${campo}` : undefined })

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="cl-campo">
        <label htmlFor="cl-rsvp-nombre">Nombre</label>
        <input
          id="cl-rsvp-nombre"
          data-campo="nombre"
          className="cl-inp"
          type="text"
          autoComplete="off"
          value={nombre}
          readOnly={Boolean(invitado)}
          onChange={(e) => setNombre(e.target.value)}
          {...invalido('nombre')}
        />
        {error('nombre')}
      </div>

      <fieldset className="cl-rsvp__opciones" aria-describedby={errores.asiste ? 'cl-err-asiste' : undefined}>
        <legend className="cl-socl-lector">¿Vas a venir?</legend>
        {[
          [true, '¡Sí, vamos!'],
          [false, 'Lamentablemente no podemos'],
        ].map(([valor, texto], i) => (
          <label key={texto} className="cl-opc">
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
          <div className="cl-campo cl-rsvp__cuantos" role="group" aria-labelledby="cl-rsvp-cuantos">
            <span id="cl-rsvp-cuantos" className="cl-etiqueta">
              ¿Cuántos van?
            </span>
            <div className="cl-cnt">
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

          <div className="cl-campo">
            <label htmlFor="cl-rsvp-menu">Menú especial</label>
            <select id="cl-rsvp-menu" className="cl-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
              {menusFijos.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          {menu === 'Otro' && (
            <div className="cl-campo">
              <label htmlFor="cl-rsvp-otro">¿Cuál?</label>
              <input
                id="cl-rsvp-otro"
                data-campo="menuOtro"
                className="cl-inp"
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

      <div className="cl-campo">
        <label htmlFor="cl-rsvp-cancion">Una canción para bailar</label>
        <input
          id="cl-rsvp-cancion"
          className="cl-inp"
          type="text"
          autoComplete="off"
          maxLength={100}
          placeholder="Artista – tema"
          value={cancion}
          onChange={(e) => setCancion(e.target.value)}
        />
      </div>
      <div className="cl-campo">
        <label htmlFor="cl-rsvp-mensaje">Mensaje para los novios</label>
        <textarea
          id="cl-rsvp-mensaje"
          className="cl-inp"
          maxLength={300}
          placeholder="Opcional"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button type="submit" className="cl-btn cl-rsvp__enviar">
        Enviar respuesta <span aria-hidden="true">→</span>
      </button>
    </form>
  )
}
