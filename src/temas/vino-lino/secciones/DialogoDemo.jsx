import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import './pro.css'

export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="vl-dialogo" aria-labelledby="vl-dialogo-titulo" onClose={onCerrar}>
      <h2 id="vl-dialogo-titulo" className="vl-subtitulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
