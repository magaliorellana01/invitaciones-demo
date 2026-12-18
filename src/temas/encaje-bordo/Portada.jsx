import './Portada.css'

// Provisoria: un botón liso que abre al tocar. Las portadas reales (Estándar, Premium y Pro) vienen en las tareas siguientes.
export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const nombres = evento.nombres.join(' y ')
  const abrir = () => {
    onGesto?.()
    onAbierta()
  }
  return (
    <button type="button" className="eb-portada" aria-label={tema.textos.abrirEtiqueta.replace('{nombres}', nombres)} onClick={abrir}>
      {tema.textos.tocar}
    </button>
  )
}
