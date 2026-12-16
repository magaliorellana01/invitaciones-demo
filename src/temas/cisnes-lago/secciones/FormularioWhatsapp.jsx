import { useRef, useState } from 'react'
import { linkWhatsapp } from '../../../logica/whatsapp.js'

const OPCIONES = [
  ['si', 'Sí, voy'],
  ['no', 'No voy a poder'],
]

// Confirmación de Estándar y Premium: arma el mensaje y abre WhatsApp. No guarda nada.
export default function FormularioWhatsapp({ pareja, fecha }) {
  const [nombre, setNombre] = useState('')
  const [va, setVa] = useState('')
  const [comentario, setComentario] = useState('')
  const [errores, setErrores] = useState({})
  const formulario = useRef(null)

  const enviar = (e) => {
    e.preventDefault()
    const err = {}
    if (!nombre.trim()) err.nombre = 'Escribí tu nombre.'
    if (!va) err.va = 'Elegí una opción.'
    setErrores(err)
    const primero = Object.keys(err)[0]
    if (primero) {
      formulario.current.elements[primero].focus()
      return
    }
    const saludo = `¡Hola! Soy ${nombre.trim()}.`
    const respuesta =
      va === 'si'
        ? `Confirmo mi asistencia a la boda de ${pareja} (${fecha}).`
        : `Lamentablemente no voy a poder acompañarlos en la boda de ${pareja}.`
    const mensaje = [saludo, respuesta, comentario.trim()].filter(Boolean).join(' ')
    window.open(linkWhatsapp(mensaje), '_blank', 'noopener,noreferrer')
  }

  const invalido = (campo) => ({
    'aria-invalid': Boolean(errores[campo]),
    'aria-describedby': errores[campo] ? `cl-wa-${campo}` : undefined,
  })
  const error = (campo) =>
    errores[campo] && (
      <p id={`cl-wa-${campo}`} className="cl-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} onSubmit={enviar} noValidate>
      <div className="cl-campo">
        <input name="nombre" className="cl-inp" type="text" autoComplete="name" maxLength={80} placeholder="Tu nombre" aria-label="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>
      <div className="cl-campo">
        <select name="va" className={`cl-inp cl-select${va ? '' : ' cl-select--vacio'}`} aria-label="¿Vas a venir?" value={va} onChange={(e) => setVa(e.target.value)} {...invalido('va')}>
          <option value="" disabled>
            ¿Vas a venir?
          </option>
          {OPCIONES.map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
        {error('va')}
      </div>
      <div className="cl-campo">
        <textarea name="comentario" className="cl-inp" maxLength={300} placeholder="Comentario (opcional)" aria-label="Comentario (opcional)" value={comentario} onChange={(e) => setComentario(e.target.value)} />
      </div>
      <div className="cl-campo">
        <button type="submit" className="cl-btn cl-btn--ancho" aria-label="Enviar por WhatsApp (se abre en una pestaña nueva)">
          Enviar
        </button>
      </div>
    </form>
  )
}
