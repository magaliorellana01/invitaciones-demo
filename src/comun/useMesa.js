import { useState } from 'react'
import { useAlmacenDemo } from '../logica/almacenDemo.js'
import { buscarMesa, listaInvitados } from '../logica/invitados.js'
import { useInvitado } from '../logica/useInvitado.js'

// Buscador de mesa. estado: null | 'mesa' | 'sin-asignar' | 'no-encontrado'
export function useMesa(evento) {
  const invitado = useInvitado(evento)
  const datos = useAlmacenDemo(evento)
  // Con código, el campo viene completo; el invitado puede seguir editándolo
  const [texto, setNombre] = useState(null)
  const nombre = texto ?? invitado?.nombre ?? ''

  const encontrado = buscarMesa(listaInvitados(evento, datos), nombre)
  const mesa = encontrado?.mesa || null
  const ubicacion = mesa ? evento.mesas.find((m) => m.nombre === mesa)?.ubicacion : null
  const escribio = nombre.trim().length > 0

  let estado = null
  if (escribio && mesa) estado = 'mesa'
  else if (escribio && encontrado) estado = 'sin-asignar'
  else if (nombre.trim().length >= 3) estado = 'no-encontrado'

  return { nombre, setNombre, estado, mesa, ubicacion }
}
