import { Separador } from '../Adornos.jsx'

// "Te esperamos..." con su línea. Va en la bienvenida, o después de la cuenta regresiva si el plan la tiene.
export default function Frase({ tema }) {
  return (
    <>
      <p>{tema.textos.bienvenida}</p>
      <Separador />
    </>
  )
}
