import { useRef, useState } from 'react'
import { guardarRespuesta, useAlmacenDemo } from '../logica/almacenDemo.js'
import { fechaDiaMes } from '../logica/fechas.js'
import { claveRespuesta, respuestaDe } from '../logica/invitados.js'
import { useInvitado } from '../logica/useInvitado.js'

const MAX_SIN_CODIGO = 4

export const OPCIONES_ASISTE = [
  [true, '¡Sí, vamos!'],
  [false, 'Lamentablemente no podemos'],
]

// Estado de la confirmación: quién responde, qué respondió y si se muestra el resumen o el formulario
export function useFormularioRsvp(evento) {
  const invitado = useInvitado(evento)
  const datos = useAlmacenDemo(evento)
  const guardada = respuestaDe(datos, invitado)
  const [editando, setEditando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const clave = claveRespuesta(invitado) // usarla como key: el formulario se reinicia al cambiar de invitado

  return {
    invitado,
    guardada,
    enviado,
    clave,
    mostrarResumen: Boolean(guardada) && !editando,
    maximo: invitado ? invitado.lugares : MAX_SIN_CODIGO,
    limite: `Respondé antes del ${fechaDiaMes(evento.fechaLimiteConfirmacion)}.`,
    cambiar: () => {
      setEnviado(false)
      setEditando(true)
    },
    guardar: (respuesta) => {
      guardarRespuesta(evento, clave, respuesta)
      setEnviado(true)
      setEditando(false)
    },
  }
}

// Campos, validación y envío. prefijo: el de las clases del tema, para los ids de los errores.
// Cada campo que pueda fallar lleva data-campo="nombre|asiste|menuOtro" (ahí va el foco).
export function useCamposRsvp({ evento, invitado, inicial, maximo, prefijo, onEnviar }) {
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

  const idError = (campo) => `${prefijo}-err-${campo}`
  const invalido = (campo) => ({ 'aria-invalid': Boolean(errores[campo]), 'aria-describedby': errores[campo] ? idError(campo) : undefined })

  return {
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
  }
}
