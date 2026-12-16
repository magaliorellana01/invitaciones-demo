import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import './DialogoDemo.css'

export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="jn-dialogo" aria-labelledby="jn-dialogo-titulo" onClose={onCerrar}>
      <h2 id="jn-dialogo-titulo" className="jn-titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
