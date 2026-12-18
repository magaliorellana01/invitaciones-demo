import './Portada.css'

// Provisoria: un botón liso que abre al tocar. La portada real (Estándar, Premium y Pro) viene en las tareas siguientes.
export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [a, b] = evento.nombres
  const abrir = () => {
    onGesto?.()
    onAbierta()
  }
  return (
    <button type="button" className="ca-portada" aria-label={tema.textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)} onClick={abrir}>
      {tema.textos.tocar}
    </button>
  )
}
