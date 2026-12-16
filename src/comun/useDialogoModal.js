import { useEffect, useRef } from 'react'

// ref para un <dialog> nativo: showModal() atrapa el foco, bloquea el resto de la página y Escape lo cierra.
export function useDialogoModal() {
  const ref = useRef(null)

  useEffect(() => {
    const dialogo = ref.current
    if (dialogo && !dialogo.open) dialogo.showModal()
    // al desmontarse el <dialog> sale solo de la capa superior
  }, [])

  return ref
}
