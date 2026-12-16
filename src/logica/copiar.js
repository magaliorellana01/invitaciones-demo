// Copia un texto al portapapeles. Devuelve true si se pudo.
// Usa la API moderna y, si no está disponible (http, navegadores viejos), el método clásico.
export async function copiarTexto(texto) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texto)
      return true
    }
  } catch {
    // sigue con el método clásico
  }
  const campo = document.createElement('textarea')
  campo.value = texto
  campo.setAttribute('readonly', '')
  campo.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.appendChild(campo)
  campo.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  campo.remove()
  return ok
}
