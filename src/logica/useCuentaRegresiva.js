import { useEffect, useState } from 'react'

// Instante exacto (ms) de la ceremonia: fecha 'AAAA-MM-DD', hora 'HH:MM' y huso '-03:00'
export const instanteEvento = (fecha, hora, huso = '-03:00') => new Date(`${fecha}T${hora}:00${huso}`).getTime()

const descomponer = (falta) => {
  const total = Math.max(0, Math.floor(falta / 1000))
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
    llego: falta <= 0,
  }
}

// Cuenta regresiva hasta objetivoMs. Se actualiza cada segundo y se detiene al llegar a 0.
export function useCuentaRegresiva(objetivoMs) {
  const [ahora, setAhora] = useState(() => Date.now())

  useEffect(() => {
    if (Date.now() >= objetivoMs) return undefined
    const id = setInterval(() => {
      const t = Date.now()
      setAhora(t)
      if (t >= objetivoMs) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [objetivoMs])

  return descomponer(objetivoMs - ahora)
}
