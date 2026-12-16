import { useEffect, useRef, useState } from 'react'
import { copiarTexto } from '../logica/copiar.js'

const MS_AVISO = 2500

// Copiar al portapapeles con aviso temporal. aviso: null | { clave, ok }
export function useCopiar() {
  const [aviso, setAviso] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = async (clave, valor) => {
    const ok = await copiarTexto(valor)
    setAviso({ clave, ok })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAviso(null), MS_AVISO)
  }

  return { aviso, copiar }
}
