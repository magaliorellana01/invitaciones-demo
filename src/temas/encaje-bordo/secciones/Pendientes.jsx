// Secciones de Premium y Pro sin diseñar todavía: solo el título, para que /premium y /pro no se rompan.
const crear = (titulo, id) =>
  function Pendiente() {
    return (
      <section className="eb-s eb-pendiente" id={`eb-${id}`}>
        <h2 className="eb-titulo">{titulo}</h2>
      </section>
    )
  }

export const CuentaRegresiva = crear('Cuenta regresiva', 'cuenta-regresiva')
export const Programa = crear('Nuestro día', 'programa')
export const Historia = crear('Nuestra historia', 'historia')
export const Hospedaje = crear('Hospedaje', 'hospedaje')
export const Mesa = crear('Tu mesa', 'mesa')
export const Album = crear('Álbum', 'album')
