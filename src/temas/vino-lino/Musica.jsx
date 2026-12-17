import { useEffect, useImperativeHandle, useRef } from 'react'
import { useMusica } from '../../logica/useMusica.js'
import { Musica as Notas } from './Iconos.jsx'

// Botón redondo flotante de música. Arranca al abrir la portada (gesto del usuario).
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
        className={`vl-musica${sonando ? '' : ' vl-musica--pausada'}`}
        onClick={alternar}
        aria-pressed={sonando}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
      >
        <Notas tam={28} grosor={2.4} />
      </button>
    </>
  )
}
