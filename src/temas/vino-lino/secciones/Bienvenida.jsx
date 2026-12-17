import Cabecera from '../Cabecera.jsx'
import Frase from './Frase.jsx'
import Seccion from './Seccion.jsx'

export default function Bienvenida({ evento, tema, funciones }) {
  return (
    <>
      {/* lo que aparece detrás de la portada: sin aparición suave, tiene que estar visible al abrir */}
      <Cabecera evento={evento} tema={tema} />
      {/* los planes con portada animada tienen cuenta regresiva: la frase va después de la franja */}
      {!funciones?.portadaAnimada && (
        <Seccion clase="vl-bienvenida" funciones={funciones}>
          <Frase tema={tema} />
        </Seccion>
      )}
    </>
  )
}
