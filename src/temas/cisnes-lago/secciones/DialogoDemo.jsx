import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import './DialogoDemo.css'

// Diálogo accesible (ver useDialogoModal): el foco vuelve al botón que lo abrió.
export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="cl-dialogo" aria-labelledby="cl-dialogo-titulo" onClose={onCerrar}>
      <h2 id="cl-dialogo-titulo" className="cl-dialogo__titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
