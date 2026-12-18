// Secciones de Pro sin diseñar: solo el título, para que ese plan no se rompa.
const pendiente = (clave) =>
  function Pendiente({ tema }) {
    return (
      <section className="ed-s ed-pendiente">
        <h2 className="ed-titulo">{tema.textos[clave]}</h2>
      </section>
    )
  }

export const Hospedaje = pendiente('hospedaje')
export const Mesa = pendiente('mesa')
export const Album = pendiente('album')
