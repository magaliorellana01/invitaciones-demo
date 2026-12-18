import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { eventoDeCategoria } from '../eventos/index.js'
import { agregarInvitado, cambiarMesa, reiniciarDemo, useAlmacenDemo } from '../logica/almacenDemo.js'
import { copiarTexto } from '../logica/copiar.js'
import { fechaLarga } from '../logica/fechas.js'
import { generarCodigo, listaInvitados, respuestaDe } from '../logica/invitados.js'
import { linkWhatsapp } from '../logica/whatsapp.js'
import NoEncontrado from '../paginas/NoEncontrado.jsx'
import { planes } from '../planes/planes.js'
import { temas } from '../temas/index.js'
import './panel.css'

const pesos = (n) => `$${new Intl.NumberFormat('es-AR').format(n)}`
const ESTADOS = {
  confirmo: ['ok', 'Confirmó'],
  pendiente: ['pe', 'Pendiente'],
  no: ['no', 'No va'],
}
const PESTANAS = ['Invitados', 'Mensajes y canciones', 'Regalos', 'Álbum']

// Panel de los novios (demo): igual para todos los temas. Los datos viven en el navegador (almacenDemo.js).
export default function Panel() {
  const { plan: idPlan, categoria, tema: idTema } = useParams()
  const tema = Object.hasOwn(temas, idTema) ? temas[idTema] : undefined
  const plan = Object.hasOwn(planes, idPlan) ? planes[idPlan] : undefined
  const evento = eventoDeCategoria(categoria)
  const datos = useAlmacenDemo(evento)
  const [pestana, setPestana] = useState(0)
  const [agregando, setAgregando] = useState(false)
  const [nuevo, setNuevo] = useState(null) // último invitado agregado
  const [copiado, setCopiado] = useState('') // código del link recién copiado
  const [reiniciado, setReiniciado] = useState(false)
  const botonAgregar = useRef(null)

  // La fuente del tema (para el título); el resto del panel usa la tipografía del sistema
  useEffect(() => {
    if (!tema) return undefined
    const links = tema.fuentes.map((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      document.head.appendChild(link)
      return link
    })
    return () => links.forEach((l) => l.remove())
  }, [tema])

  if (!tema || !plan || tema.categoria !== categoria || !plan.funciones.panel) return <NoEncontrado />

  const lista = listaInvitados(evento, datos)
  const respuestas = lista.map((i) => ({ invitado: i, respuesta: respuestaDe(datos, i) }))
  const estadoDe = (r) => (!r ? 'pendiente' : r.asiste ? 'confirmo' : 'no')
  const cuenta = (e) => respuestas.filter((x) => estadoDe(x.respuesta) === e).length
  const regalos = [...evento.regalosIniciales, ...(datos.regalos ?? [])]
  const totalRegalos = regalos.reduce((s, r) => s + r.monto, 0)
  const general = datos.respuestas?._general
  const mensajes = [
    ...respuestas.filter((x) => x.respuesta && (x.respuesta.mensaje || x.respuesta.cancion)).map((x) => ({ nombre: x.invitado.nombre, ...x.respuesta })),
    ...(general && (general.mensaje || general.cancion) ? [general] : []),
  ]
  const cifras = [
    [lista.length, 'Invitados'],
    [lista.reduce((s, i) => s + i.lugares, 0), 'Lugares'],
    [cuenta('confirmo'), 'Confirmaron'],
    [cuenta('pendiente'), 'Pendientes'],
    [cuenta('no'), 'No van'],
    [pesos(totalRegalos), 'Regalos'],
  ]

  const linkInvitacion = (codigo) => `${window.location.origin}/${idPlan}/${categoria}/${idTema}?i=${codigo}`
  const copiar = async (inv) => {
    if (await copiarTexto(linkInvitacion(inv.codigo))) {
      setCopiado(inv.codigo)
      setTimeout(() => setCopiado((c) => (c === inv.codigo ? '' : c)), 2500)
    }
  }
  const linkWa = (inv) =>
    linkWhatsapp(`¡Hola ${inv.nombre}! Los esperamos en nuestra boda. Acá está su invitación: ${linkInvitacion(inv.codigo)}`, '')

  const agregar = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nombre = String(f.get('nombre')).trim()
    const lugares = Math.min(10, Math.max(1, Number(f.get('lugares')) || 1))
    if (!nombre) return
    let codigo = generarCodigo()
    while (lista.some((i) => i.codigo === codigo)) codigo = generarCodigo()
    const inv = { codigo, nombre, lugares, mesa: '' }
    agregarInvitado(evento, inv)
    setNuevo(inv)
    setAgregando(false)
    setPestana(0)
  }

  const teclasPestanas = (e) => {
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!paso) return
    e.preventDefault()
    const sig = (pestana + paso + PESTANAS.length) % PESTANAS.length
    setPestana(sig)
    document.getElementById(`panel-tab-${sig}`)?.focus()
  }

  return (
    <div className="panel">
      <div className="panel__ancho">
        <nav className="panel__volver">
          <Link to={`/${idPlan}/${categoria}/${idTema}`}>← Volver a la invitación</Link>
        </nav>
        <p className="panel__demo">
          Demo con datos ficticios. En el plan real se entra con usuario y contraseña y los datos se guardan en una base de datos.
        </p>

        <div className="panel__cabecera">
          <div>
            <h1>
              {evento.tipo === 'persona' ? evento.nombres[0] : `${evento.nombres[0]} & ${evento.nombres[1]}`}
            </h1>
            <p className="panel__sub">Panel de invitados · {fechaLarga(evento.fecha)}</p>
          </div>
          <div className="panel__acciones">
            <button type="button" className="panel__btn panel__btn--suave" onClick={() => {
              reiniciarDemo(evento)
              setNuevo(null)
              setReiniciado(true)
            }}>
              Reiniciar demo
            </button>
            <button ref={botonAgregar} type="button" className="panel__btn" aria-expanded={agregando} onClick={() => setAgregando((a) => !a)}>
              + Agregar invitado
            </button>
          </div>
        </div>
        <p className="panel__estado" role="status">
          {reiniciado && 'Demo reiniciada: volvieron los datos de ejemplo.'}
        </p>

        {agregando && (
          <form className="panel__agregar" onSubmit={agregar}>
            <label>
              Nombre
              <input name="nombre" type="text" autoComplete="off" required autoFocus />
            </label>
            <label>
              Lugares
              <input name="lugares" type="number" min="1" max="10" defaultValue="1" required />
            </label>
            <button type="submit" className="panel__btn">
              Guardar invitado
            </button>
            <button
              type="button"
              className="panel__btn panel__btn--suave"
              onClick={() => {
                setAgregando(false)
                botonAgregar.current?.focus()
              }}
            >
              Cancelar
            </button>
          </form>
        )}
        {nuevo && (
          <div className="panel__nuevo" role="status">
            Agregaste a <b>{nuevo.nombre}</b> ({nuevo.lugares} {nuevo.lugares === 1 ? 'lugar' : 'lugares'}). Su link:{' '}
            <a href={linkInvitacion(nuevo.codigo)} target="_blank" rel="noopener noreferrer">
              {linkInvitacion(nuevo.codigo)}
            </a>
          </div>
        )}

        <dl className="panel__cifras">
          {cifras.map(([valor, nombre]) => (
            <div key={nombre}>
              <dt>{nombre}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>

        <div className="panel__pestanas" role="tablist" aria-label="Secciones del panel" onKeyDown={teclasPestanas}>
          {PESTANAS.map((nombre, i) => (
            <button
              key={nombre}
              id={`panel-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={pestana === i}
              aria-controls={`panel-panel-${i}`}
              tabIndex={pestana === i ? 0 : -1}
              onClick={() => setPestana(i)}
            >
              {nombre}
            </button>
          ))}
        </div>

        <div id="panel-panel-0" role="tabpanel" aria-labelledby="panel-tab-0" hidden={pestana !== 0}>
          <table className="panel__tabla">
            <caption className="panel__solo-lector">Lista de invitados</caption>
            <thead>
              <tr>
                <th scope="col">Invitado</th>
                <th scope="col">Lugares</th>
                <th scope="col">Estado</th>
                <th scope="col">Mesa</th>
                <th scope="col">Menú</th>
                <th scope="col">Link</th>
              </tr>
            </thead>
            <tbody>
              {respuestas.map(({ invitado: inv, respuesta: r }) => {
                const [clase, texto] = ESTADOS[estadoDe(r)]
                return (
                  <tr key={inv.codigo}>
                    <th scope="row" data-label="Invitado">
                      {inv.nombre}
                    </th>
                    <td data-label="Lugares">{inv.lugares}</td>
                    <td data-label="Estado">
                      <span className={`panel__estado-chip panel__estado-chip--${clase}`}>{texto}</span>
                    </td>
                    <td data-label="Mesa">
                      <select
                        aria-label={`Mesa de ${inv.nombre}`}
                        value={inv.mesa}
                        onChange={(e) => cambiarMesa(evento, inv.codigo, e.target.value)}
                      >
                        <option value="">—</option>
                        {evento.mesas.map((m) => (
                          <option key={m.nombre}>{m.nombre}</option>
                        ))}
                      </select>
                    </td>
                    <td data-label="Menú">{r?.asiste && r.menu && r.menu !== 'Ninguno' ? r.menu : '—'}</td>
                    <td data-label="Link" className="panel__links">
                      <button type="button" className="panel__mini" onClick={() => copiar(inv)} aria-label={`Copiar link de ${inv.nombre}`}>
                        {copiado === inv.codigo ? '¡Copiado!' : 'Copiar link'}
                      </button>
                      <a className="panel__mini" href={linkWa(inv)} target="_blank" rel="noopener noreferrer" aria-label={`Enviar la invitación a ${inv.nombre} por WhatsApp (se abre en una pestaña nueva)`}>
                        WhatsApp
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div id="panel-panel-1" role="tabpanel" aria-labelledby="panel-tab-1" hidden={pestana !== 1}>
          {mensajes.length === 0 ? (
            <p className="panel__vacio">Todavía no hay mensajes ni canciones.</p>
          ) : (
            <ul className="panel__lista">
              {mensajes.map((m) => (
                <li key={`${m.nombre}-${m.fecha ?? 'demo'}-${m.mensaje}`}>
                  <b>{m.nombre}</b>
                  {m.mensaje && <p>“{m.mensaje}”</p>}
                  {m.cancion && <p className="panel__cancion">♪ {m.cancion}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div id="panel-panel-2" role="tabpanel" aria-labelledby="panel-tab-2" hidden={pestana !== 2}>
          {regalos.length === 0 ? (
            <p className="panel__vacio">Todavía no hay regalos.</p>
          ) : (
            <ul className="panel__lista">
              {regalos.map((r, i) => (
                <li key={`${r.fecha ?? 'demo'}-${i}`}>
                  <b>
                    {pesos(r.monto)} · {r.nombre}
                  </b>
                  {r.mensaje && <p>“{r.mensaje}”</p>}
                </li>
              ))}
            </ul>
          )}
          <p className="panel__total">Total: {pesos(totalRegalos)} (simulado)</p>
        </div>

        <div id="panel-panel-3" role="tabpanel" aria-labelledby="panel-tab-3" hidden={pestana !== 3}>
          <p className="panel__vacio">En el plan real acá aparecen las fotos que suben los invitados.</p>
        </div>
      </div>
    </div>
  )
}
