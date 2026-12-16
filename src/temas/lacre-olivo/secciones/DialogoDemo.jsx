import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import './DialogoDemo.css'

// Diálogo accesible (ver useDialogoModal): el foco vuelve al botón que lo abrió.
export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="lo-dialogo" aria-labelledby="lo-dialogo-titulo" onClose={onCerrar}>
      <h2 id="lo-dialogo-titulo" className="lo-dialogo__titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
