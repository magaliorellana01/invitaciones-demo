import './ContenedorCelular.css'

// Columna de celular centrada. Los colores los pone el tema activo (variables --t-*).
// portada va fuera de <main> para que inert no la bloquee. principalRef e inert permiten bloquear la invitación mientras la portada está cerrada.
export default function ContenedorCelular({ tema, principalRef, inert, portada, children }) {
  return (
    <div className="marco" data-tema={tema.id}>
      {portada}
      <main className="invitacion" ref={principalRef} inert={inert}>
        {children}
      </main>
    </div>
  )
}
