import { useEffect, useImperativeHandle, useRef } from 'react'
import { useMusica } from '../../logica/useMusica.js'
import './Musica.css'

// Botón redondo flotante de música. Arranca al levantar el velo (gesto del usuario).
export default function Musica({ src, abierta, control }) {
  const audio = useRef(null)
  const { sonando, preparar, aparecer, alternar } = useMusica(audio)

  // la portada llama a control.current.preparar() dentro del gesto del usuario
  useImperativeHandle(control, () => ({ preparar }), [preparar])

  useEffect(() => {
    if (abierta) aparecer()
  }, [abierta, aparecer])

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      <button
        type="button"
        className="lo-musica"
        onClick={alternar}
        aria-pressed={sonando}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
          {!sonando && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </>
  )
}
