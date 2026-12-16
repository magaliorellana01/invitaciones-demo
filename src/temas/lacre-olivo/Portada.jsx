import './Portada.css'

// TODO: diseñar la portada real de Lacre y olivo (misma en los 3 planes).
export default function Portada({ evento, onAbrir }) {
  return (
    <section className="lo-portada">
      <h1>{evento.nombres.join(' y ')}</h1>
      <button type="button" onClick={onAbrir}>
        Abrir
      </button>
    </section>
  )
}
