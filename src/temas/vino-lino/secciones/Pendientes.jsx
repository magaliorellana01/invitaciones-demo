import Seccion from './Seccion.jsx'

// Secciones de Premium y Pro todavía sin diseñar: solo el título, para que esos planes no se rompan.
// Cada una pasa a su propio archivo cuando se diseñe.
const pendiente = (clave) =>
  function Pendiente({ tema, funciones }) {
    return (
      <Seccion clase="vl-pendiente" funciones={funciones}>
        <h2 className="vl-subtitulo">{tema.textos[clave]}</h2>
      </Seccion>
    )
  }

export const CuentaRegresiva = pendiente('cuenta')
export const Programa = pendiente('programa')
export const Historia = pendiente('nosotros')
export const Hospedaje = pendiente('hospedaje')
export const Mesa = pendiente('mesa')
export const Album = pendiente('album')
// va dentro de Confirmación, en lugar de los botones de WhatsApp (plan Pro)
export const Formulario = ({ tema }) => <h2 className="vl-subtitulo">{tema.textos.confirmacion}</h2>
