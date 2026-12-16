import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { grados } from './utiles.js'

const esAndroid = () => /Android/i.test(navigator.userAgent)

// Paralaje: mouse/táctil en todos lados, giroscopio solo en Android.
// Devuelve una ref con el objetivo de rotación { x, y } en radianes.
export function useParalaje({ activo, maxGrados = 4 }) {
  const objetivo = useRef({ x: 0, y: 0 })
  const beta0 = useRef(null)

  useEffect(() => {
    if (!activo) return undefined
    const max = grados(maxGrados)
    const alMover = (e) => {
      objetivo.current.y = (e.clientX / window.innerWidth - 0.5) * 2 * max
      objetivo.current.x = (e.clientY / window.innerHeight - 0.5) * 2 * max
    }
    const alGirar = (e) => {
      if (e.beta == null || e.gamma == null) return
      if (beta0.current == null) beta0.current = e.beta
      objetivo.current.y = THREE.MathUtils.clamp(e.gamma / 30, -1, 1) * max
      objetivo.current.x = THREE.MathUtils.clamp((e.beta - beta0.current) / 30, -1, 1) * max
    }
    window.addEventListener('pointermove', alMover, { passive: true })
    if (esAndroid()) window.addEventListener('deviceorientation', alGirar, { passive: true })
    return () => {
      window.removeEventListener('pointermove', alMover)
      window.removeEventListener('deviceorientation', alGirar)
    }
  }, [activo, maxGrados])

  return objetivo
}
