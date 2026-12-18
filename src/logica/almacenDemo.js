import { useMemo, useSyncExternalStore } from 'react'

// Guarda en localStorage lo que pasa en la demo: respuestas del formulario, regalos simulados,
// invitados agregados desde el panel y mesas editadas. Una clave por evento. Todo con try/catch
// (modo privado o almacenamiento lleno: la demo sigue funcionando sin guardar).
const EVENTO_CAMBIO = 'demo-almacen'
// Casamiento conserva la clave de siempre (para no perder los datos ya guardados); el resto lleva su categoría
const claveDe = (evento) =>
  `demo:${evento.categoria && evento.categoria !== 'casamiento' ? `${evento.categoria}:` : ''}${evento.nombres.join('-')}:${evento.fecha}`
const VACIO = '{}'

const leerCrudo = (evento) => {
  try {
    return localStorage.getItem(claveDe(evento)) ?? VACIO
  } catch {
    return VACIO
  }
}

const parsear = (crudo) => {
  try {
    const d = JSON.parse(crudo)
    return d && typeof d === 'object' ? d : {}
  } catch {
    return {}
  }
}

export const leerDatos = (evento) => parsear(leerCrudo(evento))

function guardar(evento, cambio) {
  const actual = leerDatos(evento)
  const nuevo = typeof cambio === 'function' ? cambio(actual) : { ...actual, ...cambio }
  try {
    localStorage.setItem(claveDe(evento), JSON.stringify(nuevo))
  } catch {
    // sin almacenamiento: no se guarda
  }
  window.dispatchEvent(new Event(EVENTO_CAMBIO))
}

// Claves de respuesta: el código del invitado, o "_general" si entró sin código
export const guardarRespuesta = (evento, clave, respuesta) =>
  guardar(evento, (d) => ({ ...d, respuestas: { ...d.respuestas, [clave]: { ...respuesta, fecha: Date.now() } } }))

export const agregarRegalo = (evento, regalo) =>
  guardar(evento, (d) => ({ ...d, regalos: [...(d.regalos ?? []), { ...regalo, fecha: Date.now() }] }))

export const agregarInvitado = (evento, invitado) =>
  guardar(evento, (d) => ({ ...d, invitadosExtra: [...(d.invitadosExtra ?? []), invitado] }))

export const cambiarMesa = (evento, codigo, mesa) =>
  guardar(evento, (d) => ({ ...d, mesas: { ...d.mesas, [codigo]: mesa } }))

export function reiniciarDemo(evento) {
  try {
    localStorage.removeItem(claveDe(evento))
  } catch {
    // nada que borrar
  }
  window.dispatchEvent(new Event(EVENTO_CAMBIO))
}

const suscribir = (aviso) => {
  window.addEventListener(EVENTO_CAMBIO, aviso)
  window.addEventListener('storage', aviso) // cambios hechos desde otra pestaña (panel abierto aparte)
  return () => {
    window.removeEventListener(EVENTO_CAMBIO, aviso)
    window.removeEventListener('storage', aviso)
  }
}

// Hook: los datos guardados, que se actualizan solos cuando cambian (en esta u otra pestaña)
export function useAlmacenDemo(evento) {
  const crudo = useSyncExternalStore(suscribir, () => leerCrudo(evento), () => VACIO)
  return useMemo(() => parsear(crudo), [crudo])
}
