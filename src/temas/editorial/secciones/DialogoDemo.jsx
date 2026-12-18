import { useDialogoModal } from '../../../comun/useDialogoModal.js'

export default function DialogoDemo({ titulo, onCerrar, children }) {
  const ref = useDialogoModal()

  return (
    <dialog ref={ref} role="dialog" className="ed-dialogo" aria-labelledby="ed-dialogo-titulo" onClose={onCerrar}>
      <h2 id="ed-dialogo-titulo" className="ed-titulo">
        {titulo}
      </h2>
      {children}
    </dialog>
  )
}
