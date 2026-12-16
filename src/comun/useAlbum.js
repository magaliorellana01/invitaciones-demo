import { useEffect, useMemo, useRef, useState } from 'react'
import { encode } from 'uqr'

const MAX_FOTOS = 10

// Ruta SVG de los módulos oscuros del QR (un solo <path>, sin HTML inyectado)
function rutaQR(matriz) {
  let ruta = ''
  matriz.forEach((fila, y) =>
    fila.forEach((oscuro, x) => {
      if (oscuro) ruta += `M${x} ${y}h1v1h-1z`
    }),
  )
  return ruta
}

// Álbum simulado: QR de la invitación, selector de fotos y vistas previas (no se sube nada).
// entrada: ref del <input type="file" hidden onChange={elegir}>
export function useAlbum() {
  const entrada = useRef(null)
  const [fotos, setFotos] = useState([]) // [{ url, nombre }]
  const [aviso, setAviso] = useState('')

  // URL de la invitación + #album (sin ?i=: el QR es para todos los invitados)
  const qr = useMemo(() => {
    const matriz = encode(`${window.location.origin}${window.location.pathname}#album`, { border: 0 }).data
    const lado = matriz.length
    return { lado, ruta: rutaQR(matriz), viewBox: `-2 -2 ${lado + 4} ${lado + 4}` }
  }, [])

  // Libera las vistas previas al cambiar de selección o al salir
  useEffect(() => () => fotos.forEach((f) => URL.revokeObjectURL(f.url)), [fotos])

  const elegir = (e) => {
    const archivos = [...e.target.files].filter((f) => f.type.startsWith('image/'))
    e.target.value = ''
    if (!archivos.length) return
    setFotos(archivos.slice(0, MAX_FOTOS).map((f) => ({ url: URL.createObjectURL(f), nombre: f.name })))
    setAviso(
      archivos.length > MAX_FOTOS
        ? `Demo: las fotos no se suben. Se muestran las primeras ${MAX_FOTOS}.`
        : 'Demo: las fotos no se suben.',
    )
  }

  const abrirSelector = () => entrada.current.click()

  return { entrada, fotos, aviso, elegir, abrirSelector, qr }
}
