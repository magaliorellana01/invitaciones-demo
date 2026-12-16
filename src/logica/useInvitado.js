import { useSearchParams } from 'react-router-dom'
import { useAlmacenDemo } from './almacenDemo.js'
import { buscarPorCodigo, listaInvitados } from './invitados.js'

// Invitado que corresponde al ?i=CODIGO de la URL, o null (sin código o código inválido: sin error).
// En la URL solo viaja el código: nunca nombres ni lugares.
export function useInvitado(evento) {
  const [params] = useSearchParams()
  const datos = useAlmacenDemo(evento)
  const codigo = params.get('i')
  if (!codigo) return null
  return buscarPorCodigo(listaInvitados(evento, datos), codigo)
}
