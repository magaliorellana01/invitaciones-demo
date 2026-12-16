import { useEffect, useRef } from 'react'
import './DialogoDemo.css'

// Diálogo accesible con <dialog> nativo: showModal() atrapa el foco y bloquea el resto de la página,
// Escape lo cierra y el foco vuelve al botón que lo abrió.
export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialogo = ref.current
    if (dialogo && !dialogo.open) dialogo.showModal()
    // al desmontarse el <dialog> sale solo de la capa superior
  }, [])

  return (
    <dialog ref={ref} role="dialog" className="lo-dialogo" aria-labelledby="lo-dialogo-titulo" onClose={onCerrar}>
      <h2 id="lo-dialogo-titulo" className="lo-dialogo__titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
