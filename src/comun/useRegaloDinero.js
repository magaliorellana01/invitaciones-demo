import { useRef, useState } from 'react'
import { agregarRegalo } from '../logica/almacenDemo.js'
import { useInvitado } from '../logica/useInvitado.js'

// Regalo en dinero simulado (plan Pro): en la demo no se cobra nada.
// refs: campoOtro va al input de "otro monto" y botonPagar al botón que abre el diálogo.
export function useRegaloDinero(evento) {
  const invitado = useInvitado(evento)
  const [elegido, setElegido] = useState(null) // monto de un chip
  const [otro, setOtro] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [dialogo, setDialogo] = useState(null) // null | 'pago' | 'gracias'
  const [pagado, setPagado] = useState(false)
  const campoOtro = useRef(null)
  const botonPagar = useRef(null)

  const monto = otro.trim() ? Number(otro.replace(/\D/g, '')) : elegido

  return {
    campoOtro,
    botonPagar,
    montos: evento.montosRegalo,
    monto,
    otro,
    mensaje,
    setMensaje,
    error,
    dialogo,
    pagado,
    estaElegido: (m) => !otro.trim() && elegido === m,
    elegirMonto: (m) => {
      setElegido(m)
      setOtro('')
      setError('')
    },
    escribirOtro: (texto) => {
      setOtro(texto.replace(/[^\d.]/g, ''))
      setError('')
    },
    pagar: () => {
      if (!monto || monto < 1) {
        setError('Elegí un monto o escribí el tuyo.')
        campoOtro.current?.focus()
        return
      }
      setError('')
      setDialogo('pago')
    },
    // cierra el diálogo y devuelve el foco al botón que lo abrió
    cerrar: () => {
      setDialogo(null)
      requestAnimationFrame(() => botonPagar.current?.focus())
    },
    aprobar: () => {
      agregarRegalo(evento, { monto, mensaje: mensaje.trim(), nombre: invitado?.nombre ?? 'Invitado' })
      setPagado(true)
      setDialogo('gracias')
    },
  }
}
