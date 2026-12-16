import { useCallback, useEffect, useRef, useState } from 'react'

const VOLUMEN = 0.6
const FADE_MS = 2000
const PASO_MS = 50

// Controla un <audio> (ref): reproducir con fade-in, pausar y alternar. El primer play() debe
// venir de un gesto del usuario (en la demo, levantar el velo de la portada).
export function useMusica(audioRef) {
  const [sonando, setSonando] = useState(false)
  const fade = useRef(0)

  const cortarFade = () => clearInterval(fade.current)

  const reproducir = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    cortarFade()
    audio.volume = 0
    try {
      await audio.play()
    } catch {
      setSonando(false) // el navegador lo bloqueó: queda el botón para tocarlo a mano
      return
    }
    setSonando(true)
    const pasos = FADE_MS / PASO_MS
    let n = 0
    fade.current = setInterval(() => {
      n += 1
      audio.volume = Math.min(VOLUMEN, (VOLUMEN * n) / pasos)
      if (n >= pasos) cortarFade()
    }, PASO_MS)
  }, [audioRef])

  const pausar = useCallback(() => {
    cortarFade()
    audioRef.current?.pause()
    setSonando(false)
  }, [audioRef])

  const alternar = useCallback(() => (sonando ? pausar() : reproducir()), [sonando, pausar, reproducir])

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      cortarFade()
      audio?.pause()
    }
  }, [audioRef])

  return { sonando, reproducir, pausar, alternar }
}
