import './Portada2D.css'

// Portada genérica de respaldo para temas que todavía no tienen la propia.
export default function Portada2D({ evento, onAbrir }) {
  return (
    <section className="portada-2d">
      <h1>{evento.nombres.join(' y ')}</h1>
      <button type="button" onClick={onAbrir}>
        Abrir
      </button>
    </section>
  )
}
