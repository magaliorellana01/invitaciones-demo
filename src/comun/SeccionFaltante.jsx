import './SeccionFaltante.css'

// Aviso de desarrollo: el plan pide una sección que el tema no diseñó. En producción no se muestra.
export default function SeccionFaltante({ id, tema }) {
  if (!import.meta.env.DEV) return null
  return (
    <section className="seccion-faltante">
      Sección {id} sin diseño en el tema {tema.id}
    </section>
  )
}
