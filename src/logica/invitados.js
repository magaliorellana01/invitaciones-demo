// Invitados de la demo: búsqueda por código y por nombre. Funciones puras (sin estilos ni estado).
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // sin 0/O/1/I para que no se confundan
export const LARGO_CODIGO = 8

// 8 caracteres al azar con crypto.getRandomValues (sin sesgo: 32 símbolos dividen 256 en partes iguales)
export function generarCodigo() {
  const bytes = new Uint8Array(LARGO_CODIGO)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join('')
}

// minúsculas, sin tildes y con espacios simples
export const normalizar = (texto) =>
  String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

// Lista completa: los de demo-boda.js + los agregados desde el panel; la mesa editada pisa a la original
export function listaInvitados(evento, datos) {
  const base = [...evento.invitados, ...(datos?.invitadosExtra ?? [])]
  return base.map((i) => ({ ...i, mesa: datos?.mesas?.[i.codigo] ?? i.mesa }))
}

export function buscarPorCodigo(lista, codigo) {
  const limpio = String(codigo ?? '').trim().toUpperCase()
  if (limpio.length !== LARGO_CODIGO) return null
  return lista.find((i) => i.codigo === limpio) ?? null
}

// Primero coincidencia exacta; si no, un nombre que contenga lo escrito (mínimo 3 letras)
export function buscarMesa(lista, nombre) {
  const q = normalizar(nombre)
  if (q.length < 3) return null
  return lista.find((i) => normalizar(i.nombre) === q) ?? lista.find((i) => normalizar(i.nombre).includes(q)) ?? null
}

export const respuestaInicial = (invitado) => invitado?.respuesta ?? null

// Las respuestas se guardan por código de invitado; sin código, en "_general"
export const claveRespuesta = (invitado) => invitado?.codigo ?? '_general'
export const respuestaDe = (datos, invitado) => datos?.respuestas?.[claveRespuesta(invitado)] ?? invitado?.respuesta ?? null
