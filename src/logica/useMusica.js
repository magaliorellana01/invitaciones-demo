import { useCallback, useEffect, useRef, useState } from 'react'

const VOLUMEN = 0.6
const FADE_MS = 2000
const PASO_MS = 50

// Controla un <audio> (ref) en dos pasos, porque Safari (iPhone) solo deja sonar lo que arranca
// dentro del gesto del usuario:
//   preparar(): llamarlo en el mismo handler del toque. Hace play() en silencio.
//   aparecer(): cuando termina la apertura. Sube el volumen de a poco.
// En iOS audio.volume es de solo lectura: por eso el silencio usa además muted (allá no hay fade).
// Si el play() falla, queda el botón de música para activarla a mano.
export function useMusica(audioRef) {
  const [sonando, setSonando] = useState(false)
  const fade = useRef(0)
  const arranque = useRef(null) // promesa: true si el play() salió bien

  const cortarFade = () => clearInterval(fade.current)

  const preparar = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    cortarFade()
    audio.volume = 0
    audio.muted = true
    // play() se llama sincrónicamente, sin ningún await antes
    arranque.current = audio.play().then(
      () => true,
      () => false,
    )
  }, [audioRef])

  const aparecer = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !arranque.current) return
    const ok = await arranque.current
    if (!ok) {
      setSonando(false)
      return
    }
    cortarFade()
    audio.muted = false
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

  // el botón es un gesto en sí mismo: los dos pasos seguidos
  const alternar = useCallback(() => {
    if (sonando) {
      pausar()
      return
    }
    preparar()
    aparecer()
  }, [sonando, pausar, preparar, aparecer])

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      cortarFade()
      audio?.pause()
    }
  }, [audioRef])

  return { sonando, preparar, aparecer, pausar, alternar }
}
