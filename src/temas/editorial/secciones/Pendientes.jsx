// Secciones de Premium y Pro sin diseñar: solo el título, para que esos planes no se rompan.
const pendiente = (clave) =>
  function Pendiente({ tema }) {
    return (
      <section className="ed-s ed-pendiente">
        <h2 className="ed-titulo">{tema.textos[clave]}</h2>
      </section>
    )
  }

export const CuentaRegresiva = pendiente('cuenta')
export const Programa = pendiente('programa')
export const Historia = pendiente('historia')
export const Hospedaje = pendiente('hospedaje')
export const Mesa = pendiente('mesa')
export const Album = pendiente('album')
