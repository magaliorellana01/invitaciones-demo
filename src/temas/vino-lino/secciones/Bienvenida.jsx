import { Separador } from '../Adornos.jsx'
import Cabecera from '../Cabecera.jsx'
import Seccion from './Seccion.jsx'

export default function Bienvenida({ evento, tema, funciones }) {
  return (
    <>
      {/* lo que aparece detrás de la portada: sin aparición suave, tiene que estar visible al abrir */}
      <Cabecera evento={evento} tema={tema} />
      <Seccion clase="vl-bienvenida" funciones={funciones}>
        <p>{tema.textos.bienvenida}</p>
        <Separador />
      </Seccion>
    </>
  )
}
