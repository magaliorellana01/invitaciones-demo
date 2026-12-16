import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import Titulo from '../Titulo.jsx'

export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="at-dialogo" aria-labelledby="at-dialogo-titulo" onClose={onCerrar}>
      <Titulo id="at-dialogo-titulo">{titulo}</Titulo>
      {children}
    </dialog>
  )
}
